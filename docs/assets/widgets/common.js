// Shared helpers for the widgets: DOM/SVG creation, BigInt arithmetic and randomness, and a toy instance of the scheme.

export const SVGNS = "http://www.w3.org/2000/svg";
export function svg(tag, attrs = {}, parent = null) {
  const e = document.createElementNS(SVGNS, tag);
  for (const k in attrs) e.setAttribute(k, attrs[k]);
  if (parent) parent.appendChild(e);
  return e;
}
export function html(tag, attrs = {}, parent = null, text = null) {
  const e = document.createElement(tag);
  for (const k in attrs) {
    if (k === "class") e.className = attrs[k]; else e.setAttribute(k, attrs[k]);
  }
  if (text !== null) e.textContent = text;
  if (parent) parent.appendChild(e);
  return e;
}
export function button(parent, label, onclick, title = "") {
  const b = html("button", { type: "button", class: "wbtn", title }, parent, label);
  b.addEventListener("click", onclick);
  return b;
}
export function slider(parent, label, min, max, step, value, oninput) {
  const wrap = html("label", { class: "wslider" }, parent);
  html("span", {}, wrap, label + " ");
  const s = html("input", { type: "range", min, max, step, value }, wrap);
  const dec = String(step).includes(".") ? String(step).split(".")[1].length : 0, show = (v) => Number(v).toFixed(dec);
  const out = html("output", {}, wrap, show(value));
  s.addEventListener("input", () => { out.textContent = show(s.value); oninput(Number(s.value)); });
  s.addEventListener("change", () => { out.textContent = show(s.value); });
  return s;
}
export async function numbers() {
  const r = await fetch(new URL("../data/numbers.json", import.meta.url));
  return r.json();
}

// ---------- BigInt helpers
export function randBits(n) {                 // uniform in [0, 2^n)
  if (n <= 0) return 0n;
  const bytes = new Uint8Array(Math.ceil(n / 8));
  crypto.getRandomValues(bytes);
  let v = 0n;
  for (const b of bytes) v = (v << 8n) | BigInt(b);
  return v >> BigInt(bytes.length * 8 - n);
}
export function randInt(lo, hi) {             // uniform integer in [lo, hi) for small Number ranges
  const span = hi - lo, buf = new Uint32Array(1);
  crypto.getRandomValues(buf);
  return lo + (buf[0] % span);
}
export const mod = (a, m) => ((a % m) + m) % m;
export const bitLength = (x) => (x <= 0n ? 0 : x.toString(2).length);
export function divRound(a, b) {              // round(a / b) for b > 0
  return a >= 0n ? (2n * a + b) / (2n * b) : -((-2n * a + b) / (2n * b));
}
export function gcd(a, b) { a = a < 0n ? -a : a; b = b < 0n ? -b : b; while (b) [a, b] = [b, a % b]; return a; }
export function invMod(a, m) {                // small modulus
  a = mod(a, m);
  for (let x = 1n; x < m; x++) if ((a * x) % m === 1n) return x;
  throw new Error("no inverse");
}
export function shortHex(x, keep = 10) {
  const h = x.toString(16);
  return h.length <= 2 * keep + 3 ? h : h.slice(0, keep) + "…" + h.slice(-keep);
}

// ---------- toy scheme (same algorithm as the spec, toy sizes, NO security)
// eta-bit odd secret p; k+2 samples x_i = p q_i + r_i of gamma bits; x0 = the largest, coprime to primes <= 2^(L+1);
// x1 = the first other sample, with odd quotient. Encrypt m in Z_t: c = (sum e_i x_i + m floor(x1/t)) mod x0, e_i in [-B, B-1].
// Decrypt: w = round(t ((c - mu) mod p) / p) mod t, m = w b^-1 mod t with b = round(x1/p) mod t; mu removes the bias of e (mean -1/2).
export const TOY = { eta: 48, rho: 16, gamma: 480, k: 24, L: 2, mu: 3 };
export function toyKeygen(P = TOY) {
  const t = 1n << BigInt(P.mu), small = [2n, 3n, 5n, 7n, 11n, 13n, 17n, 19n, 23n, 29n, 31n].filter((q) => q <= 1n << BigInt(P.L + 1));
  for (let attempt = 1; ; attempt++) {
    const p = randBits(P.eta) | (1n << BigInt(P.eta - 1)) | 1n;
    const xs = [], rs = [];
    for (let i = 0; i < P.k + 2; i++) {
      const q = randBits(P.gamma - P.eta), r = randBits(P.rho + 1) - (1n << BigInt(P.rho));
      xs.push(p * q + r); rs.push(r);
    }
    let i0 = 0; xs.forEach((x, i) => { if (x > xs[i0]) i0 = i; });
    const i1 = i0 === 0 ? 1 : 0;
    if (small.some((q) => xs[i0] % q === 0n)) continue;
    const q1 = divRound(xs[i1], p);
    if (q1 % 2n === 0n) continue;
    const I = xs.map((_, i) => i).filter((i) => i !== i0 && i !== i1);
    const sx = I.reduce((s, i) => s + xs[i], 0n), sr = I.reduce((s, i) => s + rs[i], 0n);
    const num = rs[i0] * sx - xs[i0] * sr;                        // mu = num / (2 x0)
    const mu = num >= 0n ? (num + xs[i0]) / (2n * xs[i0]) : -((-num + xs[i0]) / (2n * xs[i0]));
    return { P, p, xs, rs, i0, i1, I, t, b: mod(q1, t), mu, attempts: attempt };
  }
}
export function toyEncrypt(K, m) {
  const B = 1 << K.P.L, e = K.I.map(() => randInt(-B, B));
  let S = BigInt(m) * (K.xs[K.i1] / K.t);
  K.I.forEach((i, j) => { S += BigInt(e[j]) * K.xs[i]; });
  return { e, c: mod(S, K.xs[K.i0]) };
}
export function toyDecrypt(K, c, p = K.p) {
  const v = mod(c - K.mu, p);
  const w = mod(divRound(K.t * v, p), K.t);
  return { v, w, m: Number(mod(w * invMod(K.b, K.t), K.t)) };
}
