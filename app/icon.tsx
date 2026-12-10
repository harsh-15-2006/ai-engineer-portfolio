import { ImageResponse } from "next/og";

export const size = { width: 64, height: 64 };
export const contentType = "image/png";

// Browser-tab icon: the red "HA" monogram used in the intro.
export default function Icon() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", background: "#0B0B0B", borderRadius: 14 }}>
        <svg width="50" height="46" viewBox="0 0 220 200" fill="none">
          <path d="M30 30 V170 M30 100 H105 M105 170 V30 L190 170 M105 125 H163" stroke="#E50914" strokeWidth="26" strokeLinecap="square" />
        </svg>
      </div>
    ),
    size
  );
}
