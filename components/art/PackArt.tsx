"use client";

import { useId } from "react";
import { getFlavor, type FlavorId } from "@/data/flavors";

type PackProps = {
  flavors: FlavorId[];
  zero?: boolean;
  pack: number;
  size?: "250" | "500";
  className?: string;
  label?: string;
};

function palette(flavor: FlavorId, zero: boolean) {
  const f = getFlavor(flavor);
  return zero ? f.zeroCan : f.can;
}

/** Simplified can used inside multi-pack illustrations. */
function MiniCan({ x, y, w, h, flavor, zero, uid }: {
  x: number; y: number; w: number; h: number; flavor: FlavorId; zero: boolean; uid: string;
}) {
  const c = palette(flavor, zero);
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect x="0" y="8" width={w} height={h - 16} rx="6" fill={c.body} />
      <circle cx={w / 2} cy={h * 0.36} r={w * 0.3} fill={c.sun} />
      <rect x="0" y={h * 0.66} width={w} height={h * 0.16} fill={c.deep} />
      <rect x="0" y="8" width={w} height={h - 16} rx="6" fill={`url(#pshade-${uid})`} />
      <ellipse cx={w / 2} cy="8" rx={w / 2} ry="6" fill={`url(#pmetal-${uid})`} />
      <ellipse cx={w / 2} cy={h - 8} rx={w / 2} ry="6" fill={`url(#pmetal-${uid})`} />
    </g>
  );
}

function Defs({ uid }: { uid: string }) {
  return (
    <defs>
      <linearGradient id={`pmetal-${uid}`} x1="0" x2="1">
        <stop offset="0" stopColor="#777" />
        <stop offset=".35" stopColor="#fff" />
        <stop offset="1" stopColor="#555" />
      </linearGradient>
      <linearGradient id={`pshade-${uid}`} x1="0" x2="1">
        <stop offset="0" stopColor="#000" stopOpacity=".35" />
        <stop offset=".3" stopColor="#fff" stopOpacity=".35" />
        <stop offset=".45" stopColor="#fff" stopOpacity="0" />
        <stop offset="1" stopColor="#000" stopOpacity=".4" />
      </linearGradient>
    </defs>
  );
}

