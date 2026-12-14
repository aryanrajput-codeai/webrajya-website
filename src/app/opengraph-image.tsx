import { ImageResponse } from "next/og";

export const alt = "WebRajya — Retail Billing, Restaurant POS & Fleet Software";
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
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#FFFFED",
          color: "#1A1A1A",
          padding: "56px 64px",
          fontFamily: "sans-serif",
          border: "12px solid #E4E4D2",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
            <div
              style={{
                width: "44px",
                height: "44px",
                borderRadius: "12px",
                backgroundColor: "#204E46",
                color: "#FFFDF9",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontWeight: 800,
                fontSize: "20px",
              }}
            >
              WR
            </div>
            <div style={{ fontSize: "26px", fontWeight: 800, letterSpacing: "-0.02em" }}>
              WEBRAJYA
            </div>
          </div>

          <div
            style={{
              padding: "8px 18px",
              borderRadius: "999px",
              backgroundColor: "#ECD8FC",
              border: "2px solid #1A1A1A",
              color: "#191523",
              fontSize: "18px",
              fontWeight: 600,
            }}
          >
            India & Worldwide · Offline-First
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "18px", maxWidth: "940px" }}>
          <div
            style={{
              fontSize: "64px",
              fontWeight: 600,
              lineHeight: 1.08,
              letterSpacing: "-0.02em",
              color: "#1A1A1A",
            }}
          >
            Software that runs your business, anywhere.
          </div>
          <div style={{ fontSize: "26px", color: "#5E5E59", lineHeight: 1.4 }}>
            Fast retail billing, restaurant POS, and vehicle fleet management.
          </div>
        </div>

        <div style={{ display: "flex", gap: "16px" }}>
          {["WebRajya Invoice", "WebRajya POS", "MyGarage"].map((item) => (
            <div
              key={item}
              style={{
                padding: "12px 22px",
                borderRadius: "14px",
                backgroundColor: "#FFFDF9",
                border: "2px solid #E4E4D2",
                fontSize: "20px",
                fontWeight: 600,
                color: "#204E46",
              }}
            >
              {item}
            </div>
          ))}
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
