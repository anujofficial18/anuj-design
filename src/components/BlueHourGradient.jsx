import React, { useEffect, useRef } from 'react';

// ─── FeralUI PRISM2 (Slats Crest) Math & Animation Engine ────────────────────────
// Colors: STORM BLUE #22265E · CLEAR HANADA #3B4EA8 · PALE LAGOON #7785DE · GLASS INDIGO #BCC4F1 · ICE HANADA #E4E9FA

const STOPS = ["#22265E", "#3B4EA8", "#7785DE", "#BCC4F1", "#E4E9FA"];
const q2 = 96;
const h2 = 0.6;
const fe = 20.75;
const T1 = { count: 11, gap: 0, envelope: "ramp" };
const l4 = { shape: "crest", direction: 0, size: 100, height: 38, focus: 50, position: 50, blend: 65, facets: 35, motion: "expand", reverse: false };

function hexToRgb(e) {
  const t = parseInt(e.slice(1), 16);
  return [t >> 16 & 255, t >> 8 & 255, t & 255];
}

function sRgbToLinear(e) {
  const t = hexToRgb(e).map(a => {
    const h = a / 255;
    return h <= 0.04045 ? h / 12.92 : Math.pow((h + 0.055) / 1.055, 2.4);
  });
  const [n, o, i] = t;
  const l = Math.cbrt(0.4122214708 * n + 0.5363325363 * o + 0.0514459929 * i);
  const c = Math.cbrt(0.2119034982 * n + 0.6806995451 * o + 0.1073969566 * i);
  const d = Math.cbrt(0.0883024619 * n + 0.2817188376 * o + 0.6299787005 * i);
  return [
    0.2104542553 * l + 0.793617785 * c - 0.0040720468 * d,
    1.9779984951 * l - 2.428592205 * c + 0.4505937099 * d,
    0.0259040371 * l + 0.7827717662 * c - 0.808675766 * d,
  ];
}

function oklabToRgb(e, t, n) {
  const o = Math.pow(e + 0.3963377774 * t + 0.2158037573 * n, 3);
  const i = Math.pow(e - 0.1055613458 * t - 0.0638541728 * n, 3);
  const l = Math.pow(e - 0.0894841775 * t - 1.291485548 * n, 3);
  return [
    4.0767416621 * o - 3.3077115913 * i + 0.2309699292 * l,
    -1.2684380046 * o + 2.6097574011 * i - 0.3413193965 * l,
    -0.0041960863 * o - 0.7034186147 * i + 1.707614701 * l,
  ].map(a => Math.min(255, Math.max(0, Math.round(255 * (a <= 0.0031308 ? 12.92 * a : 1.055 * Math.pow(a, 1 / 2.4) - 0.055)))));
}

function interpolateOklab(e, t, n) {
  const o = sRgbToLinear(e);
  const i = sRgbToLinear(t);
  return oklabToRgb(o[0] + (i[0] - o[0]) * n, o[1] + (i[1] - o[1]) * n, o[2] + (i[2] - o[2]) * n);
}

function makeDivs(e) {
  return Array.from({ length: Math.max(0, e - 1) }, (t, n) => (n + 1) / e);
}

function stopPositions(e, t) {
  if (e <= 1) return [50];
  const o = [0, ...(t && t.length === e - 1 ? t : makeDivs(e)), 1];
  return Array.from({ length: e }, (i, l) => (o[l] + o[l + 1]) / 2 * 100);
}

function samplePalette(e, t, n) {
  const o = stopPositions(e.length, t).map(i => i / 100);
  if (n <= o[0]) return hexToRgb(e[0]);
  if (n >= o[o.length - 1]) return hexToRgb(e[e.length - 1]);
  for (let i = 0; i < o.length - 1; i++) {
    if (n >= o[i] && n <= o[i + 1]) {
      const l = (n - o[i]) / Math.max(1e-6, o[i + 1] - o[i]);
      return interpolateOklab(e[i], e[i + 1], l);
    }
  }
  return hexToRgb(e[e.length - 1]);
}

