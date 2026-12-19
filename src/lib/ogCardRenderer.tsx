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
  const safeTitle =
    opts.title.length > 92 ? `${opts.title.slice(0, 90)}…` : opts.title;
  const safeSub =
    opts.subtitle.length > 150 ? `${opts.subtitle.slice(0, 148)}…` : opts.subtitle;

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
            "radial-gradient(circle at 88% 16%, rgba(16, 185, 129, 0.22), transparent 45%), radial-gradient(circle at 12% 88%, rgba(16, 185, 129, 0.10), transparent 40%)",
          color: "#FAFAFA",
          fontFamily: "sans-serif",
        }}
      >
        {/* Top Brand Row */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
            <div
              style={{
                width: "38px",
                height: "38px",
                borderRadius: "11px",
                backgroundColor: "#10B981",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontWeight: 700,
                fontSize: "18px",
                color: "#052E16",
              }}
            >
              W
            </div>
            <div style={{ display: "flex", flexDirection: "column" }}>
              <span style={{ fontSize: "20px", fontWeight: 700, letterSpacing: "-0.02em" }}>
                We Do Charity Foundation
              </span>
              <span style={{ fontSize: "13px", color: "#A1A1AA" }}>
                wedocharity.com • Audited Grassroots Mutual Aid in Bangladesh
              </span>
            </div>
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
              color: "#A1A1AA",
              maxWidth: "920px",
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
            borderTop: "1px solid rgba(255,255,255,0.12)",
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
