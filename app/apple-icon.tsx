import { ImageResponse } from "next/og";

export const runtime = "edge";
export const dynamic = "force-static";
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
          background: "#050d1f",
          backgroundImage:
            "radial-gradient(circle at 30% 30%, rgba(20, 184, 166, 0.35), transparent 60%)," +
            "radial-gradient(circle at 75% 80%, rgba(59, 130, 246, 0.30), transparent 60%)",
          color: "#f1f5f9",
          fontFamily: "system-ui, -apple-system, Segoe UI, sans-serif",
          position: "relative",
        }}
      >
        {/* Inner gradient mark */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            width: 124,
            height: 124,
            borderRadius: 28,
            background: "linear-gradient(135deg, #14b8a6 0%, #3b82f6 100%)",
            color: "#050d1f",
            fontSize: 64,
            fontWeight: 800,
            letterSpacing: -3,
            boxShadow: "0 8px 24px rgba(20, 184, 166, 0.25)",
          }}
        >
          CI
        </div>

        {/* Subtle orbit ring */}
        <div
          style={{
            position: "absolute",
            top: 14,
            right: 14,
            width: 36,
            height: 36,
            borderTop: "1.5px solid rgba(20, 184, 166, 0.4)",
            borderRight: "1.5px solid rgba(20, 184, 166, 0.4)",
            borderTopRightRadius: 36,
            display: "flex",
          }}
        />
      </div>
    ),
    { ...size }
  );
}
