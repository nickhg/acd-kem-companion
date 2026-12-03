// Approximate multiples of p on a number line. Exact multiples give p away by a gcd; a little noise hides it from the gcd,
// although each sample still sits close to a multiple of p.
import { svg, html, button, slider, randBits, randInt, gcd, mod } from "./common.js";

export default function (el) {
  let pbits = 10, rbits = 3, xs = [], p = 0n;
  const ctl = html("div", { class: "wctl" }, el);
  slider(ctl, "bits of p", 6, 14, 1, pbits, (v) => { pbits = v; if (rbits > pbits - 2) rbits = pbits - 2; draw(true); });
  slider(ctl, "noise bits ρ", 0, 8, 1, rbits, (v) => { rbits = Math.min(v, pbits - 2); draw(false); });
  button(ctl, "New samples", () => draw(true));
  const fig = svg("svg", { viewBox: "0 0 720 150", class: "wfig" }, el);
  const out = html("div", { class: "wout" }, el);

  let qs = [], rs = [];
  function draw(newp) {
    if (newp || !p) {
      p = randBits(pbits) | (1n << BigInt(pbits - 1)) | 1n;
      const pool = [2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12];               // six distinct quotients, so no two samples share a multiple
      for (let i = pool.length - 1; i > 0; i--) { const j = randInt(0, i + 1); [pool[i], pool[j]] = [pool[j], pool[i]]; }
      qs = pool.slice(0, 6).map(BigInt);
    }
    rs = qs.map(() => (rbits ? BigInt(randInt(-(1 << rbits), 1 << rbits)) : 0n));
    xs = qs.map((q, i) => p * q + rs[i]);
    fig.innerHTML = "";
    const max = Number(p) * 13.5, X = (v) => 20 + (680 * Number(v)) / max;
    svg("line", { x1: 20, y1: 80, x2: 700, y2: 80, class: "axis" }, fig);
    for (let j = 0; j <= 13; j++) {
      svg("line", { x1: X(p * BigInt(j)), y1: 68, x2: X(p * BigInt(j)), y2: 92, class: "tick" }, fig);
      if (j % 2 === 0) svg("text", { x: X(p * BigInt(j)), y: 112, class: "tlabel" }, fig).textContent = j === 0 ? "0" : j + "p";
    }
    xs.forEach((x, i) => {
      svg("circle", { cx: X(x), cy: 80, r: 5, class: "pt" }, fig);
      svg("text", { x: X(x), y: 55, class: "tlabel" }, fig).textContent = "x" + (i + 1);
    });
    const g12 = gcd(xs[0], xs[1]), gall = xs.reduce((a, b) => gcd(a, b));
    out.innerHTML = "";
    html("p", {}, out, `Secret p = ${p}. Samples: ${xs.join(", ")}.`);
    html("p", {}, out, `Noise rᵢ = xᵢ − p·qᵢ: ${rs.join(", ")}.`);
    html("p", {}, out, rbits === 0
      ? `With no noise, gcd(x₁, …, x₆) = ${gall}: the gcd hands over p at once.`
      : `gcd(x₁, x₂) = ${g12} and gcd of all six = ${gall}: the gcd no longer finds p, although every sample is within ${1 << rbits} of a multiple of it.`);
  }
  draw(true);
}