function sampleLut(e, t) {
  const n = Math.max(0, Math.min(1, t)) * (e.length - 1);
  const o = Math.floor(n);
  const i = e[o];
  const l = e[Math.min(e.length - 1, o + 1)];
  const c = n - o;
  return [i[0] + (l[0] - i[0]) * c, i[1] + (l[1] - i[1]) * c, i[2] + (l[2] - i[2]) * c];
}

function rgbString([e, t, n]) {
  return `rgb(${e | 0},${t | 0},${n | 0})`;
}

function normalizeFusion(e) {
  const t = { ...l4, ...e };
  const n = (o, i, l, c) => (Number.isFinite(o) ? Math.min(c, Math.max(l, o)) : i);
  return {
    shape: ["crest", "valley", "tide", "slant", "lens"].includes(t.shape) ? t.shape : "crest",
    direction: Math.round(n(t.direction, 0, 0, 3)),
    size: n(t.size, 100, 40, 180),
    height: n(t.height, 60, 0, 100),
    focus: n(t.focus, 50, 0, 100),
    position: n(t.position, 50, 0, 100),
    blend: n(t.blend, 65, 10, 100),
    facets: n(t.facets, 35, 0, 100),
    motion: ["expand", "gather", "breathe"].includes(t.motion) ? t.motion : "expand",
    reverse: Boolean(t.reverse),
  };
}

const smoothstep = e => {
  const t = Math.min(1, Math.max(0, e));
  return t * t * (3 - 2 * t);
};

function slatCount(e) {
  return Number.isFinite(e) ? Math.max(3, Math.min(16, Math.round(e))) : T1.count;
}

function computeSlats(e, t, n, o) {
  const i = slatCount(n.count);
  const l = normalizeFusion(n.fusion);
  const c = l.motion === "breathe" ? fe * 0.48 : o * 0.48 * (l.motion === "gather" ? -1 : 1);
  const d = smoothstep((o - fe + h2) / h2);
  const a = 1 - Math.pow(1 - d, 3);
  const h = samplePalette(e, t, l.reverse ? 1 : 0);
  const u = Array.from({ length: 256 }, (F, b) => samplePalette(e, t, b / 255));
  const f = [];
  const p = Math.floor(-c);
  const m = Math.ceil(i - c);

  for (const F of [-1, 1]) {
    for (let b = p; b < m; b++) {
      const C = Math.max(0, (b + c) / i);
      const y = Math.min(1, (b + 1 + c) / i);
      if (y <= C) continue;
      const w = F < 0 ? (1 - y) / 2 : (1 + C) / 2;
      const O = F < 0 ? (1 - C) / 2 : (1 + y) / 2;
      const D = (w + O) / 2;
      const T = (D - l.focus / 100) * 2 / (l.size / 100);
      const x = 0.5 - 0.5 * Math.cos(Math.min(1, Math.abs(T)) * Math.PI);
      const j = l.shape === "valley" ? 1 - x
        : l.shape === "tide" ? 0.5 + 0.34 * Math.sin(T * Math.PI * 1.3 + 0.6) + 0.14 * Math.sin(T * Math.PI * 2.1 - 0.8)
        : l.shape === "slant" ? smoothstep(0.5 + T * 0.5) : x;
      const S = (l.motion === "breathe" ? 0.045 : 0.015) * Math.sin(o * 0.32);
      const v = (l.position - 50) * 0.009;
      // Push down gradient bars so headline & bio have 100% deep storm blue contrast,
      // and the luminous slats rise up cleanly from the lower portion (under the text)
      const verticalPush = 0.45;
      const I = 0.28 + verticalPush + j * (l.height * 0.004) + (l.shape === "lens" ? 0 : v) + S;
      const R = (0.025 * Math.sin(b * 1.8) + 0.012 * Math.sin(b * 0.73 + o * 0.24)) * (l.facets / 35);
      const M = Math.abs(D - 0.5) * 2;
      const A = d >= 1 ? 1 : d * (1 - smoothstep((M - a) / 0.16));
      const E = [];

      for (let L = 0; L < q2; L++) {
        const B = L / (q2 - 1);
        const k = l.shape === "lens" ? Math.abs(B - 0.5 - v) * 2 : B;
        const P = 0.16 + l.blend * 0.005;
        const G = smoothstep((k - I + 0.18) / P);
        const H = l.shape === "lens" ? 0.16 : 0.02;
        const W = Math.min(1, Math.max(0, H + (0.98 - H) * G + R));
        const U = sampleLut(u, l.reverse ? 1 - W : W);
        E.push(`rgb(${[
          h[0] + (U[0] - h[0]) * A,
          h[1] + (U[1] - h[1]) * A,
          h[2] + (U[2] - h[2]) * A
        ].map(V => Number(V.toFixed(3))).join(",")})`);
      }
      f.push({ start: w, end: O, colors: E });
    }
  }
  return f.sort((F, b) => F.start - b.start);
}

