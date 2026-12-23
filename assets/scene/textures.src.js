/* Surface textures drawn in code: circuit boards, silicon dies, rack fronts, etched labels. */
import { CanvasTexture, SRGBColorSpace, NoColorSpace, RepeatWrapping } from "three";

let seed = 11;
export const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
const cv = (w, h, fill) => { const c = document.createElement("canvas"); c.width = w; c.height = h; const g = c.getContext("2d", { willReadFrequently: true }); if (fill) { g.fillStyle = fill; g.fillRect(0, 0, w, h); } return [c, g]; };
const tex = (c, srgb, aniso = 8) => { const t = new CanvasTexture(c); t.colorSpace = srgb ? SRGBColorSpace : NoColorSpace; t.anisotropy = aniso; return t; };

function normalFrom(g, w, h, k) {
  const s = g.getImageData(0, 0, w, h).data, [c, o] = cv(w, h), out = o.createImageData(w, h), d = out.data;
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    const i = (y * w + x) * 4, l = s[(y * w + Math.max(0, x - 1)) * 4], r = s[(y * w + Math.min(w - 1, x + 1)) * 4];
    const u = s[(Math.max(0, y - 1) * w + x) * 4], b = s[(Math.min(h - 1, y + 1) * w + x) * 4];
    const nx = (l - r) / 255 * k, ny = (b - u) / 255 * k, n = 1 / Math.hypot(nx, ny, 1);
    d[i] = (nx * n * .5 + .5) * 255; d[i + 1] = (ny * n * .5 + .5) * 255; d[i + 2] = (n * .5 + .5) * 255; d[i + 3] = 255;
  }
  o.putImageData(out, 0, 0); return tex(c, false);
}

/* printed circuit board: solder mask, copper traces, vias, pads, silkscreen */
export function pcb(mask, trace, S = 1024) {
  const [c, g] = cv(S, S, mask), [hc, h] = cv(S, S, "#606060"), [mc, m] = cv(S, S, "rgb(0,92,20)");
  const line = (pts, w) => { for (const [k, st] of [[g, trace], [h, "#909090"]]) { k.strokeStyle = st; k.lineWidth = w; k.lineJoin = "round"; k.beginPath(); pts.forEach((p, i) => i ? k.lineTo(...p) : k.moveTo(...p)); k.stroke(); } };
  for (let b = 0; b < 46; b++) {
    let x = rnd() * S, y = rnd() * S; const n = 3 + Math.floor(rnd() * 9), gap = 7, w = 2.6, horiz = rnd() < .5, a = 60 + rnd() * 300, j = (rnd() < .5 ? -1 : 1) * (30 + rnd() * 90), e = 60 + rnd() * 260;
    for (let i = 0; i < n; i++) { const o = i * gap; line(horiz ? [[x, y + o], [x + a - o * Math.sign(j) * .41, y + o], [x + a + Math.abs(j) - o * Math.sign(j) * .41, y + o + j], [x + a + Math.abs(j) + e, y + o + j]] : [[x + o, y], [x + o, y + a - o * Math.sign(j) * .41], [x + o + j, y + a + Math.abs(j) - o * Math.sign(j) * .41], [x + o + j, y + a + Math.abs(j) + e]], w); }
  }
  const gold = "#d8a94e";
  const pad = (f) => { for (const [k, st] of [[g, gold], [h, "#b8b8b8"], [m, "rgb(0,60,255)"]]) { k.fillStyle = st; f(k); } };
  for (let i = 0; i < 420; i++) { const x = rnd() * S, y = rnd() * S; pad(k => { k.beginPath(); k.arc(x, y, 3.6, 0, 7); k.fill(); }); g.fillStyle = "#08080a"; g.beginPath(); g.arc(x, y, 1.6, 0, 7); g.fill(); h.fillStyle = "#000"; h.beginPath(); h.arc(x, y, 1.6, 0, 7); h.fill(); }
  for (let i = 0; i < 26; i++) { const x = rnd() * S, y = rnd() * S, n = 4 + Math.floor(rnd() * 10); for (let k2 = 0; k2 < n; k2++) pad(k => k.fillRect(x + k2 * 11, y, 7, 16)); g.strokeStyle = "rgba(240,240,235,.75)"; g.lineWidth = 1.6; g.strokeRect(x - 7, y - 7, n * 11 + 10, 30); g.fillStyle = "rgba(240,240,235,.8)"; g.font = "600 13px monospace"; g.fillText("UCRLQ"[i % 5] + (100 + Math.floor(rnd() * 800)), x - 6, y - 12); }
  return { map: tex(c, true), normalMap: normalFrom(h, S, S, 1.6), roughnessMap: tex(mc), metalnessMap: tex(mc) };
}

