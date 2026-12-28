import Image from "next/image";
import { site } from "@/config/site";

/**
 * Runs before the first paint. Plays the opening once per browser session, on
 * the home page only (English or French), and never for visitors who ask for reduced motion. Any
 * tap, key or scroll skips it. Without JavaScript the opening never appears.
 */
const script = `(function () {
  try {
    if ((location.pathname !== "/" && location.pathname !== "/fr") || sessionStorage.getItem("intro")) return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    sessionStorage.setItem("intro", "seen");
  } catch (e) { return; }
  var root = document.documentElement, events = ["pointerdown", "keydown", "wheel", "touchmove"];
  function end() { delete root.dataset.intro; events.forEach(function (n) { removeEventListener(n, skip); }); }
  function skip() { root.dataset.intro = "skip"; setTimeout(end, 220); }
  root.dataset.intro = "play";
  events.forEach(function (n) { addEventListener(n, skip, { passive: true }); });
  setTimeout(end, 3200);
})()`;

export function Intro() {
  const { header, width, height } = site.logo;
  return (
    <>
      <script dangerouslySetInnerHTML={{ __html: script }} />
      <div aria-hidden="true" className="intro fixed inset-0 z-50 flex-col items-center justify-center gap-7 bg-paper px-6 text-center">
        {/* Same `sizes` as the header logo, so the browser downloads one file for both. */}
        <Image src={header} width={width} height={height} alt="" sizes="180px" loading="eager" className="intro-logo h-20 w-auto lg:h-24" />
        <p className="intro-tagline font-display text-xl tracking-[0.02em] uppercase lg:text-2xl">{site.tagline}</p>
      </div>
    </>
  );
}
