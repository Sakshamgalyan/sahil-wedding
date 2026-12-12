import { ImageResponse } from "next/og";
import { weddingConfig } from "@/config/wedding";

export const alt = `${weddingConfig.couple.groom.name} Weds ${weddingConfig.couple.bride.name} — ${weddingConfig.mainCelebration.title}`;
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
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: "#FCF8EE",
          padding: "36px",
          fontFamily: "Georgia, serif",
        }}
      >
        <div
          style={{
            width: "100%",
            height: "100%",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            border: "3px solid #72191C",
            borderRadius: "24px",
            padding: "16px",
          }}
        >
          <div
            style={{
              width: "100%",
              height: "100%",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              border: "1.5px solid #C29B4E",
              borderRadius: "16px",
              padding: "40px 60px",
              textAlign: "center",
            }}
          >
            <div
              style={{
                fontSize: 22,
                letterSpacing: "4px",
                textTransform: "uppercase",
                color: "#97742F",
                marginBottom: 14,
              }}
            >
              {weddingConfig.mainCelebration.title}
            </div>
            <div
              style={{
                fontSize: 24,
                color: "#72191C",
                marginBottom: 24,
              }}
            >
              {weddingConfig.mainCelebration.dateDisplay}
            </div>
            <div
              style={{
                fontSize: 74,
                fontStyle: "italic",
                fontWeight: 700,
                color: "#72191C",
                lineHeight: 1.05,
              }}
            >
              {weddingConfig.couple.groom.name}
            </div>
            <div
              style={{
                fontSize: 28,
                fontStyle: "italic",
                color: "#97742F",
                margin: "12px 0",
              }}
            >
              {`— ${weddingConfig.couple.connector} —`}
            </div>
            <div
              style={{
                fontSize: 74,
                fontStyle: "italic",
                fontWeight: 700,
                color: "#72191C",
                lineHeight: 1.05,
                marginBottom: 28,
              }}
            >
              {weddingConfig.couple.bride.name}
            </div>
            <div
              style={{
                fontSize: 21,
                color: "#3D1214",
              }}
            >
              {`${weddingConfig.mainCelebration.venue.name}, ${weddingConfig.mainCelebration.venue.city}`}
            </div>
          </div>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
