import { ImageResponse } from "next/og";

export const runtime = "edge";
export const dynamic = "force-static";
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
          background: "linear-gradient(135deg, #14b8a6 0%, #3b82f6 100%)",
          color: "#050d1f",
          fontSize: 18,
          fontWeight: 800,
          letterSpacing: -1,
          fontFamily: "system-ui, -apple-system, Segoe UI, sans-serif",
          borderRadius: 6,
        }}
      >
        CI
      </div>
    ),
    { ...size }
  );
}
