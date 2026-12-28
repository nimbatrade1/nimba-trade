import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { site } from "@/config/site";

export const alt = `${site.name}. ${site.tagline}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const asset = (path: string) => readFile(join(process.cwd(), "src/assets", path));

export default async function OpenGraphImage() {
  const [font, cashew, cocoa, logo] = await Promise.all([
    asset("fonts/Newsreader-Display-Light.ttf"),
    asset("images/cashew-kernels-nimba.jpg"),
    asset("images/cocoa-beans-nimba.jpg"),
    readFile(join(process.cwd(), "public", site.logo.header)),
  ]);

  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", ...(site.theme === "black" ? { background: "#0a0a09", color: "#faf9f6" } : { background: "#faf9f6", color: "#20231f" }), fontFamily: "Newsreader" }}>
        <div style={{ width: 760, height: 630, display: "flex", flexDirection: "column", justifyContent: "space-between", padding: 64 }}>
          <div style={{ display: "flex", alignItems: "center", fontSize: 36 }}>
            {/* eslint-disable-next-line jsx-a11y/alt-text */}
            <img src={`data:image/png;base64,${logo.toString("base64")}`} width={212} height={96} style={{ marginRight: 24 }} />
            {site.name}
          </div>
          <div style={{ fontSize: 98, lineHeight: 1, letterSpacing: "-0.02em", textTransform: "uppercase" }}>{site.tagline}</div>
        </div>
        <div style={{ width: 440, height: 630, display: "flex", flexDirection: "column", overflow: "hidden" }}>
          {[cashew, cocoa].map((photo, index) => (
            // eslint-disable-next-line jsx-a11y/alt-text
            <img key={index} src={`data:image/jpeg;base64,${photo.toString("base64")}`} width={440} height={315} style={{ objectFit: "cover" }} />
          ))}
        </div>
      </div>
    ),
    { ...size, fonts: [{ name: "Newsreader", data: font, weight: 300, style: "normal" }] },
  );
}
