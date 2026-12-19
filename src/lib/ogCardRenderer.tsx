import React from "react";
import { ImageResponse } from "next/og";

export const OG_SIZE = { width: 1200, height: 630 };

export function renderBrandedOgCard(opts: {
  eyebrow: string;
  title: string;
  subtitle: string;
  badgeLeft: string;
  badgeRight: string;
}) {
  const cleanTitle = opts.title.replace(/—/g, "-");
  const cleanSub = opts.subtitle.replace(/—/g, "-");
  const safeTitle =
    cleanTitle.length > 92 ? `${cleanTitle.slice(0, 90)}...` : cleanTitle;
  const safeSub =
    cleanSub.length > 155 ? `${cleanSub.slice(0, 152)}...` : cleanSub;

  return new ImageResponse(
    (
      <div
        style={{
          width: "1200px",
          height: "630px",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px 72px",
          backgroundColor: "#09090B",
          backgroundImage:
            "radial-gradient(circle at 88% 16%, rgba(16, 185, 129, 0.20), transparent 45%), radial-gradient(circle at 12% 88%, rgba(16, 185, 129, 0.08), transparent 40%)",
          color: "#FAFAFA",
          fontFamily: "sans-serif",
        }}
      >
        {/* Top Pure Typographic Wordmark Row (Zero 'W' Box Icon) */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
            <span style={{ fontSize: "24px", fontWeight: 700, letterSpacing: "-0.03em", color: "#FFFFFF" }}>
              We Do Charity
            </span>
            <span style={{ fontSize: "13px", color: "#A1A1AA" }}>
              wedocharity.com • Audited Grassroots Mutual Aid in Bangladesh
            </span>
          </div>

          <div
            style={{
              padding: "8px 18px",
              borderRadius: "999px",
              border: "1px solid rgba(16, 185, 129, 0.45)",
              backgroundColor: "rgba(16, 185, 129, 0.12)",
              color: "#34D399",
              fontSize: "14px",
              fontWeight: 600,
              letterSpacing: "0.04em",
            }}
          >
            100% DIRECT AID • 0% OVERHEAD
          </div>
        </div>

        {/* Center Editorial Title */}
        <div style={{ display: "flex", flexDirection: "column", gap: "18px", maxWidth: "1020px" }}>
          <span
            style={{
              color: "#34D399",
              fontSize: "15px",
              fontWeight: 600,
              textTransform: "uppercase",
              letterSpacing: "0.08em",
            }}
          >
            {opts.eyebrow}
          </span>
          <div
            style={{
              fontSize: safeTitle.length > 65 ? "44px" : "52px",
              fontWeight: 700,
              lineHeight: 1.14,
              letterSpacing: "-0.03em",
              color: "#FFFFFF",
            }}
          >
            {safeTitle}
          </div>
          <div
            style={{
              fontSize: "21px",
              lineHeight: 1.42,
              color: "#D4D4D8",
              maxWidth: "940px",
            }}
          >
            {safeSub}
          </div>
        </div>

        {/* Bottom Verification Footer */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            paddingTop: "24px",
            borderTop: "1px solid rgba(255,255,255,0.14)",
            fontSize: "15px",
            color: "#D4D4D8",
          }}
        >
          <span>{opts.badgeLeft}</span>
          <span style={{ color: "#34D399", fontWeight: 600 }}>{opts.badgeRight}</span>
        </div>
      </div>
    ),
    OG_SIZE
  );
}
