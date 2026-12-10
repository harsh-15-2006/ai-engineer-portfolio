import { ImageResponse } from "next/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

// Home-screen icon on iPhone/iPad.
export default function AppleIcon() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", background: "#0B0B0B" }}>
        <svg width="130" height="118" viewBox="0 0 220 200" fill="none">
          <path d="M30 30 V170 M30 100 H105 M105 170 V30 L190 170 M105 125 H163" stroke="#E50914" strokeWidth="22" strokeLinecap="square" />
        </svg>
      </div>
    ),
    size
  );
}