/* silicon die: blocks of cores, caches and buses */
export function die(S = 512) {
  const [c, g] = cv(S, S, "#6d7488");
  const block = (x, y, w, h, cols, rows, tone) => { for (let i = 0; i < cols; i++) for (let j = 0; j < rows; j++) { const v = tone + (rnd() - .5) * 26; g.fillStyle = `rgb(${v},${v + 6},${v + 22})`; g.fillRect(x + i * w / cols + 1, y + j * h / rows + 1, w / cols - 2, h / rows - 2); } };
  block(14, 14, S - 28, S - 28, 4, 6, 118);
  for (let i = 0; i < 4; i++) for (let j = 0; j < 6; j++) { const x = 14 + i * (S - 28) / 4, y = 14 + j * (S - 28) / 6, w = (S - 28) / 4, h = (S - 28) / 6; block(x + 4, y + 4, w * .62, h - 8, 6, 5, 140); block(x + w * .66, y + 4, w * .3, h * .5, 9, 7, 96); block(x + w * .66, y + h * .55, w * .3, h * .4, 3, 2, 164); }
  g.fillStyle = "#454b5e"; g.fillRect(S / 2 - 7, 8, 14, S - 16); g.fillRect(8, S / 2 - 7, S - 16, 14);
  return tex(c, true);
}

/* laser-etched label for a chip lid: transparent plate, matt letters */
export function etched(lines, { ink = "rgba(28,30,36,.86)", W = 512, H = 512, mark = true } = {}) {
  const [c, g] = cv(W, H); g.clearRect(0, 0, W, H); g.fillStyle = ink; g.textAlign = "left"; g.textBaseline = "alphabetic";
  const [name, sub, code] = lines, words = name.split("|"); let y = H * .36;
  const fit = Math.min(92, ...words.map(w => { g.font = "800 92px Archivo, Arial"; return 92 * (W - 72) / g.measureText(w).width; }));
  words.forEach(w => { g.font = `800 ${fit}px Archivo, Arial`; g.fillText(w, 36, y); y += fit * .96; });
  g.font = "500 27px 'JetBrains Mono', monospace"; g.fillText(sub, 38, y + 10); g.fillText(code, 38, y + 46);
  if (mark) { g.beginPath(); g.arc(54, H - 48, 13, 0, 7); g.fill(); for (let i = 0; i < 12; i++) for (let j = 0; j < 12; j++) if (rnd() > .48 || !i || j === 11) g.fillRect(W - 108 + i * 6, H - 108 + j * 6, 6, 6); }
  return tex(c, true);
}

