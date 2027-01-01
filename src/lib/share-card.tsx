import "server-only";
import { ImageResponse } from "next/og";
import { site } from "@/content/site";

export const SHARE_CARD_SIZE = { width: 1200, height: 630 };

type ShareCard = {
  /** Small line above the title; left out when empty. */
  eyebrow?: string;
  title: string;
  /** One or two sentences under the title. */
  text?: string;
  /** Bottom right corner. */
  corner?: string;
};

/**
 * The share image of one article or one project: the site's dark palette, with
 * the page's own title as the headline, so a shared link says what it opens.
 * Text only, no remote images, so it renders identically everywhere.
 *
 * The renderer (Satori) does not shape complex scripts: Bengali vowel signs
 * and conjuncts come out in the wrong order. Callers pass text it can draw.
 */
export function shareCard({ eyebrow, title, text, corner }: ShareCard) {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#05070a",
          padding: "64px 80px",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              width: 44,
              height: 44,
              borderRadius: 10,
              background: "rgba(79, 178, 224, 0.12)",
              color: "#4fb2e0",
              fontSize: 17,
              fontWeight: 700,
              fontFamily: "monospace",
            }}
          >
            {site.initials}
          </div>
          <div style={{ color: "#626b74", fontSize: 20, fontFamily: "monospace", letterSpacing: 2 }}>
            {site.domain.toUpperCase()}
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          {eyebrow ? (
            <div style={{ color: "#4fb2e0", fontSize: 22, fontFamily: "monospace", letterSpacing: 3 }}>
              {eyebrow.toUpperCase()}
            </div>
          ) : null}
          <div
            style={{
              marginTop: 18,
              color: "#edf1f4",
              fontSize: title.length > 60 ? 52 : 62,
              fontWeight: 700,
              letterSpacing: -1.5,
              lineHeight: 1.08,
              maxWidth: 1040,
            }}
          >
            {title}
          </div>
          {text ? (
            <div style={{ marginTop: 24, color: "#99a3ad", fontSize: 28, lineHeight: 1.4, maxWidth: 1000 }}>{text}</div>
          ) : null}
        </div>

        <div style={{ display: "flex", justifyContent: "space-between", color: "#99a3ad", fontSize: 22 }}>
          <div>{site.name}</div>
          <div style={{ fontFamily: "monospace", color: "#626b74" }}>{corner ?? ""}</div>
        </div>
      </div>
    ),
    { ...SHARE_CARD_SIZE }
  );
}
