import { ImageResponse } from "next/og";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "The Grounds by Aldar — Dubai's First Vitality Community";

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
          background:
            "radial-gradient(120% 100% at 50% 0%, #1f3a2a 0%, #0d1411 55%, #0a0e0c 100%)",
          color: "#f2efe6",
        }}
      >
        <div
          style={{
            fontSize: 22,
            letterSpacing: 8,
            textTransform: "uppercase",
            color: "#c7a86a",
          }}
        >
          Aldar &nbsp;×&nbsp; Dubai Holding
        </div>
        <div style={{ display: "flex", flexDirection: "column", marginTop: 24 }}>
          <div style={{ fontSize: 104, fontWeight: 700, lineHeight: 1 }}>
            The Grounds
          </div>
          <div style={{ fontSize: 64, color: "#e3cfa0", lineHeight: 1.1 }}>
            by Aldar
          </div>
        </div>
        <div style={{ fontSize: 34, color: "#9fb7a3", marginTop: 32 }}>
          Dubai&apos;s First Vitality Community · Dubai Silicon Oasis
        </div>
      </div>
    ),
    { ...size },
  );
}
