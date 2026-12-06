import { ImageResponse } from "next/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          background: "#050505",
          border: "4px solid rgba(245,244,240,0.16)",
          color: "#f5f4f0",
          fontFamily: "Georgia, serif",
        }}
      >
        <div
          style={{
            display: "flex",
            fontSize: 82,
            fontWeight: 700,
            letterSpacing: "-0.05em",
            lineHeight: 1,
          }}
        >
          <span>VJ</span>
          <span style={{ color: "#e10600" }}>.</span>
        </div>
        <div
          style={{
            marginTop: 10,
            width: 44,
            height: 3,
            background: "#e10600",
          }}
        />
      </div>
    ),
    { ...size }
  );
}
