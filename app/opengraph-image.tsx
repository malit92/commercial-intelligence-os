import { ImageResponse } from "next/og";

export const runtime = "edge";
export const dynamic = "force-static";
export const alt = "Commercial Intelligence OS — AI-native tender, competitor, and executive briefing system for energy services";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          background: "#050d1f",
          backgroundImage:
            "radial-gradient(circle at 18% 12%, rgba(20, 184, 166, 0.18), transparent 55%)," +
            "radial-gradient(circle at 86% 92%, rgba(59, 130, 246, 0.16), transparent 55%)",
          padding: "72px 80px",
          fontFamily: "system-ui, -apple-system, Segoe UI, Roboto, sans-serif",
          color: "#e2e8f0",
          position: "relative",
        }}
      >
        {/* Top-left brand row */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 16,
          }}
        >
          <div
            style={{
              width: 56,
              height: 56,
              borderRadius: 12,
              background: "linear-gradient(135deg, #14b8a6, #3b82f6)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "#050d1f",
              fontSize: 24,
              fontWeight: 800,
              letterSpacing: -0.5,
            }}
          >
            CI
          </div>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <span
              style={{
                fontSize: 14,
                color: "#14b8a6",
                textTransform: "uppercase",
                letterSpacing: 4,
                fontWeight: 600,
              }}
            >
              AI Prototype · v0.1
            </span>
            <span
              style={{
                fontSize: 18,
                color: "#94a3b8",
                marginTop: 4,
                letterSpacing: 0.4,
              }}
            >
              Energy Services · Commercial Intelligence
            </span>
          </div>
        </div>

        {/* Spacer */}
        <div style={{ display: "flex", flex: 1 }} />

        {/* Main title */}
        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          <h1
            style={{
              margin: 0,
              fontSize: 92,
              fontWeight: 700,
              letterSpacing: -2,
              lineHeight: 1.02,
              color: "#f1f5f9",
              display: "flex",
            }}
          >
            Commercial
          </h1>
          <h1
            style={{
              margin: 0,
              fontSize: 92,
              fontWeight: 700,
              letterSpacing: -2,
              lineHeight: 1.02,
              color: "#f1f5f9",
              display: "flex",
            }}
          >
            Intelligence{" "}
            <span style={{ color: "#14b8a6", marginLeft: 18 }}>OS</span>
          </h1>
          <p
            style={{
              margin: "12px 0 0",
              fontSize: 28,
              color: "#94a3b8",
              maxWidth: 880,
              lineHeight: 1.35,
              display: "flex",
            }}
          >
            From public tender signals → structured intelligence → executive briefs.
          </p>
        </div>

        {/* Spacer */}
        <div style={{ display: "flex", flex: 1 }} />

        {/* Bottom: module chips + footer badge */}
        <div
          style={{
            display: "flex",
            alignItems: "flex-end",
            justifyContent: "space-between",
            gap: 24,
          }}
        >
          <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
            {[
              { label: "Tender Intelligence", color: "#14b8a6" },
              { label: "Competitor Radar", color: "#3b82f6" },
              { label: "Win/Loss Memory", color: "#f59e0b" },
              { label: "Executive Briefs", color: "#14b8a6" },
              { label: "Sales Actions", color: "#3b82f6" },
            ].map((m) => (
              <div
                key={m.label}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 8,
                  padding: "8px 16px",
                  borderRadius: 999,
                  border: `1px solid ${m.color}55`,
                  background: `${m.color}14`,
                  color: m.color,
                  fontSize: 17,
                  fontWeight: 500,
                  letterSpacing: 0.2,
                }}
              >
                <span
                  style={{
                    display: "flex",
                    width: 6,
                    height: 6,
                    borderRadius: 999,
                    background: m.color,
                  }}
                />
                {m.label}
              </div>
            ))}
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 10,
              padding: "8px 14px",
              border: "1px solid #334155",
              borderRadius: 6,
              fontSize: 13,
              color: "#94a3b8",
              textTransform: "uppercase",
              letterSpacing: 3,
              fontWeight: 600,
            }}
          >
            Public-source demo
          </div>
        </div>

        {/* Decorative top-right corner stroke */}
        <div
          style={{
            position: "absolute",
            top: 0,
            right: 0,
            width: 220,
            height: 220,
            borderLeft: "1px solid rgba(20, 184, 166, 0.25)",
            borderBottom: "1px solid rgba(20, 184, 166, 0.25)",
            borderBottomLeftRadius: 220,
            display: "flex",
          }}
        />
      </div>
    ),
    { ...size }
  );
}
