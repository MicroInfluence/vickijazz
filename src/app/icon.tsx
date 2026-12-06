import { ImageResponse } from "next/og";

export const size = { width: 32, height: 32 };
export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#050505",
          border: "1px solid rgba(245,244,240,0.22)",
          color: "#f5f4f0",
          fontSize: 16,
          fontWeight: 700,
          letterSpacing: "-0.04em",
          fontFamily: "Georgia, serif",
        }}
      >
        <span>VJ</span>
        <span style={{ color: "#e10600" }}>.</span>
      </div>
    ),
    { ...size }
  );
}
