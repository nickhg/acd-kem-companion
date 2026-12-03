// The bit budget of the secret p: eta = rho (noise of one sample) + growth (from summing k samples with coefficients up to B)
// + mu (message) + 2 (margin), exactly as the paper chooses g = eta - rho = mu + 2 + ceil(log2(2B sqrt(2k ln(2/eps)) + 4)).
import { svg, html, button, slider, numbers } from "./common.js";

export default async function (el) {
  const data = await numbers(), rows = data.params.filter((r) => r[1].startsWith("0"));
  const lam = { L1: 128, L3: 192, L5: 256 };
  let S = { level: "L1", k: 5062, L: 5, mu: 5 };
  const ctl = html("div", { class: "wctl" }, el);
  rows.forEach((r) => button(ctl, r[0] + " parameters", () => {
    S = { level: r[0], L: +r[3], mu: +r[4], k: +r[8].replace(/,/g, "") }; sk.value = Math.log2(S.k); sL.value = S.L; sm.value = S.mu; [sk, sL, sm].forEach((x) => x.dispatchEvent(new Event("change"))); draw();
  }));
  const ctl2 = html("div", { class: "wctl" }, el);
  const sk = slider(ctl2, "log₂ k", 6, 15, 0.1, Math.log2(S.k), (v) => { S.k = Math.round(2 ** v); draw(); });
  const sL = slider(ctl2, "L (coefficients up to 2^L)", 0, 10, 1, S.L, (v) => { S.L = v; draw(); });
  const sm = slider(ctl2, "μ (message bits per chunk)", 1, 12, 1, S.mu, (v) => { S.mu = v; draw(); });
  const fig = svg("svg", { viewBox: "0 0 720 120", class: "wfig" }, el);
  const out = html("p", { class: "wout" }, el);

  function draw() {
    const l = lam[S.level], rho = l, B = 2 ** S.L, nct = Math.ceil(l / S.mu), eps = 2 ** -l / (2 * nct);
    const growth = Math.log2(2 * B * Math.sqrt(2 * S.k * Math.log(2 / eps)) + 4), g = S.mu + 2 + Math.ceil(growth), eta = rho + g;
    const segs = [["noise of one sample ρ", rho, "seg-noise"], ["growth from the sum", Math.ceil(growth), "seg-growth"], ["message μ", S.mu, "seg-msg"], ["margin", 2, "seg-margin"]];
    fig.innerHTML = "";
    let x = 20; const W = 680 / eta;
    segs.forEach(([name, b, cls]) => {
      svg("rect", { x, y: 30, width: b * W, height: 40, class: cls }, fig);
      x += b * W;
    });
    segs.forEach(([name, b, cls], j) => {                    // legend below the bar
      const lx = 20 + j * 172;
      svg("rect", { x: lx, y: 84, width: 12, height: 12, class: cls }, fig);
      svg("text", { x: lx + 17, y: 94, class: "tlabel start" }, fig).textContent = `${name}: ${b}`;
    });
    svg("text", { x: 20, y: 20, class: "tlabel start" }, fig).textContent = "least significant";
    svg("text", { x: 700, y: 20, class: "tlabel end" }, fig).textContent = "most significant bit of p";
    out.textContent = `At ${S.level} (λ = ${l}): p needs η = ${eta} bits, a gap g = η − ρ = ${g} above the ${rho}-bit noise. `
      + `Summing ${S.k.toLocaleString()} samples with coefficients up to ${B} adds about ${growth.toFixed(1)} bits of noise (Hoeffding, failure probability 2^−${l}). `
      + `Every extra bit of g makes the attacks cheaper per bit of sample, so the samples grow roughly like g².`;
  }
  draw();
}
