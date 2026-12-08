"use client";

import { useId } from "react";
import { getFlavor, type FlavorId } from "@/data/flavors";

type Props = {
  flavor: FlavorId;
  zero?: boolean;
  size?: "250" | "500";
  className?: string;
  /** Accessible label. Omit to render as decorative. */
  label?: string;
};

/** Feather fan used as the "wing" on every Icarus can. */
function Wing({ color, stroke, x, y, scale = 1, flip = false }: {
  color: string;
  stroke: string;
  x: number;
  y: number;
  scale?: number;
  flip?: boolean;
}) {
  const feathers = Array.from({ length: 7 }, (_, i) => i);
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -scale : scale} ${scale})`}>
      {feathers.map((i) => {
        const len = 46 + i * 11;
        const angle = -58 + i * 11;
        return (
          <path
            key={i}
            d={`M0 0 Q ${len * 0.5} -${7 + i * 0.6} ${len} 0 Q ${len * 0.5} ${7 + i * 0.6} 0 0 Z`}
            transform={`rotate(${angle})`}
            fill={color}
            stroke={stroke}
            strokeWidth={1.6}
          />
        );
      })}
    </g>
  );
}

export function CanArt({ flavor, zero = false, size = "250", className, label }: Props) {
  const uid = useId().replace(/:/g, "");
  const f = getFlavor(flavor);
  const c = zero ? f.zeroCan : f.can;
  const tall = size === "500";
  // 500 ml cans are drawn taller; the label artwork stretches with them.
  const h = tall ? 560 : 480;
  const bodyTop = 56;
  const bodyBottom = h - 52;
  const bodyH = bodyBottom - bodyTop;
  const sunY = bodyTop + bodyH * 0.36;
  const nameParts = f.name.toUpperCase().split(" ");

  return (
    <svg
      viewBox={`0 0 220 ${h}`}
      className={className}
      role={label ? "img" : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
      focusable="false"
    >
      <defs>
        <linearGradient id={`metal-${uid}`} x1="0" x2="1">
          <stop offset="0" stopColor="#6b6b6b" />
          <stop offset=".22" stopColor="#d9d9d9" />
          <stop offset=".34" stopColor="#ffffff" />
          <stop offset=".55" stopColor="#a3a3a3" />
          <stop offset=".85" stopColor="#5a5a5a" />
          <stop offset="1" stopColor="#3d3d3d" />
        </linearGradient>
        <linearGradient id={`shade-${uid}`} x1="0" x2="1">
          <stop offset="0" stopColor="#000" stopOpacity=".42" />
          <stop offset=".14" stopColor="#000" stopOpacity=".06" />
          <stop offset=".27" stopColor="#fff" stopOpacity=".42" />
          <stop offset=".36" stopColor="#fff" stopOpacity="0" />
          <stop offset=".72" stopColor="#000" stopOpacity=".04" />
          <stop offset=".9" stopColor="#000" stopOpacity=".26" />
          <stop offset="1" stopColor="#000" stopOpacity=".5" />
        </linearGradient>
        <clipPath id={`body-${uid}`}>
          <rect x="20" y={bodyTop} width="180" height={bodyH} />
        </clipPath>
      </defs>

      {/* Shoulder + lid */}
      <path
        d={`M20 ${bodyTop + 6} C20 44 34 34 42 24 L178 24 C186 34 200 44 200 ${bodyTop + 6} Z`}
        fill={`url(#metal-${uid})`}
      />
      <ellipse cx="110" cy="24" rx="68" ry="9" fill={`url(#metal-${uid})`} stroke="#00000033" />
      <ellipse cx="110" cy="24" rx="56" ry="6" fill="none" stroke="#00000040" />
      <rect x="96" y="17" width="34" height="9" rx="4.5" fill="#bdbdbd" stroke="#00000055" />

      {/* Label */}
      <g clipPath={`url(#body-${uid})`}>
        <rect x="20" y={bodyTop} width="180" height={bodyH} fill={c.body} />
        {/* Sun + rays */}
        <g transform={`translate(110 ${sunY})`}>
          {Array.from({ length: 18 }, (_, i) => (
            <rect
              key={i}
              x="-3"
              y="-150"
              width="6"
              height="58"
              rx="3"
              fill={c.sun}
              opacity=".9"
              transform={`rotate(${i * 20})`}
            />
          ))}
          <circle r="74" fill={c.sun} />
          <circle r="74" fill="none" stroke={c.ink} strokeWidth="3" strokeDasharray="2 7" opacity=".5" />
        </g>
        {/* Wordmark */}
        <text
          x="110"
          y={sunY + 24}
          textAnchor="middle"
          fontSize="66"
          fill={c.ink}
          style={{ fontFamily: "var(--font-display)", letterSpacing: "1px" }}
        >
          ICARUS
        </text>
        {/* Wings */}
        <Wing color={c.wing} stroke={c.ink} x={112} y={sunY + 128} scale={0.95} />
        <Wing color={c.wing} stroke={c.ink} x={108} y={sunY + 128} scale={0.95} flip />
        {/* Flavor band */}
        <rect x="20" y={bodyBottom - 118} width="180" height="84" fill={c.deep} />
        {nameParts.length > 2 ? (
          <>
            <text x="110" y={bodyBottom - 82} textAnchor="middle" fontSize="30" fill={zero ? c.ink : "#fff"} style={{ fontFamily: "var(--font-display)" }}>
              {nameParts.slice(0, 2).join(" ")}
            </text>
            <text x="110" y={bodyBottom - 48} textAnchor="middle" fontSize="30" fill={zero ? c.ink : "#fff"} style={{ fontFamily: "var(--font-display)" }}>
              {nameParts.slice(2).join(" ")}
            </text>
          </>
        ) : (
          <text x="110" y={bodyBottom - 62} textAnchor="middle" fontSize="36" fill={zero ? c.ink : "#fff"} style={{ fontFamily: "var(--font-display)" }}>
            {f.name.toUpperCase()}
          </text>
        )}
        <text
          x="110"
          y={bodyBottom - 12}
          textAnchor="middle"
          fontSize="10"
          fontWeight="700"
          fill={c.ink}
          style={{ fontFamily: "var(--font-sans)", letterSpacing: "2.5px" }}
        >
          ENERGY DRINK · {tall ? "500" : "250"} ML
        </text>
        {/* Zero sugar stamp */}
        {(zero || flavor === "zero-cloud") && (
          <g transform={`translate(160 ${bodyTop + 30}) rotate(12)`}>
            <circle r="26" fill={c.ink} />
            <text y="-2" textAnchor="middle" fontSize="13" fill={c.body === "#111111" ? c.sun : c.body} style={{ fontFamily: "var(--font-display)" }}>
              ZERO
            </text>
            <text y="12" textAnchor="middle" fontSize="9" fill={c.body === "#111111" ? c.sun : c.body} style={{ fontFamily: "var(--font-display)" }}>
              SUGAR
            </text>
          </g>
        )}
        {/* Cylinder shading */}
        <rect x="20" y={bodyTop} width="180" height={bodyH} fill={`url(#shade-${uid})`} />
      </g>

      {/* Base */}
      <path
        d={`M20 ${bodyBottom - 2} C20 ${bodyBottom + 14} 34 ${bodyBottom + 24} 44 ${bodyBottom + 28} L176 ${bodyBottom + 28} C186 ${bodyBottom + 24} 200 ${bodyBottom + 14} 200 ${bodyBottom - 2} Z`}
        fill={`url(#metal-${uid})`}
      />
    </svg>
  );
}
