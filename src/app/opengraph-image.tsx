import fs from "node:fs";
import path from "node:path";
import { ImageResponse } from "next/og";

export const runtime = "nodejs";
export const alt = "VICKIJAZZ | Official Music, Live Shows & Archive";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

function getPortraitDataUri(): string | null {
  try {
    const filePath = path.join(
      process.cwd(),
      "public",
      "images",
      "gallery",
      "portrait-closeup.jpg"
    );
    const bytes = fs.readFileSync(filePath);
    return `data:image/jpeg;base64,${bytes.toString("base64")}`;
  } catch {
    return null;
  }
}

export default function OpenGraphImage() {
  const portraitSrc = getPortraitDataUri();

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          backgroundColor: "#050505",
          color: "#f5f4f0",
          position: "relative",
          overflow: "hidden",
        }}
      >
        {/* Left Editorial Typography Panel */}
        <div
          style={{
            width: "62%",
            height: "100%",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            padding: "56px 60px",
            borderRight: "1px solid rgba(245,244,240,0.12)",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
            <div
              style={{
                width: 42,
                height: 2,
                backgroundColor: "#e10600",
              }}
            />
            <span
              style={{
                fontSize: 16,
                letterSpacing: "0.26em",
                color: "#9d9b95",
                textTransform: "uppercase",
              }}
            >
              LAGOS · BAYELSA · OFFICIAL ARCHIVE
            </span>
          </div>

          <div style={{ display: "flex", flexDirection: "column" }}>
            <div
              style={{
                display: "flex",
                fontSize: 102,
                fontWeight: 700,
                letterSpacing: "-0.04em",
                lineHeight: 0.94,
                fontFamily: "Georgia, serif",
              }}
            >
              <span>VICKI</span>
              <span style={{ fontStyle: "italic", fontWeight: 400 }}>JAZZ</span>
              <span style={{ color: "#e10600" }}>.</span>
            </div>

            <div
              style={{
                marginTop: 22,
                fontSize: 24,
                color: "#c9c7c1",
                lineHeight: 1.4,
              }}
            >
              Afro-Fusion, Midnight Soul &amp; Live Stage Energy
            </div>

            <div
              style={{
                marginTop: 28,
                display: "flex",
                gap: 14,
                flexWrap: "wrap",
              }}
            >
              {["SMILE AGAIN", "VICKIJAZZ EP", "LIVE 2.0 · DEC 23"].map((tag) => (
                <div
                  key={tag}
                  style={{
                    border: "1px solid rgba(245,244,240,0.2)",
                    padding: "8px 16px",
                    fontSize: 14,
                    letterSpacing: "0.18em",
                    color: "#f5f4f0",
                  }}
                >
                  {tag}
                </div>
              ))}
            </div>
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              borderTop: "1px solid rgba(245,244,240,0.12)",
              paddingTop: 20,
              fontSize: 15,
              letterSpacing: "0.2em",
              color: "#9d9b95",
            }}
          >
            <span>NO STRESS ENTERTAINMENT</span>
            <span style={{ color: "#e10600" }}>STREAM NOW</span>
          </div>
        </div>

        {/* Right Editorial Portrait Panel */}
        <div
          style={{
            width: "38%",
            height: "100%",
            display: "flex",
            position: "relative",
            backgroundColor: "#0b0b0d",
          }}
        >
          {portraitSrc ? (
            <img
              src={portraitSrc}
              alt="VickiJazz"
              style={{
                width: "100%",
                height: "100%",
                objectFit: "cover",
                objectPosition: "top center",
              }}
            />
          ) : null}
          <div
            style={{
              position: "absolute",
              inset: 0,
              background:
                "linear-gradient(90deg, rgba(5,5,5,0.55) 0%, transparent 35%, rgba(5,5,5,0.25) 100%)",
            }}
          />
          <div
            style={{
              position: "absolute",
              bottom: 0,
              left: 0,
              right: 0,
              height: 6,
              backgroundColor: "#e10600",
            }}
          />
        </div>
      </div>
    ),
    { ...size }
  );
}
