import { ImageResponse } from "next/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", background: "#FF7A00" }}>
        <div style={{ width: 96, height: 96, borderRadius: 999, background: "#0A0A0A", display: "flex", alignItems: "flex-end", justifyContent: "center" }}>
          <div style={{ width: 130, height: 26, background: "#FFF4E6", borderRadius: 999, transform: "rotate(-12deg) translateY(10px)" }} />
        </div>
      </div>
    ),
    size,
  );
}
