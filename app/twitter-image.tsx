// Twitter card (summary_large_image) reuses the OG image composition.
// Next.js requires runtime/size/etc to be static literals — not re-exports —
// so we redeclare them and import only the default rendering function.
import OpengraphImage from "./opengraph-image";

export const runtime = "edge";
export const dynamic = "force-static";
export const alt =
  "Commercial Intelligence OS — AI-native tender, competitor, and executive briefing system for energy services";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default OpengraphImage;