/* full rack front for the aisles: colour, relief, status lights */
export function rackFront(W = 512, H = 1536) {
  const [c, g] = cv(W, H, "#0c0d11"), [hc, h] = cv(W, H, "#303030"), [ec, e] = cv(W, H, "#000");
  let y = 26; const both = (x, y0, w, h0, col, lift) => { g.fillStyle = col; g.fillRect(x, y0, w, h0); h.fillStyle = lift; h.fillRect(x, y0, w, h0); };
  const led = (x, y0, col, r = 3) => { e.fillStyle = col; e.fillRect(x - r, y0 - r / 1.6, r * 2, r * 1.3); };
  both(0, 0, 20, H, "#17181d", "#8a8a8a"); both(W - 20, 0, 20, H, "#17181d", "#8a8a8a");
  for (let i = 0; i < 60; i++) { both(6, 12 + i * 25.4, 7, 9, "#050507", "#101010"); both(W - 13, 12 + i * 25.4, 7, 9, "#050507", "#101010"); }
  while (y < H - 60) {
    const kind = rnd(), u = kind < .2 ? 34 : kind < .62 ? 72 : 146, x0 = 24, w = W - 48;
    if (y + u > H - 20) break;
    both(x0, y, w, u - 5, "#1c1e25", "#9a9a9a"); both(x0 + 4, y + 4, w - 8, u - 13, "#13151a", "#7c7c7c");
    if (u === 34) for (let i = 0; i < 24; i++) { both(x0 + 40 + i * 16, y + 9, 12, 11, "#030304", "#202020"); if (rnd() < .75) led(x0 + 46 + i * 16, y + 24, rnd() < .85 ? "#3dffa0" : "#ffb347", 2.4); }
    else if (u === 72) for (let i = 0; i < 12; i++) { const x = x0 + 12 + i * 35.6; both(x, y + 9, 32, 50, "#23262e", "#b8b8b8"); for (let a = 0; a < 5; a++) for (let b = 0; b < 6; b++) both(x + 4 + a * 5, y + 14 + b * 6, 3.4, 3.8, "#040405", "#303030"); led(x + 7, y + 54, "#49b8ff", 2.6); if (rnd() < .5) led(x + 16, y + 54, "#3dffa0", 2.6); }
    else { for (let a = 0; a < 48; a++) for (let b = 0; b < 13; b++) { const x = x0 + 34 + a * 8.3 + (b % 2) * 4, yy = y + 14 + b * 9; if (x < W - 62) { g.fillStyle = "#030304"; h.fillStyle = "#181818"; for (const k of [g, h]) { k.beginPath(); k.arc(x, yy, 3, 0, 7); k.fill(); } } } both(x0 + 10, y + 26, 12, 90, "#3a3e49", "#e0e0e0"); both(W - 46, y + 26, 12, 90, "#3a3e49", "#e0e0e0"); led(x0 + 16, y + 132, "#3dffa0"); led(x0 + 28, y + 132, "#49b8ff"); e.fillStyle = "rgba(255,255,255,.95)"; e.fillRect(x0 + 90, y + 131, w - 200, 2.5); }
    y += u;
  }
  return { map: tex(c, true, 16), normalMap: normalFrom(h, W, H, 2.4), emissiveMap: tex(ec, true, 16) };
}

/* hexagon mesh used on server faces */
export function mesh(S = 256) {
  const [c, g] = cv(S, S, "#fff"); g.fillStyle = "#000"; const r = 11, dx = 32, dy = 28;
  for (let y = -1; y < 11; y++) for (let x = -1; x < 10; x++) { g.beginPath(); for (let k = 0; k < 6; k++) { const a = k / 6 * Math.PI * 2 + Math.PI / 6; g.lineTo(x * dx + (y & 1 ? 16 : 0) + Math.cos(a) * r * 1.2, y * S / 9 + Math.sin(a) * r * 1.2); } g.fill(); }
  const t = tex(c); t.wrapS = t.wrapT = RepeatWrapping; return t;
}

/* fine scratches for brushed and machined metal */
export function brushed(S = 512) {
  const [c, g] = cv(S, S, "rgb(150,150,150)");
  for (let i = 0; i < 2600; i++) { const v = 95 + rnd() * 120; g.strokeStyle = `rgba(${v},${v},${v},.35)`; g.lineWidth = .6 + rnd(); const y = rnd() * S, x = rnd() * S; g.beginPath(); g.moveTo(x, y); g.lineTo(x + 80 + rnd() * 340, y + (rnd() - .5) * 2); g.stroke(); }
  const t = tex(c); t.wrapS = t.wrapT = RepeatWrapping; return t;
}
