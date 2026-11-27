import { ImageResponse } from "next/og";

export const alt =
  "BrahmKawach — natural crystal bracelets and private Vedic consultations";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#06170e",
          color: "#fdfaf3",
          padding: "72px",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 18,
            fontSize: 22,
            letterSpacing: 6,
            textTransform: "uppercase",
            color: "#e0c795",
          }}
        >
          <div
            style={{
              width: 12,
              height: 12,
              backgroundColor: "#e0c795",
              transform: "rotate(45deg)",
            }}
          />
          <span>Satya Vastu Studio — New Delhi</span>
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div
            style={{
              display: "flex",
              fontSize: 116,
              lineHeight: 0.9,
              letterSpacing: -4,
            }}
          >
            <span>Brahm</span>
            <span style={{ fontStyle: "italic", color: "#efdfba" }}>
              Kawach
            </span>
          </div>
          <div
            style={{
              marginTop: 30,
              fontSize: 34,
              fontStyle: "italic",
              color: "#e0c795",
            }}
          >
            Wear the power of natural crystals.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            borderTop: "1px solid rgba(253,250,243,0.2)",
            paddingTop: 24,
            fontSize: 20,
            letterSpacing: 2,
            color: "rgba(253,250,243,0.65)",
          }}
        >
          <span>Natural crystal bracelets</span>
          <span>Private Vedic consultations</span>
        </div>
      </div>
    ),
    { ...size },
  );
}
