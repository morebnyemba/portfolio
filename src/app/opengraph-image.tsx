import { ImageResponse } from "next/og";
import { profile, site, stats } from "@/lib/data";

export const alt = site.title;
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
          padding: 72,
          background: "#ffffff",
          backgroundImage:
            "radial-gradient(ellipse 60% 60% at 20% 0%, rgba(125,211,252,0.55), rgba(125,211,252,0) 70%), radial-gradient(circle at 100% 100%, rgba(134,239,172,0.55), rgba(134,239,172,0) 55%)",
          color: "#0b1d2e",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <div
            style={{
              width: 64,
              height: 64,
              borderRadius: 14,
              background: "linear-gradient(135deg, #0ea5e9, #22c55e)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "#ffffff",
              fontSize: 26,
              fontWeight: 700,
            }}
          >
            MN
          </div>
          <div style={{ fontSize: 30, fontWeight: 600 }}>{profile.name}</div>
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", flexWrap: "wrap", fontSize: 76, fontWeight: 700, lineHeight: 1.05, letterSpacing: -2 }}>
            <span style={{ marginRight: 20 }}>{profile.headline.lead}</span>
            <span
              style={{
                backgroundImage: "linear-gradient(90deg, #0ea5e9, #22c55e)",
                backgroundClip: "text",
                color: "transparent",
                marginRight: 20,
              }}
            >
              {profile.headline.accent}
            </span>
            <span>{profile.headline.tail}</span>
          </div>
          <div style={{ marginTop: 28, fontSize: 28, color: "#56687a" }}>{profile.role}</div>
        </div>

        <div style={{ display: "flex", gap: 48, fontSize: 22, color: "#56687a" }}>
          {stats.slice(0, 3).map((s) => (
            <div key={s.label} style={{ display: "flex", gap: 10, alignItems: "baseline" }}>
              <span style={{ color: "#0b1d2e", fontSize: 34, fontWeight: 700 }}>{s.value}</span>
              {s.label}
            </div>
          ))}
        </div>
      </div>
    ),
    size
  );
}
