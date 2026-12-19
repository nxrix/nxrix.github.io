---
layout: default
title: "Home"
---

<div id="time-wrap" style="position:relative;display:flex;justify-content:center;align-items:center;padding:28px 16px;margin-bottom:calc(16px + 1rem);overflow:hidden;border-radius:8px">
  <canvas id="gl" style="position:absolute;inset:0;width:100%;height:100%;touch-action:none"></canvas>
  <h2 id="time" style="position:relative;z-index:1;transform:scale(1.25,1);margin:0;pointer-events:none"></h2>
</div>

# Home
<div style="max-width:77ch;padding:24px;font-size:13px;border-radius:8px;margin:16px 0;outline:1px solid var(--theme-foreground-faintest)">
  <img draggable="false" src="./assets/images/icons/skin-2.png" width="36" height="36" style="display:block;margin-left:-2px;margin-bottom:-50px;image-rendering:pixelated">
  <img draggable="false" src="./assets/images/icons/skin-1.png" width="32" height="32" style="float:left;border-radius:4px;margin:16px 16px 0 0;image-rendering:pixelated">
  <br>
  Hello! This is one of the places I share things I make. I love beautiful and colorful things. I mostly work with JavaScript, C, Lua, and GLSL.
</div>
{% include previews.html items=site.data.lists.main %}

<hr>
## Fractals
{% include previews.html items=site.data.lists.fractals %}

<hr>
## Math
{% include previews.html items=site.data.lists.math %}

<script type="module">
import * as THREE from "https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.js";

const epoch = new Date("2021-09-26T10:37:00.000+03:30");
const timeWrap = document.getElementById("time-wrap");
const timeEl = document.getElementById("time");
const canvas = document.getElementById("gl");

let lastTimeText = "";
function updateTimeText() {
  const d = new Date(Date.now() - epoch);
  const n = Math.floor(d.getTime() / 1000);
  const s1 = Math.floor(n / (60 * 60 * 24)).toString();
  const s2 = [d.getUTCHours(), d.getUTCMinutes(), d.getUTCSeconds()]
    .map(v => v.toString().padStart(2, "0"))
    .join(":");
  const next = `${s1} ${s2}`;
  if (next !== lastTimeText) {
    lastTimeText = next;
    timeEl.innerText = next;
  }
}
updateTimeText();

const glOpts = {
  alpha: false,
  antialias: false,
  depth: false,
  stencil: false,
  powerPreference: "high-performance"
};
const gl = canvas.getContext("webgl", glOpts) || canvas.getContext("experimental-webgl", glOpts);

