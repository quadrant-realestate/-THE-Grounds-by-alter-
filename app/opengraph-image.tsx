import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "The Grounds — Dubai's First Vitality Community";

export default async function OpengraphImage() {
  // Photographic community render as the background (no baked-in text).
  const bg = await readFile(join(process.cwd(), "public/img/grounds-render.jpg"));
  const bgSrc = `data:image/jpeg;base64,${bg.toString("base64")}`;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          position: "relative",
          color: "#f2efe6",
          fontFamily: "sans-serif",
        }}
      >
        {/* Background render */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={bgSrc}
          alt=""
          width={1200}
          height={630}
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            width: "100%",
            height: "100%",
            objectFit: "cover",
          }}
        />
        {/* Dark gradient for legibility */}
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            width: "100%",
            height: "100%",
            background:
              "linear-gradient(90deg, rgba(10,16,13,0.88) 0%, rgba(10,16,13,0.45) 55%, rgba(10,16,13,0.15) 100%)",
          }}
        />
        {/* Content */}
        <div
          style={{
            position: "relative",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            width: "100%",
            height: "100%",
            padding: "72px 80px",
          }}
        >
          <div
            style={{
              fontSize: 24,
              letterSpacing: 8,
              textTransform: "uppercase",
              color: "#c7a86a",
            }}
          >
            New Launch · Dubai Silicon Oasis
          </div>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ display: "flex", fontSize: 108, fontWeight: 700, lineHeight: 1 }}>
              The Grounds
            </div>
            <div style={{ display: "flex", fontSize: 44, color: "#e3cfa0", marginTop: 18 }}>
              Townhouses &amp; villas surrounded by green
            </div>
            <div style={{ display: "flex", fontSize: 30, color: "#cdd9cf", marginTop: 26 }}>
              1,800 homes · Dubai Holding · Handover Q2 2030
            </div>
          </div>
        </div>
      </div>
    ),
    { ...size },
  );
}
