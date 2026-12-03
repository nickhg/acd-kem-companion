// Many encryptions under one toy key, seen two ways: as fractions c/x0 (what anyone sees) and as ((c − mu) mod p)/p
// (what the holder of p sees). The first is flat; the second piles up at the t = 8 message positions.
import { svg, html, button, toyKeygen, toyEncrypt, mod, randInt } from "./common.js";

export default function (el, cfg) {
  const N = cfg.n || 600;
  const ctl = html("div", { class: "wctl" }, el);
  button(ctl, "New key and new ciphertexts", run);
  const row = html("div", { class: "wrow" }, el);
  const a = svg("svg", { viewBox: "0 0 340 190", class: "wfig half" }, row);
  const b = svg("svg", { viewBox: "0 0 340 190", class: "wfig half" }, row);
  const note = html("p", { class: "wout" }, el);

  function hist(fig, vals, bins, title) {
    fig.innerHTML = "";
    const h = new Array(bins).fill(0);
    vals.forEach((v) => h[Math.min(bins - 1, Math.floor(v * bins))]++);
    const top = Math.max(...h), W = 300 / bins;
    h.forEach((c, i) => svg("rect", { x: 20 + i * W, y: 160 - (130 * c) / top, width: Math.max(1, W - 1), height: (130 * c) / top, class: "bar" }, fig));
    svg("line", { x1: 20, y1: 160, x2: 320, y2: 160, class: "axis" }, fig);
    svg("text", { x: 20, y: 178, class: "tlabel start" }, fig).textContent = "0";
    svg("text", { x: 320, y: 178, class: "tlabel end" }, fig).textContent = "1";
    svg("text", { x: 170, y: 18, class: "tlabel" }, fig).textContent = title;
  }
  function run() {
    const K = toyKeygen(), x0 = Number(K.xs[K.i0]), P = Number(K.p);
    const pub = [], priv = [];
    for (let j = 0; j < N; j++) {
      const { c } = toyEncrypt(K, randInt(0, 8));
      pub.push(Number(c) / x0);
      priv.push(Number(mod(c - K.mu, K.p)) / P);
    }
    hist(a, pub, 24, "c / x₀ (anyone)");
    hist(b, priv, 100, "((c − μ) mod p) / p (holder of p)");
    note.textContent = `${N} ciphertexts of random 3-bit messages under one toy key. Without p the values are spread evenly; reduced modulo p they fall on `
      + `the eight message positions k/8, each blurred only by noise far smaller than one bin.`;
  }
  run();
}