export function PackArt({ flavors, zero = false, pack, size = "250", className, label }: PackProps) {
  const uid = useId().replace(/:/g, "");
  const main = palette(flavors[0], zero);
  const a11y = label
    ? { role: "img" as const, "aria-label": label }
    : { "aria-hidden": true as const };

  if (pack === 4) {
    const canH = size === "500" ? 230 : 200;
    return (
      <svg viewBox="0 0 400 320" className={className} focusable="false" {...a11y}>
        <Defs uid={uid} />
        {[0, 1, 2, 3].map((i) => (
          <MiniCan
            key={i}
            uid={uid}
            x={42 + i * 80}
            y={300 - canH}
            w={74}
            h={canH}
            flavor={flavors[i % flavors.length]}
            zero={zero}
          />
        ))}
        <rect x="34" y={300 - canH * 0.62} width="332" height="64" rx="6" fill={main.ink} />
        <text x="200" y={300 - canH * 0.62 + 46} textAnchor="middle" fontSize="40" fill={main.body === "#111111" ? main.sun : main.body} style={{ fontFamily: "var(--font-display)" }}>
          ICARUS · 4-PACK
        </text>
      </svg>
    );
  }

  const cols = pack === 24 ? 6 : 4;
  const rows = pack === 24 ? 4 : 3;
  const stripes = flavors.length > 1 ? flavors : null;
  return (
    <svg viewBox="0 0 400 320" className={className} focusable="false" {...a11y}>
      <Defs uid={uid} />
      {/* top face with can lids */}
      <polygon points="40,110 80,62 392,62 352,110" fill={main.deep} />
      {Array.from({ length: rows }).map((_, r) =>
        Array.from({ length: cols }).map((__, col) => {
          const t = (r + 0.5) / rows;
          const cx = 40 + 40 * (1 - t) + (col + 0.5) * (312 / cols);
          const cy = 110 - 48 * (1 - t) + 0;
          return (
            <ellipse
              key={`${r}-${col}`}
              cx={cx + 2}
              cy={cy - 4}
              rx={312 / cols / 2.4}
              ry={48 / rows / 2.6}
              fill={`url(#pmetal-${uid})`}
              stroke="#00000040"
            />
          );
        }),
      )}
      {/* side face */}
      <polygon points="352,110 392,62 392,250 352,298" fill={main.deep} opacity=".85" />
      {/* front face */}
      {stripes ? (
        stripes.map((fl, i) => (
          <rect
            key={fl}
            x={40 + (312 / stripes.length) * i}
            y="110"
            width={312 / stripes.length + 0.5}
            height="188"
            fill={palette(fl, false).body}
          />
        ))
      ) : (
        <rect x="40" y="110" width="312" height="188" fill={main.body} />
      )}
      <circle cx="270" cy="200" r="70" fill={main.sun} opacity={stripes ? 0 : 1} />
      <text x="62" y="170" fontSize="46" fill={main.ink} style={{ fontFamily: "var(--font-display)" }}>
        ICARUS
      </text>
      <text x="62" y="198" fontSize="14" fontWeight="700" fill={main.ink} style={{ fontFamily: "var(--font-sans)", letterSpacing: "2px" }}>
        {stripes ? "VARIETY · 4 FLAVORS" : getFlavor(flavors[0]).name.toUpperCase()}
        {zero ? " · ZERO" : ""}
      </text>
      <text x="330" y="282" textAnchor="end" fontSize="96" fill={main.ink} style={{ fontFamily: "var(--font-display)" }}>
        {pack}
      </text>
      <text x="62" y="282" fontSize="13" fontWeight="700" fill={main.ink} style={{ fontFamily: "var(--font-sans)", letterSpacing: "2px" }}>
        × {size} ML CANS
      </text>
      <rect x="40" y="110" width="312" height="188" fill={`url(#pshade-${uid})`} opacity=".35" />
    </svg>
  );
}

export function SachetArt({ flavor, count, className, label }: {
  flavor: FlavorId;
  count?: number;
  className?: string;
  label?: string;
}) {
  const c = getFlavor(flavor).can;
  const a11y = label
    ? { role: "img" as const, "aria-label": label }
    : { "aria-hidden": true as const };
  return (
    <svg viewBox="0 0 400 400" className={className} focusable="false" {...a11y}>
      {[-22, 0, 22].map((rot, i) => (
        <g key={rot} transform={`translate(200 360) rotate(${rot}) translate(-38 -320)`}>
          <rect width="76" height="300" rx="8" fill={i === 1 ? c.body : c.deep} stroke={c.ink} strokeWidth="3" />
          <path d="M0 14 H76 M0 286 H76" stroke={c.ink} strokeWidth="2" strokeDasharray="4 4" />
          <circle cx="38" cy="96" r="26" fill={c.sun} />
          <text
            transform="translate(48 270) rotate(-90)"
            fontSize="34"
            fill={i === 1 ? c.ink : "#fff"}
            style={{ fontFamily: "var(--font-display)" }}
          >
            ICARUS
          </text>
          <text
            transform="translate(66 270) rotate(-90)"
            fontSize="9"
            fontWeight="700"
            fill={i === 1 ? c.ink : "#fff"}
            style={{ fontFamily: "var(--font-sans)", letterSpacing: "2px" }}
          >
            FLIGHT STICK · ZERO SUGAR
          </text>
        </g>
      ))}
      {count ? (
        <g transform="translate(316 92) rotate(10)">
          <circle r="44" fill={c.ink} />
          <text y="8" textAnchor="middle" fontSize="38" fill={c.body} style={{ fontFamily: "var(--font-display)" }}>
            ×{count}
          </text>
        </g>
      ) : null}
    </svg>
  );
}
