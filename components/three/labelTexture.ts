import { getFlavor, type FlavorId } from "@/data/flavors";

/**
 * Draws the unwrapped can label on a 2D canvas. u = 0.5 is the front of the
 * can (the cylinder starts at theta = PI), so the hero art is centered.
 */
export function drawLabel(flavorId: FlavorId, zero: boolean, display: string, sans: string) {
  const flavor = getFlavor(flavorId);
  const c = zero ? flavor.zeroCan : flavor.can;
  const w = 2048;
  const h = 1368;
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext("2d")!;

  ctx.fillStyle = c.body;
  ctx.fillRect(0, 0, w, h);

  const cx = w / 2;
  const sunY = h * 0.36;

  // Rays
  ctx.save();
  ctx.translate(cx, sunY);
  ctx.fillStyle = c.sun;
  for (let i = 0; i < 24; i++) {
    ctx.rotate((Math.PI * 2) / 24);
    ctx.beginPath();
    ctx.roundRect(-9, -h * 0.5, 18, h * 0.17, 9);
    ctx.fill();
  }
  ctx.restore();

  // Sun
  ctx.beginPath();
  ctx.arc(cx, sunY, h * 0.23, 0, Math.PI * 2);
  ctx.fillStyle = c.sun;
  ctx.fill();

  // Wordmark
  ctx.fillStyle = c.ink;
  ctx.textAlign = "center";
  ctx.textBaseline = "alphabetic";
  ctx.font = `${Math.round(h * 0.2)}px ${display}`;
  ctx.fillText("ICARUS", cx, sunY + h * 0.08);

  // Wings: two fans of feathers
  const drawWing = (flip: number) => {
    ctx.save();
    ctx.translate(cx + flip * 6, h * 0.66);
    ctx.scale(flip * 1.25, 1.25);
    for (let i = 0; i < 7; i++) {
      const len = 120 + i * 30;
      ctx.save();
      ctx.rotate(((-58 + i * 11) * Math.PI) / 180);
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.quadraticCurveTo(len * 0.5, -(18 + i * 1.5), len, 0);
      ctx.quadraticCurveTo(len * 0.5, 18 + i * 1.5, 0, 0);
      ctx.fillStyle = c.wing;
      ctx.fill();
      ctx.lineWidth = 4;
      ctx.strokeStyle = c.ink;
      ctx.stroke();
      ctx.restore();
    }
    ctx.restore();
  };
  drawWing(1);
  drawWing(-1);

  // Flavor band (wraps all the way around)
  ctx.fillStyle = c.deep;
  ctx.fillRect(0, h * 0.74, w, h * 0.16);
  ctx.fillStyle = zero ? c.ink : "#ffffff";
  ctx.font = `${Math.round(h * 0.1)}px ${display}`;
  ctx.fillText(flavor.name.toUpperCase(), cx, h * 0.855);

  // Repeat the name small on the back of the band
  ctx.font = `${Math.round(h * 0.05)}px ${display}`;
  ctx.fillText("FLY HIGHER · BURN BRIGHTER", w * 0.02 + 300, h * 0.84);
  ctx.fillText("FLY HIGHER · BURN BRIGHTER", w * 0.98 - 300, h * 0.84);

  ctx.fillStyle = c.ink;
  ctx.font = `700 ${Math.round(h * 0.024)}px ${sans}`;
  ctx.fillText("ENERGY DRINK · 250 ML · 80 MG CAFFEINE", cx, h * 0.95);

  // Side panels: required-style small print
  const panel = (x: number) => {
    ctx.save();
    ctx.translate(x, h * 0.4);
    ctx.textAlign = "left";
    ctx.fillStyle = c.ink;
    ctx.font = `${Math.round(h * 0.045)}px ${display}`;
    ctx.fillText(zero || flavorId === "zero-cloud" ? "ZERO SUGAR" : "REAL FRUIT FLAVOR", -170, -120);
    ctx.font = `600 ${Math.round(h * 0.02)}px ${sans}`;
    const lines = [
      "HIGH CAFFEINE CONTENT",
      "(32 MG/100 ML). NOT RECOMMENDED",
      "FOR CHILDREN, PREGNANT OR",
      "BREASTFEEDING WOMEN OR PEOPLE",
      "SENSITIVE TO CAFFEINE.",
      "",
      "ICARUS ENERGY CO. — LOS ANGELES",
    ];
    lines.forEach((l, i) => ctx.fillText(l, -170, -60 + i * 34));
    ctx.restore();
  };
  panel(w * 0.12);
  panel(w * 0.88 - 170);

  if (zero || flavorId === "zero-cloud") {
    ctx.save();
    ctx.translate(cx + h * 0.27, h * 0.12);
    ctx.rotate(0.2);
    ctx.beginPath();
    ctx.arc(0, 0, 78, 0, Math.PI * 2);
    ctx.fillStyle = c.ink;
    ctx.fill();
    ctx.fillStyle = c.body === "#111111" ? c.sun : c.body;
    ctx.font = `${44}px ${display}`;
    ctx.fillText("ZERO", 0, 2);
    ctx.font = `${28}px ${display}`;
    ctx.fillText("SUGAR", 0, 38);
    ctx.restore();
  }

  return canvas;
}
