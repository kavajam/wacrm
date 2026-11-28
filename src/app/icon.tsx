import { ImageResponse } from "next/og";

// Replaces the default Next.js favicon with the brand mark — Hostinger
// violet rounded square + white chat-square glyph — matching the
// sidebar logo in `src/components/layout/sidebar.tsx`. Next.js renders
// this at build time and auto-injects <link rel="icon"> into <head>.
//
// This route takes precedence over src/app/favicon.ico, which is the
// Next.js default and can stay on disk harmlessly (or be removed).

export const runtime = "edge";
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
          background: "#111111", // Kavajam Black
          borderRadius: 7,
        }}
      >
        {/* Kavajam K mark (see components/layout/kavajam-mark.tsx). */}
        <svg width="24" height="24" viewBox="0 0 100 100">
          <rect x="8" y="6" width="32" height="88" rx="16" fill="#ffffff" />
          <circle cx="24" cy="23" r="6.5" fill="#111111" />
          <line x1="81" y1="23" x2="52" y2="55" stroke="#ffffff" strokeWidth="15" strokeLinecap="round" />
          <line x1="58" y1="62" x2="83" y2="88" stroke="#ffffff" strokeWidth="15" strokeLinecap="round" />
        </svg>
      </div>
    ),
    { ...size },
  );
}
