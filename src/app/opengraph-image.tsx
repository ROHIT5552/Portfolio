import { ImageResponse } from "next/og";
import { siteConfig } from "@/lib/data";

export const alt = `${siteConfig.name} — ${siteConfig.title} | Founder of SWABHIMAN`;
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px",
          background:
            "linear-gradient(135deg, #0b1120 0%, #111c38 55%, #1e1b4b 100%)",
          color: "#f8fafc",
          fontFamily: "system-ui, -apple-system, sans-serif",
          position: "relative",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "18px" }}>
            <div
              style={{
                width: "64px",
                height: "64px",
                borderRadius: "18px",
                background: "linear-gradient(135deg, #0f172a, #1e3a8a)",
                border: "2px solid #60a5fa",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "28px",
                fontWeight: 800,
                color: "#e0f2fe",
              }}
            >
              RH
            </div>
            <div
              style={{
                fontSize: "24px",
                fontWeight: 600,
                color: "#93c5fd",
              }}
            >
              rohithiwrale.dev
            </div>
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "10px",
              padding: "10px 22px",
              borderRadius: "999px",
              background: "rgba(251, 191, 36, 0.14)",
              border: "1px solid rgba(251, 191, 36, 0.45)",
              color: "#fcd34d",
              fontSize: "20px",
              fontWeight: 600,
            }}
          >
            Founder · SWABHIMAN
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
          <div
            style={{
              fontSize: "76px",
              fontWeight: 800,
              letterSpacing: "-2px",
              lineHeight: 1.02,
              color: "#ffffff",
            }}
          >
            {siteConfig.name}
          </div>
          <div
            style={{
              fontSize: "40px",
              fontWeight: 700,
              background: "linear-gradient(90deg, #60a5fa, #a5b4fc)",
              backgroundClip: "text",
              color: "transparent",
            }}
          >
            {siteConfig.title}
          </div>
          <div
            style={{
              fontSize: "24px",
              color: "#cbd5e1",
              maxWidth: "900px",
              lineHeight: 1.4,
            }}
          >
            React.js · Next.js · TypeScript · Node.js · NestJS · PostgreSQL · Redis
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            fontSize: "20px",
            color: "#94a3b8",
            borderTop: "1px solid rgba(148, 163, 184, 0.25)",
            paddingTop: "24px",
          }}
        >
          <div>3.8+ Years Experience · NewRa Grids · SWABHIMAN</div>
          <div>Chhatrapati Sambhajinagar, India</div>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
