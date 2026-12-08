import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import type { CanPalette, FlavorTheme } from "@/data/flavors";

export const ogSize = { width: 1200, height: 630 };

async function fonts() {
  const [anton, dm] = await Promise.all([
    readFile(join(process.cwd(), "assets/fonts/Anton-Regular.ttf")),
    readFile(join(process.cwd(), "assets/fonts/DMSans-Bold.ttf")),
  ]);
  return [
    { name: "Anton", data: anton, weight: 400 as const, style: "normal" as const },
    { name: "DM Sans", data: dm, weight: 700 as const, style: "normal" as const },
  ];
}

/** A simplified can drawn with flexbox (Satori renders divs, not SVG text). */
function Can({ c, name, scale = 1 }: { c: CanPalette; name: string; scale?: number }) {
  const w = 190 * scale;
  const h = 420 * scale;
  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", width: w, height: h + 30 * scale }}>
      <div style={{ width: w * 0.78, height: 18 * scale, borderRadius: 999, background: "#cfcfcf", border: "3px solid rgba(0,0,0,.25)" }} />
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "space-between",
          width: w,
          height: h,
          marginTop: -4,
          borderRadius: 18 * scale,
          background: c.body,
          overflow: "hidden",
          boxShadow: "0 40px 60px rgba(0,0,0,.35)",
          position: "relative",
        }}
      >
        <div style={{ position: "absolute", top: 70 * scale, width: 150 * scale, height: 150 * scale, borderRadius: 999, background: c.sun }} />
        <div style={{ display: "flex", marginTop: 112 * scale, fontFamily: "Anton", fontSize: 58 * scale, color: c.ink }}>ICARUS</div>
        <div
          style={{
            display: "flex",
            width: "100%",
            height: 90 * scale,
            marginBottom: 40 * scale,
            alignItems: "center",
            justifyContent: "center",
            background: c.deep,
            color: c.body === "#111111" ? c.ink : "#fff",
            fontFamily: "Anton",
            fontSize: (name.length > 12 ? 26 : 34) * scale,
            textAlign: "center",
            padding: "0 8px",
          }}
        >
          {name.toUpperCase()}
        </div>
        <div style={{ position: "absolute", inset: 0, background: "linear-gradient(90deg, rgba(0,0,0,.4), rgba(255,255,255,.35) 28%, rgba(255,255,255,0) 40%, rgba(0,0,0,.35))" }} />
      </div>
    </div>
  );
}

export async function renderOg({
  kicker,
  title,
  subtitle,
  theme,
  cans,
}: {
  kicker: string;
  title: string;
  subtitle: string;
  theme: FlavorTheme;
  cans: { c: CanPalette; name: string }[];
}) {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          background: theme.bg,
          color: theme.fg,
          fontFamily: "DM Sans",
          position: "relative",
          overflow: "hidden",
        }}
      >
        <div style={{ position: "absolute", right: -120, top: -60, width: 760, height: 760, borderRadius: 999, background: theme.accent, opacity: 0.9 }} />
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", padding: 64, width: 700 }}>
          <div style={{ display: "flex", fontSize: 26, letterSpacing: 6, textTransform: "uppercase" }}>{kicker}</div>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ display: "flex", fontFamily: "Anton", fontSize: title.length > 18 ? 96 : 128, lineHeight: 0.9, textTransform: "uppercase" }}>
              {title}
            </div>
            <div style={{ display: "flex", marginTop: 24, fontSize: 30, lineHeight: 1.25 }}>{subtitle}</div>
          </div>
          <div style={{ display: "flex", fontFamily: "Anton", fontSize: 44, letterSpacing: 2 }}>ICARUS ENERGY</div>
        </div>
        <div style={{ display: "flex", flex: 1, alignItems: "center", justifyContent: "center", gap: 8 }}>
          {cans.map((can, i) => (
            <div key={i} style={{ display: "flex", transform: `rotate(${cans.length > 1 ? (i - 1.5) * 6 : -8}deg)` }}>
              <Can c={can.c} name={can.name} scale={cans.length > 1 ? 0.55 : 0.92} />
            </div>
          ))}
        </div>
      </div>
    ),
    { ...ogSize, fonts: await fonts() },
  );
}