if (!gl) {
  const tickFallback = () => {
    updateTimeText();
    requestAnimationFrame(tickFallback);
  };
  tickFallback();
} else {
  const furConfig = {
    length: 0.19,
    density: 0.88,
    ao: 1.0,
    flow: 0.45,
    hairPx: 1.15,
    flowPxScale: 52,
    coatScale: 1.5,
    coatTilePx: 560,
    windStrength: 0.16,
    windSpeed: 1.5
  };

  const brushConfig = {
    radiusPx: 64,
    strength: 0.5,
    cellPx: 5
  };

  const linSteps = 16;
  const binSteps = 3;
  const furSize = 256;
  const furGrid = 128;
  const clumpSize = 64;
  const coatSize = 512;

  const ginger = { base: "ebba82", mark: "bd763e", dorsal: "df9f63", width: 0.05, frequency: 0.78 };
  const brown  = { base: "b89e7d", mark: "594b3e", dorsal: "9d8466", width: 0.03, frequency: 0.72 };
  const grey   = { base: "aba9a4", mark: "636264", dorsal: "969490", width: 0.03, frequency: 0.74 };
  const cream  = { base: "f0d8b6", mark: "cfa97e", dorsal: "e6c69c", width: 0.06, frequency: 0.79 };
  const blue   = { base: "b4bac3", mark: "727b89", dorsal: "a0a8b3", width: 0.03, frequency: 0.75 };
  const silver = { base: "e4e3df", mark: "616164", dorsal: "cfd0cd", width: 0.08, frequency: 0.78 };
  const solidBlue = "788397";
  const solidCream = "f2d1a4";

  const coatSpecs = [
    [0, "Ginger tabby", "tabby", ginger],
    [3, "Brown tabby", "tabby", brown],
    [1, "Grey tabby", "tabby", grey],
    [13, "Cream tabby", "tabby", cream],
    [14, "Blue tabby", "tabby", blue],
    [11, "Silver tabby", "tabby", silver],
    [6, "White", "solid", "f6f1e9"],
    [9, "Cream", "solid", solidCream],
    [16, "Lilac", "solid", "baa8a5"],
    [15, "Chocolate", "solid", "684133"],
    [8, "Blue", "solid", solidBlue],
    [7, "Black", "solid", "211f21"],
    [10, "Ginger & white", "tabby", ginger, null, true],
    [17, "Brown & white", "tabby", brown, null, true],
    [18, "Grey & white", "tabby", grey, null, true],
    [20, "Cream & white", "solid", solidCream, null, true],
    [19, "Blue & white", "solid", solidBlue, null, true],
    [2, "Black & white", "solid", "242127", null, true],
    [4, "Calico", "patch", "221e1e", "e79144", true],
    [21, "Dilute calico", "patch", "7e8793", "f5cc99", true],
    [22, "Caliby", "torbie", "aa976f", ginger.base, true],
    [5, "Tortoiseshell", "tortie", "211d1e", "c57437"],
    [23, "Blue cream", "tortie", "747e91", "f0c997"],
    [27, "Shaded silver", "shaded", "4f5156", "edece8"],
    [28, "Shaded gold", "shaded", "6e4228", "efbe77"],
    [30, "Classic tabby", "classic", "b89265", "4a3425"],
    [31, "Spotted", "spot", "bf986c", "4c3222"],
    [32, "Rosetted", "rosette", "d7ab6d", "4c2c18"],
    [35, "Snow rosettes", "rosette", "eadfc6", "897368"],
    [34, "Marbled", "marble", "ccad8c", "4e382e"],
    [33, "Ticked", "ticked", "c08853", "593b27"]
  ];

  const hexToLin = h => [0, 2, 4].map(i => Math.pow(parseInt(h.slice(i, i + 2), 16) / 255, 2.2));
  const clamp01 = v => v < 0 ? 0 : v > 1 ? 1 : v;
  const quintic = t => t * t * t * (t * (t * 6 - 15) + 10);
  const sstep = (a, b, x) => { const t = clamp01((x - a) / (b - a)); return t * t * (3 - 2 * t); };
  const mix3 = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];
  const makeRng = seed => () => ((seed = (seed * 1664525 + 1013904223) >>> 0) / 4294967296);
  const aces = v => (v * (2.51 * v + 0.03)) / (v * (2.43 * v + 0.59) + 0.14);

  const coats = coatSpecs.map(([id, en, style, r, a, white = false]) => {
    const cfg = typeof r === "string" ? { base: r, mark: a } : r;
    const baseHex = cfg.base, markHex = cfg.mark || cfg.base, dorsalHex = cfg.dorsal || cfg.base;
    return {
      id, en, style, baseHex, markHex, dorsalHex, white,
      base: hexToLin(baseHex), mark: hexToLin(markHex), dorsal: hexToLin(dorsalHex),
      banding: [cfg.width ?? 0, cfg.frequency ?? 0.78]
    };
  });

  function makePeriodicNoise(n, rnd) {
    const a = new Float32Array(n * n);
    for (let i = 0; i < a.length; i++) a[i] = rnd();
    return (u, v) => {
      const x = u * n, y = v * n;
      const x0 = Math.floor(x) % n, y0 = Math.floor(y) % n;
      const x1 = (x0 + 1) % n, y1 = (y0 + 1) % n;
      const sx = quintic(x - Math.floor(x)), sy = quintic(y - Math.floor(y));
      return (a[y0 * n + x0] + (a[y0 * n + x1] - a[y0 * n + x0]) * sx) * (1 - sy) +
             (a[y1 * n + x0] + (a[y1 * n + x1] - a[y1 * n + x0]) * sx) * sy;
    };
  }

  function createFurTex() {
    const rnd = makeRng(7331), cells = furGrid * furGrid;
    const cx = new Float32Array(cells), cy = new Float32Array(cells);
    const cLen = new Float32Array(cells), cShade = new Float32Array(cells);
    for (let i = 0; i < cells; i++) {
      cx[i] = 0.15 + 0.70 * rnd();
      cy[i] = 0.15 + 0.70 * rnd();
      cLen[i] = rnd() > 0.42 ? 0.76 + 0.24 * rnd() : 0.46 + 0.32 * rnd();
      cShade[i] = rnd();
    }
    const n = furSize * furSize, scale = furGrid / furSize, rMax = 0.68;
    const rawH = new Float32Array(n), rawS = new Float32Array(n), rawNx = new Float32Array(n), rawNy = new Float32Array(n);
    for (let py = 0; py < furSize; py++) {
      const gy = py * scale, iy0 = Math.floor(gy);
      for (let px = 0; px < furSize; px++) {
        const gx = px * scale, ix0 = Math.floor(gx);
        let maxH = 0, bS = 0.5, bRx = 0, bRy = 0;
        for (let dy = -1; dy <= 1; dy++) {
          const wy = ((iy0 + dy) % furGrid + furGrid) % furGrid;
          for (let dx = -1; dx <= 1; dx++) {
            const wx = ((ix0 + dx) % furGrid + furGrid) % furGrid;
            const k = wy * furGrid + wx;
            const rx = (ix0 + dx) + cx[k] - gx, ry = (iy0 + dy) + cy[k] - gy;
            const d = Math.hypot(rx, ry);
            if (d < rMax) {
              const cone = cLen[k] * Math.pow(1 - d / rMax, 0.44);
              if (cone > maxH) { maxH = cone; bS = cShade[k]; bRx = rx; bRy = ry; }
            }
          }
        }
        const o = py * furSize + px;
        rawH[o] = maxH; rawS[o] = bS; rawNx[o] = -bRx / rMax; rawNy[o] = -bRy / rMax;
      }
    }

    const hist = new Uint32Array(256);
    for (let i = 0; i < n; i++) hist[Math.min(255, (rawH[i] * 255) | 0)]++;
    let acc = 0, bin = 250;
    for (let b = 0; b < 256; b++) if ((acc += hist[b]) >= n * 0.996) { bin = b; break; }
    const invN = 1 / Math.max(0.5, bin / 255);
    const data = new Uint8Array(n * 4);
    for (let i = 0; i < n; i++) {
      const o = i * 4;
      data[o]     = Math.round(clamp01(rawH[i] * invN) * 255);
      data[o + 1] = Math.round(clamp01(rawS[i]) * 255);
      data[o + 2] = Math.round(clamp01(rawNx[i] * 0.5 + 0.5) * 255);
      data[o + 3] = Math.round(clamp01(rawNy[i] * 0.5 + 0.5) * 255);
    }
    const tex = new THREE.DataTexture(data, furSize, furSize, THREE.RGBAFormat);
    tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
    tex.minFilter = tex.magFilter = THREE.LinearFilter;
    tex.generateMipmaps = false;
    tex.needsUpdate = true;
    return tex;
  }

  function createClumpTex() {
    const rnd = makeRng(42019);
    const nA = makePeriodicNoise(4, rnd), nB = makePeriodicNoise(8, rnd), nC = makePeriodicNoise(16, rnd);
    const tX = makePeriodicNoise(4, rnd), tY = makePeriodicNoise(4, rnd);
    const data = new Uint8Array(clumpSize * clumpSize * 4);
    for (let y = 0; y < clumpSize; y++) {
      for (let x = 0; x < clumpSize; x++) {
        const u = x / clumpSize, v = y / clumpSize, o = (y * clumpSize + x) * 4;
        const cl = clamp01(nA(u, v) * 0.50 + nB(u, v) * 0.35 + nC(u, v) * 0.15);
        data[o]     = Math.round(cl * 255);
        data[o + 1] = Math.round(tX(u, v) * 255);
        data[o + 2] = Math.round(tY(u, v) * 255);
        data[o + 3] = Math.round((0.52 + 0.48 * cl) * 255);
      }
    }
    const tex = new THREE.DataTexture(data, clumpSize, clumpSize, THREE.RGBAFormat);
    tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
    tex.minFilter = tex.magFilter = THREE.LinearFilter;
    tex.generateMipmaps = false;
    tex.needsUpdate = true;
    return tex;
  }

  const coatN = coatSize * coatSize;
  const fbmLow = new Float32Array(coatN), fbmMid = new Float32Array(coatN);
  const mottleField = new Float32Array(coatN), spotField = new Float32Array(coatN);
  const coatData = new Uint8Array(coatN * 4);
  const coatTex = new THREE.DataTexture(coatData, coatSize, coatSize, THREE.RGBAFormat);
  coatTex.wrapS = coatTex.wrapT = THREE.RepeatWrapping;
  coatTex.generateMipmaps = true;
  coatTex.minFilter = THREE.LinearMipmapLinearFilter;
  coatTex.magFilter = THREE.LinearFilter;

  (function buildCoatFields() {
    const rnd = makeRng(104729);
    const l1 = makePeriodicNoise(3, rnd), l2 = makePeriodicNoise(6, rnd), l3 = makePeriodicNoise(12, rnd);
    const m1 = makePeriodicNoise(5, rnd), m2 = makePeriodicNoise(10, rnd), m3 = makePeriodicNoise(20, rnd);
    const t1 = makePeriodicNoise(8, rnd), t2 = makePeriodicNoise(16, rnd);
    const sG = 12, sx = new Float32Array(sG * sG), sy = new Float32Array(sG * sG);
    for (let i = 0; i < sG * sG; i++) { sx[i] = 0.22 + 0.56 * rnd(); sy[i] = 0.22 + 0.56 * rnd(); }
    for (let py = 0; py < coatSize; py++) {
      const v = py / coatSize;
      for (let px = 0; px < coatSize; px++) {
        const u = px / coatSize, i = py * coatSize + px;
        fbmLow[i] = l1(u, v) * 0.60 + l2(u, v) * 0.28 + l3(u, v) * 0.12;
        fbmMid[i] = m1(u, v) * 0.55 + m2(u, v) * 0.30 + m3(u, v) * 0.15;
        mottleField[i] = t1(u, v) * 0.65 + t2(u, v) * 0.35;
        const gx = u * sG, gy = v * sG, ix0 = Math.floor(gx), iy0 = Math.floor(gy);
        let md2 = 9;
        for (let dy = -1; dy <= 1; dy++) {
          const wy = ((iy0 + dy) % sG + sG) % sG;
          for (let dx = -1; dx <= 1; dx++) {
            const wx = ((ix0 + dx) % sG + sG) % sG, k = wy * sG + wx;
            const rx = (ix0 + dx) + sx[k] - gx, ry = (iy0 + dy) + sy[k] - gy;
            const d2 = rx * rx + ry * ry;
            if (d2 < md2) md2 = d2;
          }
        }
        spotField[i] = Math.sqrt(md2);
      }
    }
  })();

  const twoPi = Math.PI * 2;
  function evalCoatPixel(coat, u, v, fl, fm, mt, sp) {
    const { style, base, mark, dorsal, banding } = coat;
    const arc = v * 4.0 + 0.16 * Math.sin(u * twoPi) + 0.08 * Math.sin(u * twoPi * 2 + 1.1)
              + (fl - 0.5) * 0.55 + (fm - 0.5) * 0.35;
    const raw = Math.cos(arc * twoPi);
    const tabbyMask = sstep(-0.22, 0.85, raw) * (0.68 + 0.32 * sstep(0.22, 0.72, fl));
    const tabbyHalo = sstep(-0.62, 0.55, raw);

    let col = base, alpha = 1;
    if (style === "tabby") {
      const bg = mix3(base, dorsal, tabbyHalo * 0.42);
      col = mix3(bg, mark, tabbyMask * (banding[0] > 0.06 ? 0.72 : 0.66));
      alpha = 1 - tabbyMask * 0.85;
    } else if (style === "solid") {
      col = base.map(c => c * (0.94 + 0.12 * fm));
    } else if (style === "patch") {
      col = mix3(base, mark, sstep(0.45, 0.53, fl));
    } else if (style === "torbie") {
      const tab = mix3(mix3(base, dorsal, tabbyHalo * 0.35), mark.map(c => c * 0.42), tabbyMask * 0.62);
      col = mix3(tab, mix3(mark.map(c => c * 0.86), mark.map(c => Math.min(1, c * 1.1)), fm), sstep(0.45, 0.53, fl));
    } else if (style === "tortie") {
      col = mix3(base, mark, sstep(0.38, 0.62, fm * 0.72 + mt * 0.28));
    } else if (style === "classic") {
      col = mix3(base, mark, sstep(-0.08, 0.76, Math.cos(fm * 11 + Math.sin(u * twoPi) * 1.4 + Math.cos(v * twoPi) * 1.4)) * 0.72);
    } else if (style === "spot") {
      col = mix3(base, mark, sstep(0.28, 0.14, sp) * 0.80);
    } else if (style === "rosette") {
      const ring = sstep(0.36, 0.25, sp) * sstep(0.11, 0.18, sp);
      col = mix3(mix3(base, mix3(base, mark, 0.36), sstep(0.19, 0.09, sp)), mark, ring * 0.86);
    } else if (style === "marble") {
      col = mix3(base, mark, sstep(0.26, 0.82, Math.abs(Math.sin(fm * 6 + Math.sin(u * twoPi) * 1.2 + Math.cos(v * twoPi) * 1.2))) * 0.78);
    } else if (style === "ticked") {
      col = mix3(base, mark, 0.08 + 0.16 * fl);
    }
    return [col, alpha];
  }

  function pickTimerColor(coat) {
    const xStart = coat.white ? 160 : 0;
    const xEnd = coat.white ? 352 : coatSize;
    const lightMul = 0.67;
    let sumY = 0, count = 0;
    for (let y = 160; y < 352; y += 16) {
      for (let x = xStart; x < xEnd; x += 16) {
        const o = (y * coatSize + x) * 4;
        let r = coatData[o] / 255;
        let g = coatData[o + 1] / 255;
        let b = coatData[o + 2] / 255;
        const a = coatData[o + 3] / 255;
        if (coat.style === "shaded") {
          const t = sstep(0.60, 0.94, 0.75);
          r = coat.mark[0] + (r - coat.mark[0]) * t;
          g = coat.mark[1] + (g - coat.mark[1]) * t;
          b = coat.mark[2] + (b - coat.mark[2]) * t;
        } else if (coat.style === "ticked") {
          r += (coat.mark[0] - r) * 0.25;
          g += (coat.mark[1] - g) * 0.25;
          b += (coat.mark[2] - b) * 0.25;
        } else if (coat.style === "tabby") {
          const m = 0.06 * a;
          r += (coat.mark[0] - r) * m;
          g += (coat.mark[1] - g) * m;
          b += (coat.mark[2] - b) * m;
        }
        const mr = aces(r * lightMul);
        const mg = aces(g * lightMul);
        const mb = aces(b * lightMul);
        sumY += 0.2126 * mr + 0.7152 * mg + 0.0722 * mb;
        count++;
      }
    }
    const avgY = sumY / Math.max(1, count);
    const blackContrast = (avgY + 0.05) / 0.05;
    const whiteContrast = 1.05 / (avgY + 0.05);
    timeEl.style.color = blackContrast >= whiteContrast ? "#000" : "#fff";
  }

  function bakeCoat(coat) {
    for (let py = 0; py < coatSize; py++) {
      const v = py / coatSize;
      for (let px = 0; px < coatSize; px++) {
        const u = px / coatSize, i = py * coatSize + px;
        const [col, alpha] = evalCoatPixel(coat, u, v, fbmLow[i], fbmMid[i], mottleField[i], spotField[i]);
        const o = i * 4;
        coatData[o]     = Math.round(clamp01(col[0]) * 255);
        coatData[o + 1] = Math.round(clamp01(col[1]) * 255);
        coatData[o + 2] = Math.round(clamp01(col[2]) * 255);
        coatData[o + 3] = Math.round(clamp01(alpha) * 255);
      }
    }
    coatTex.needsUpdate = true;

    uniforms.uHasWhite.value = coat.white ? 1 : 0;
    if (coat.style === "shaded") {
      uniforms.uShaftMode.value = 1; uniforms.uAltCol.value.set(...coat.mark);
      uniforms.uBandLow.value = 0.60; uniforms.uBandInv.value = 1 / 0.34;
    } else if (coat.style === "ticked") {
      uniforms.uShaftMode.value = 2; uniforms.uAltCol.value.set(...coat.mark);
    } else if (coat.style === "tabby") {
      const bw = Math.max(0.08, coat.banding[0] * 2.2);
      uniforms.uShaftMode.value = 3; uniforms.uAltCol.value.set(...coat.mark);
      uniforms.uBandLow.value = Math.max(0.18, coat.banding[1] - bw); uniforms.uBandInv.value = 1 / (bw * 2);
    } else {
      uniforms.uShaftMode.value = 0;
    }

    pickTimerColor(coat);
  }

  const renderer = new THREE.WebGLRenderer({ canvas, context: gl, ...glOpts });
  const bufSize = new THREE.Vector2();

  const scene = new THREE.Scene();
  const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);

  const furTex = createFurTex();
  const clumpTex = createClumpTex();
  let gw = 1, gh = 1, cssW = 1, cssH = 1;
  let groomData = new Uint8Array(4), groomDirty = false;
  let groomTex = new THREE.DataTexture(groomData, 1, 1, THREE.RGBAFormat);

  const uniforms = {
    uFurTex: { value: furTex }, uClumpTex: { value: clumpTex },
    uCoatTex: { value: coatTex }, uGroomTex: { value: groomTex },
    uRes: { value: new THREE.Vector2(1, 1) },
    uPxScale: { value: new THREE.Vector2(1, 1) },
    uGroomInvSize: { value: new THREE.Vector2(1, 1) },
    uFurUvPerPx: { value: 1 / (furGrid * furConfig.hairPx) },
    uCoatScale: { value: furConfig.coatScale },
    uCoatUvPerPx: { value: 1 / (furConfig.coatTilePx * furConfig.coatScale) },
    uDensity: { value: furConfig.density },
    uClumpAo: { value: furConfig.ao },
    uFlow: { value: furConfig.flow },
    uFlowPxScale: { value: furConfig.flowPxScale * (furConfig.length / 0.19) },
    uTime: { value: 0 },
    uWindStrength: { value: furConfig.windStrength },
    uWindSpeed: { value: furConfig.windSpeed },
    uHasWhite: { value: 0 },
    uShaftMode: { value: 0 },
    uAltCol: { value: new THREE.Vector3(1, 1, 1) },
    uBandLow: { value: 0.5 }, uBandInv: { value: 3 }
  };

  const mat = new THREE.ShaderMaterial({
    uniforms,
    depthTest: false,
    depthWrite: false,
    vertexShader: `void main() { gl_Position = vec4(position.xy, 0.0, 1.0); }`,
    fragmentShader: `
      #ifdef GL_FRAGMENT_PRECISION_HIGH
        precision highp float;
      #else
        precision mediump float;
      #endif
      #define linSteps ${linSteps}
      #define binSteps ${binSteps}

      uniform sampler2D uFurTex, uClumpTex, uCoatTex, uGroomTex;
      uniform vec2 uRes, uPxScale, uGroomInvSize;
      uniform float uFurUvPerPx, uCoatScale, uCoatUvPerPx, uDensity, uClumpAo;
      uniform float uFlow, uFlowPxScale, uTime, uWindStrength, uWindSpeed;
      uniform float uHasWhite, uShaftMode, uBandLow, uBandInv;
      uniform vec3 uAltCol;

      void main() {
        vec2 px = gl_FragCoord.xy * uPxScale;

        vec4 cl1 = texture2D(uClumpTex, px * (1.0 / 239.0));
        vec2 rPx = vec2(0.7986 * px.x - 0.6018 * px.y, 0.6018 * px.x + 0.7986 * px.y);
        vec4 cl2 = texture2D(uClumpTex, rPx * (1.0 / 389.0) + vec2(0.41, 0.73));
        vec4 clS = (cl1 + cl2) * 0.5;
        float localDensity = uDensity * (0.84 + 0.28 * clS.r);

        vec4 gTex = texture2D(uGroomTex, px * uGroomInvSize);
        vec2 brushDir = (gTex.rg - 0.5) * 2.0 * gTex.a;
        float wWave = sin(uTime * uWindSpeed - (px.x * 0.0065 + px.y * 0.0040));
        float wGust = 0.55 + 0.45 * sin(uTime * (uWindSpeed * 0.43) + px.x * 0.0025);
        vec2 wind = vec2(0.88, -0.47) * (wWave * wGust * uWindStrength);

        vec2 groom = vec2(0.58, 0.30) * uFlow + brushDir * 0.58 + wind;
        vec2 groomUv = groom * (uFlowPxScale * uFurUvPerPx);
        vec2 baseUv = px * uFurUvPerPx + (clS.gb - 0.5) * 0.14;

        float hStart = min(0.98, uDensity * 1.08);
        float hStep = (hStart - 0.04) / float(${Math.max(1, linSteps - 1)});
        float hHi = hStart + hStep, hLo = 0.0, tHi = 0.0, tLo = 0.0, prevH = hHi, prevT = 0.0;
        vec4 bestS = vec4(0.0, 0.5, 0.5, 0.5);
        bool found = false;

        for (int i = 0; i < linSteps; i++) {
          if (!found) {
            float h = hStart - float(i) * hStep;
            vec4 s = texture2D(uFurTex, baseUv - groomUv * (h * h));
            float ht = s.r * localDensity;
            if (ht >= h) { found = true; hHi = prevH; tHi = prevT; hLo = h; tLo = ht; bestS = s; }
            prevH = h; prevT = ht;
          }
        }
        for (int i = 0; i < binSteps; i++) {
          if (found) {
            float mid = 0.5 * (hHi + hLo);
            vec4 sm = texture2D(uFurTex, baseUv - groomUv * (mid * mid));
            float hm = sm.r * localDensity;
            if (hm >= mid) { hLo = mid; tLo = hm; bestS = sm; } else { hHi = mid; tHi = hm; }
          }
        }
        float hitH = 0.0;
        if (found) {
          float d0 = max(0.0, hHi - tHi), d1 = max(0.0, tLo - hLo);
          hitH = clamp(hHi + (hLo - hHi) * (d0 / max(d0 + d1, 0.0001)), 0.0, 1.0);
        }

        vec2 coatPx = px - groom * (uFlowPxScale * hitH * hitH * 0.60) + (bestS.g - 0.5) * 9.0;
        vec2 coatUv = (coatPx - uRes * 0.5) * uCoatUvPerPx + 0.5 + (clS.gb - 0.5) * 0.12;
        vec4 coat = texture2D(uCoatTex, coatUv);
        vec3 col = coat.rgb;

        if (uShaftMode > 0.5) {
          float t = clamp((hitH - uBandLow) * uBandInv, 0.0, 1.0);
          if (uShaftMode < 1.5) col = mix(uAltCol, col, t * t * (3.0 - 2.0 * t));
          else if (uShaftMode < 2.5) col = mix(col, uAltCol, abs(fract(hitH * 2.4) * 2.0 - 1.0) * 0.50);
          else col = mix(col, uAltCol, t * coat.a * 0.12);
        }

        if (uHasWhite > 0.5) {
          float saddleHalf = min(240.0 * uCoatScale, uRes.x * 0.34);
          float centerX = uRes.x * 0.5 + sin(coatPx.y * (0.0038 / uCoatScale)) * (58.0 * uCoatScale);
          float edge = abs(coatPx.x - centerX) - saddleHalf + (clS.r - 0.5) * 120.0 + (bestS.g - 0.5) * 22.0;
          col = mix(col, vec3(0.882, 0.840, 0.768), smoothstep(-28.0, 28.0, edge));
        }

        col *= 0.82 + 0.34 * mix(0.5, bestS.g, smoothstep(0.0, 0.16, hitH));
        float ao = mix(0.18, 1.0, hitH * (1.30 - 0.30 * hitH)) * mix(1.0, clS.a, uClumpAo);

        const vec3 lightA = vec3(-0.46108, 0.66156, 0.59139);
        const vec3 lightB = vec3(0.62313, -0.58293, 0.52263);

        vec2 coneN = (bestS.ba - 0.5) * 2.0;
        vec3 hairN = normalize(vec3(coneN * 0.48, 1.0));
        float ndl = dot(hairN, lightA) * 0.5 + 0.5;
        float fill = clamp(dot(hairN, lightB) * 0.5 + 0.5, 0.0, 1.0);

        vec3 lit = col * (vec3(0.14, 0.15, 0.17) * fill + vec3(1.42, 1.38, 1.32) * (ndl * ndl)) * ao;
        vec3 mapped = (lit * (2.51 * lit + 0.03)) / (lit * (2.43 * lit + 0.59) + 0.14);
        gl_FragColor = vec4(sqrt(clamp(mapped, 0.0, 1.0)), 1.0);
      }
    `
  });

  const quadGeo = new THREE.PlaneGeometry(2, 2);
  const quad = new THREE.Mesh(quadGeo, mat);
  quad.frustumCulled = false;
  quad.matrixAutoUpdate = false;
  scene.add(quad);

  function resize() {
    const nw = Math.max(1, timeWrap.clientWidth | 0);
    const nh = Math.max(1, timeWrap.clientHeight | 0);
    const dpr = Math.max(1, window.devicePixelRatio || 1);
    const ngw = Math.max(8, Math.ceil(nw / brushConfig.cellPx));
    const ngh = Math.max(8, Math.ceil(nh / brushConfig.cellPx));
    if (ngw !== gw || ngh !== gh) {
      const next = new Uint8Array(ngw * ngh * 4);
      for (let i = 0; i < next.length; i += 4) { next[i] = 128; next[i + 1] = 128; }
      if (groomData.length === gw * gh * 4 && gw > 1) {
        const cw = Math.min(gw, ngw) * 4, ch = Math.min(gh, ngh);
        for (let r = 0; r < ch; r++) {
          const src = (gh - 1 - r) * gw * 4;
          next.set(groomData.subarray(src, src + cw), (ngh - 1 - r) * ngw * 4);
        }
      }
      groomData = next; gw = ngw; gh = ngh;
      groomTex.dispose();
      groomTex = new THREE.DataTexture(groomData, gw, gh, THREE.RGBAFormat);
      groomTex.wrapS = groomTex.wrapT = THREE.ClampToEdgeWrapping;
      groomTex.minFilter = groomTex.magFilter = THREE.LinearFilter;
      groomTex.generateMipmaps = false;
      groomTex.needsUpdate = true;
      uniforms.uGroomTex.value = groomTex;
      groomDirty = false;
    }
    cssW = nw; cssH = nh;
    renderer.setPixelRatio(dpr);
    renderer.setSize(cssW, cssH, false);
    renderer.getDrawingBufferSize(bufSize);
    uniforms.uRes.value.set(cssW, cssH);
    uniforms.uPxScale.value.set(cssW / Math.max(1, bufSize.x), cssH / Math.max(1, bufSize.y));
    uniforms.uGroomInvSize.value.set(1 / (gw * brushConfig.cellPx), 1 / (gh * brushConfig.cellPx));
  }

  const radCells = brushConfig.radiusPx / brushConfig.cellPx;
  const radSq = radCells * radCells;
  const invSig = -1 / (radSq * 0.36);

  function splat(localX, localY, dx, dy) {
    const cx = localX / brushConfig.cellPx, cy = (cssH - localY) / brushConfig.cellPx;
    const x0 = Math.max(0, Math.floor(cx - radCells)), x1 = Math.min(gw - 1, Math.ceil(cx + radCells));
    const y0 = Math.max(0, Math.floor(cy - radCells)), y1 = Math.min(gh - 1, Math.ceil(cy + radCells));
    for (let py = y0; py <= y1; py++) {
      const ddy = py - cy, row = py * gw;
      for (let px = x0; px <= x1; px++) {
        const ddx = px - cx, d2 = ddx * ddx + ddy * ddy;
        if (d2 > radSq) continue;
        const w = Math.exp(d2 * invSig) * brushConfig.strength, o = (row + px) * 4;
        const cs = groomData[o + 3] / 255;
        const ox = cs > 0.01 ? (groomData[o] - 128) / 127 : dx;
        const oy = cs > 0.01 ? (groomData[o + 1] - 128) / 127 : dy;
        const nx = ox * (1 - w) + dx * w, ny = oy * (1 - w) + dy * w;
        const invL = 127 / (Math.hypot(nx, ny) || 1);
        groomData[o]     = (nx * invL + 128.5) | 0;
        groomData[o + 1] = (ny * invL + 128.5) | 0;
        groomData[o + 3] = (Math.min(1, cs + w * 0.85) * 255 + 0.5) | 0;
      }
    }
    groomDirty = true;
  }

  function resetGroom() {
    for (let i = 0; i < groomData.length; i += 4) {
      groomData[i] = 128;
      groomData[i + 1] = 128;
      groomData[i + 2] = 0;
      groomData[i + 3] = 0;
    }
    groomDirty = true;
  }

  let isDown = false, prevX = 0, prevY = 0, ptrId = -1;
  const toLocal = e => {
    const rect = canvas.getBoundingClientRect();
    return [e.clientX - rect.left, e.clientY - rect.top];
  };
  const onDown = e => {
    const [x, y] = toLocal(e);
    isDown = true; ptrId = e.pointerId; prevX = x; prevY = y;
    canvas.setPointerCapture?.(e.pointerId);
  };
  const onMove = e => {
    if (!isDown || e.pointerId !== ptrId) return;
    const [x, y] = toLocal(e);
    const dx = x - prevX, dy = -(y - prevY), d = Math.hypot(dx, dy);
    if (d > 1.5) {
      const ndx = dx / d, ndy = dy / d, steps = Math.max(1, Math.min(20, Math.ceil(d / 14)));
      for (let s = 1; s <= steps; s++) {
        const t = s / steps;
        splat(prevX + (x - prevX) * t, prevY + (y - prevY) * t, ndx, ndy);
      }
      prevX = x; prevY = y;
    }
  };
  const onUp = e => { if (e.pointerId === ptrId) { isDown = false; ptrId = -1; } };

  let activeCoat = coats[27];
  window.setCoat = index => {
    const i = Number(index);
    if (!Number.isInteger(i) || i < 0 || i >= coats.length) {
      console.warn(`Use 0..${coats.length - 1}`);
      return;
    }
    activeCoat = coats[i];
    resetGroom();
    bakeCoat(activeCoat);
    console.log(i, activeCoat.en);
  };

  bakeCoat(activeCoat);
  resize();
  document.fonts?.ready.then(resize);

  const t0 = performance.now();
  let rafId = 0, contextLost = false;

  function frame(now) {
    if (contextLost) return;
    rafId = requestAnimationFrame(frame);
    if (document.hidden) return;
    updateTimeText();
    if (groomDirty) { groomTex.needsUpdate = true; groomDirty = false; }
    uniforms.uTime.value = ((now - t0) * 0.001) % 6283.1853;
    renderer.render(scene, camera);
  }

  function onContextLost(e) {
    e.preventDefault();
    contextLost = true;
    cancelAnimationFrame(rafId);
    rafId = 0;
  }

  function onContextRestored() {
    contextLost = false;
    furTex.needsUpdate = true;
    clumpTex.needsUpdate = true;
    coatTex.needsUpdate = true;
    groomTex.needsUpdate = true;
    rafId = requestAnimationFrame(frame);
  }

  function onPageHide(e) {
    if (!e.persisted) cleanup();
  }

  function cleanup() {
    cancelAnimationFrame(rafId);
    window.removeEventListener("resize", resize);
    window.removeEventListener("pagehide", onPageHide);
    canvas.removeEventListener("pointerdown", onDown);
    canvas.removeEventListener("pointermove", onMove);
    canvas.removeEventListener("pointerup", onUp);
    canvas.removeEventListener("pointercancel", onUp);
    canvas.removeEventListener("webglcontextlost", onContextLost);
    canvas.removeEventListener("webglcontextrestored", onContextRestored);
    furTex.dispose(); clumpTex.dispose(); coatTex.dispose(); groomTex.dispose();
    quadGeo.dispose(); mat.dispose(); renderer.dispose();
  }

  window.addEventListener("resize", resize);
  window.addEventListener("pagehide", onPageHide);
  canvas.addEventListener("pointerdown", onDown);
  canvas.addEventListener("pointermove", onMove);
  canvas.addEventListener("pointerup", onUp);
  canvas.addEventListener("pointercancel", onUp);
  canvas.addEventListener("webglcontextlost", onContextLost);
  canvas.addEventListener("webglcontextrestored", onContextRestored);
  rafId = requestAnimationFrame(frame);
}
</script>
