// Builds every optimized image the pages ask for (AVIF and WebP, each width)
// right after `next build`, so the first visitor after a deploy or a restart
// gets them at once instead of waiting while the server encodes them.
// Next.js keeps them in .next/cache/images, which ships with the build.
// Any failure here only means slower first views, so it never fails the build.

import { spawn } from "node:child_process";
import { readFile } from "node:fs/promises";

const port = 3917;
const origin = `http://127.0.0.1:${port}`;
const formats = ["image/avif,image/webp,*/*", "image/webp,*/*"];
const started = Date.now();

const server = spawn(process.execPath, ["node_modules/next/dist/bin/next", "start", "-H", "127.0.0.1", "-p", String(port)], {
  stdio: "ignore",
  env: { ...process.env, NODE_ENV: "production" },
});

try {
  await waitForServer();

  const manifest = JSON.parse(await readFile(".next/prerender-manifest.json", "utf8"));
  // Pages are built as /en/... and /fr/...; English is served without its prefix.
  const pages = Object.keys(manifest.routes)
    .filter((route) => !/\.\w+$/.test(route))
    .map((route) => route.replace(/^\/en(?=\/|$)/, "") || "/");

  const images = new Set();
  for (const page of pages) {
    const html = await (await fetch(origin + page)).text();
    for (const [, url] of html.matchAll(/(\/_next\/image\?[^"\s,]+)/g)) images.add(url.replaceAll("&amp;", "&"));
  }

  const jobs = [...images].flatMap((url) => formats.map((accept) => ({ url, accept })));
  let done = 0;
  let failed = 0;
  const worker = async () => {
    for (let job = jobs.shift(); job; job = jobs.shift()) {
      const response = await fetch(origin + job.url, { headers: { Accept: job.accept } }).catch(() => null);
      if (response?.ok) await response.arrayBuffer();
      else failed++;
      done++;
    }
  };
  await Promise.all(Array.from({ length: 4 }, worker));
  console.log(
    `warm-images: ${done - failed} optimized images ready from ${pages.length} pages` +
      `${failed ? `, ${failed} failed` : ""} (${((Date.now() - started) / 1000).toFixed(0)}s)`,
  );
} catch (error) {
  console.warn("warm-images: skipped,", error.message);
} finally {
  server.kill();
}

async function waitForServer() {
  for (let attempt = 0; attempt < 120; attempt++) {
    if (server.exitCode !== null) throw new Error("the server did not start");
    try {
      await fetch(origin + "/robots.txt");
      return;
    } catch {
      await new Promise((resolve) => setTimeout(resolve, 500));
    }
  }
  throw new Error("the server did not start in time");
}
