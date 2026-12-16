import { ImageResponse } from "next/og";
import { site } from "@/data/site";

export const alt = `${site.name} | ${site.role}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#101010",
          color: "#f5f5f5",
          padding: 72,
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 22, color: "#a0a0a0", letterSpacing: 2 }}>
          <span>PORTFOLIO / INDEX</span>
          <span>
            {site.location.city.toUpperCase()}, {site.location.country.toUpperCase()}
          </span>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 150, lineHeight: 0.9, letterSpacing: -6, display: "flex" }}>Rajeev</div>
          <div style={{ fontSize: 150, lineHeight: 0.9, letterSpacing: -6, display: "flex" }}>
            Neupane<span style={{ color: "#b7ff5a" }}>.</span>
          </div>
          <div style={{ fontSize: 40, color: "#a0a0a0", marginTop: 28 }}>{site.role}</div>
        </div>
        <div style={{ display: "flex", height: 8, width: 120, background: "#b7ff5a" }} />
      </div>
    ),
    size,
  );
}
