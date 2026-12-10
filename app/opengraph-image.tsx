import { ImageResponse } from "next/og";

export const alt = "Harshini A — AI & Data Science Undergraduate, software engineering portfolio";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// Link-preview image, generated at build time so it always matches the site's positioning.
export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "80px",
          background: "#0B0B0B",
          color: "#F0F4FF",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ fontSize: 28, color: "#E50914", marginBottom: 24 }}>Software engineering portfolio</div>
        <div style={{ fontSize: 96, fontWeight: 700 }}>Harshini A</div>
        <div style={{ fontSize: 36, color: "#C5CAD3", marginTop: 16 }}>
          B.Tech AI &amp; Data Science · Coimbatore Institute of Technology
        </div>
        <div style={{ fontSize: 28, color: "#9CA3AF", marginTop: 40 }}>
          FastAPI · React · OR-Tools · IoT · Java · Python
        </div>
      </div>
    ),
    size
  );
}
