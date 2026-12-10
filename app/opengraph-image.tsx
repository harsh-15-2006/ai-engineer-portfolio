import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

export const alt = "Harshini A — B.Tech AI & Data Science, Coimbatore Institute of Technology. Software engineering portfolio.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/jpeg";

// Every highlight below is backed by an entry in lib/portfolio-data.ts (achievements).
const highlights = ["Published patent application", "KPR Hackathon · Top 10", "Cryptra · Third Prize", "SIH 2025 · Best Presenter"];

// Bold display font, downloaded at build time. Falls back to the built-in font if offline.
async function loadFont(): Promise<ArrayBuffer | null> {
  try {
    const css = await (await fetch("https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@700&display=swap")).text();
    const url = css.match(/src: url\((.+?)\) format/)?.[1];
    return url ? await (await fetch(url)).arrayBuffer() : null;
  } catch {
    return null;
  }
}

// Link-preview thumbnail (LinkedIn, WhatsApp, X, Slack), generated at build time.
// Saved as JPEG so it stays small enough for WhatsApp previews.
export default async function OpengraphImage() {
  const font = await loadFont();
  const display = font ? "Space Grotesk" : "sans-serif";
  const photo = await readFile(join(process.cwd(), "public/images/harshini-profile.jpg"));
  const photoSrc = `data:image/jpeg;base64,${photo.toString("base64")}`;

  const png = new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", position: "relative", background: "#0B0B0B", color: "#fff", fontFamily: "sans-serif" }}>
        {/* Photo on the right, fading into the background */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={photoSrc} alt="" width={520} height={650} style={{ position: "absolute", right: 0, top: -10, width: 520, height: 650, objectFit: "cover", objectPosition: "50% 20%" }} />
        <div style={{ position: "absolute", right: 0, top: 0, width: 540, height: 630, display: "flex", background: "linear-gradient(to right, #0B0B0B 0%, rgba(11,11,11,0.75) 25%, rgba(11,11,11,0) 60%)" }} />
        <div style={{ position: "absolute", right: 0, bottom: 0, width: 540, height: 200, display: "flex", background: "linear-gradient(to top, #0B0B0B, rgba(11,11,11,0))" }} />
        {/* Red glow */}
        <div style={{ position: "absolute", left: -200, top: 120, width: 600, height: 600, borderRadius: 600, display: "flex", background: "radial-gradient(circle, rgba(229,9,20,0.35), rgba(229,9,20,0) 70%)" }} />
        {/* Red bar along the bottom */}
        <div style={{ position: "absolute", left: 0, bottom: 0, width: 1200, height: 8, display: "flex", background: "#E50914" }} />

        <div style={{ display: "flex", flexDirection: "column", padding: "56px 0 0 64px", width: 760 }}>
          <div style={{ display: "flex", alignItems: "center" }}>
            <svg width="62" height="56" viewBox="0 0 220 200" fill="none">
              <path d="M30 30 V170 M30 100 H105 M105 170 V30 L190 170 M105 125 H163" stroke="#E50914" strokeWidth="20" strokeLinecap="square" />
            </svg>
            <div style={{ display: "flex", marginLeft: 18, fontSize: 22, letterSpacing: 6, color: "#FF4D57", fontWeight: 700, fontFamily: display }}>
              SOFTWARE ENGINEERING PORTFOLIO
            </div>
          </div>

          <div style={{ display: "flex", marginTop: 34, fontSize: 116, fontWeight: 700, lineHeight: 1, letterSpacing: -2, fontFamily: display }}>
            HARSHINI<span style={{ color: "#E50914", marginLeft: 26 }}>A</span>
          </div>

          <div style={{ display: "flex", marginTop: 22, fontSize: 30, color: "rgba(255,255,255,0.88)" }}>
            B.Tech AI &amp; Data Science · CIT, Coimbatore
          </div>
          <div style={{ display: "flex", marginTop: 8, fontSize: 26, color: "rgba(255,255,255,0.6)" }}>
            FastAPI · React · OR-Tools · IoT · Java · Python
          </div>

          <div style={{ display: "flex", flexWrap: "wrap", marginTop: 34, width: 700 }}>
            {highlights.map((h) => (
              <div
                key={h}
                style={{ display: "flex", marginRight: 12, marginBottom: 12, padding: "8px 16px", borderRadius: 8, fontSize: 21, background: "rgba(229,9,20,0.16)", border: "1.5px solid rgba(229,9,20,0.7)", color: "#fff" }}
              >
                {h}
              </div>
            ))}
          </div>
        </div>

        <div style={{ position: "absolute", left: 64, bottom: 34, display: "flex", fontSize: 21, color: "rgba(255,255,255,0.55)" }}>
          ai-engineer-portfolio-five.vercel.app
        </div>
      </div>
    ),
    { ...size, fonts: font ? [{ name: "Space Grotesk", data: font, weight: 700, style: "normal" }] : undefined }
  );
  const buffer = Buffer.from(await png.arrayBuffer());
  try {
    const sharp = (await import("sharp")).default;
    const jpeg = await sharp(buffer).jpeg({ quality: 82, mozjpeg: true }).toBuffer();
    return new Response(new Uint8Array(jpeg), { headers: { "Content-Type": "image/jpeg" } });
  } catch {
    return new Response(new Uint8Array(buffer), { headers: { "Content-Type": "image/png" } });
  }
}