function dirMatrix(e, t, n) {
  return n === 1 ? [0, t, -e, 0, e, 0]
    : n === 2 ? [-e, 0, 0, -t, e, t]
    : n === 3 ? [0, -t, e, 0, 0, t]
    : [e, 0, 0, t, 0, 0];
}

function renderFrame(ctx, w, h, stops, divs, params = T1, time = fe) {
  const d = normalizeFusion(params.fusion);
  ctx.fillStyle = rgbString(samplePalette(stops, divs, d.reverse ? 1 : 0));
  ctx.fillRect(0, 0, w, h);
  const a = 1 / (d.direction % 2 ? h : w);
  ctx.save();
  ctx.transform(...dirMatrix(w, h, d.direction));
  const slats = computeSlats(stops, divs, params, time);
  for (const slat of slats) {
    const grad = ctx.createLinearGradient(0, 0, 0, 1);
    slat.colors.forEach((color, p) => grad.addColorStop(p / (q2 - 1), color));
    ctx.fillStyle = grad;
    ctx.fillRect(slat.start, 0, slat.end - slat.start + a, 1);
  }
  ctx.restore();
}

/**
 * Animated FeralUI "Blue hour" Gradient
 * Runs at 60fps using HTML5 Canvas, perfectly animating the cathedral arch of slats.
 */
export default function BlueHourGradient({ style, speed = 24 }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId = null;
    let lastTime = 0;
    let currentTime = fe; // Starts directly at the iconic crest preview state

    const updateSize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = Math.max(1, Math.round(rect.width * dpr));
      const h = Math.max(1, Math.round(rect.height * dpr));
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
      }
      renderFrame(ctx, canvas.width, canvas.height, STOPS, undefined, T1, currentTime);
    };

    updateSize();
    window.addEventListener('resize', updateSize);

    const animate = (timestamp) => {
      if (lastTime > 0) {
        const delta = Math.min((timestamp - lastTime) / 1000, 0.05);
        // Advance time gently based on speed setting
        currentTime += (speed / 100) * 1.2 * delta;
      }
      lastTime = timestamp;

      if (canvas.width > 0 && canvas.height > 0) {
        renderFrame(ctx, canvas.width, canvas.height, STOPS, undefined, T1, currentTime);
      }
      animId = requestAnimationFrame(animate);
    };

    animId = requestAnimationFrame(animate);

    return () => {
      if (animId) cancelAnimationFrame(animId);
      window.removeEventListener('resize', updateSize);
    };
  }, [speed]);

  return (
    <div
      role="img"
      aria-label="Blue hour animated gradient"
      style={{
        position: 'absolute',
        inset: 0,
        overflow: 'hidden',
        pointerEvents: 'none',
        zIndex: 0,
        background: '#22265E',
        ...style,
      }}
    >
      <canvas
        ref={canvasRef}
        style={{
          display: 'block',
          width: '100%',
          height: '100%',
          position: 'absolute',
          inset: 0,
        }}
      />
    </div>
  );
}
