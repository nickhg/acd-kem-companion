// A complete toy run of the scheme: key generation, encryption of a 3-bit message as a random knapsack of the public samples,
// and decryption by reducing modulo p. Toy sizes (p of 48 bits, samples of 480 bits, 24 knapsack samples): no security.
import { html, button, toyKeygen, toyEncrypt, toyDecrypt, shortHex, bitLength, randBits, TOY } from "./common.js";

export default function (el) {
  let K = toyKeygen(), m = 5, last = null;
  last = toyEncrypt(K, m);                                       // show one encryption straight away
  const top = html("div", { class: "wctl" }, el);
  button(top, "New key", () => { K = toyKeygen(); last = toyEncrypt(K, m); render(); });
  html("span", {}, top, "  message m: ");
  const msgBtns = [];
  for (let v = 0; v < 8; v++) msgBtns.push(button(top, String(v), () => { m = v; last = toyEncrypt(K, m); render(); }));
  const act = html("div", { class: "wctl" }, el);
  button(act, "Encrypt", () => { last = toyEncrypt(K, m); render(); });
  button(act, "Decrypt with a wrong key", () => { if (last) { last.wrong = true; render(); } });
  const out = html("div", { class: "wout" }, el);

  function bits(v, n) { return v.toString(2).padStart(n, "0"); }
  function render() {
    msgBtns.forEach((b, v) => b.classList.toggle("on", v === m));
    out.innerHTML = "";
    html("p", {}, out, `Key: secret p of ${bitLength(K.p)} bits (${K.attempts} attempt${K.attempts > 1 ? "s" : ""} until x₀ had no small prime factor). `
      + `Public key: ${K.xs.length} samples of about ${TOY.gamma} bits; the largest, sample ${K.i0 + 1}, is the modulus x₀.`);
    if (!last) { html("p", { class: "muted" }, out, "Choose a message and press Encrypt."); return; }
    html("p", {}, out, `Random coefficients eᵢ ∈ [−${1 << TOY.L}, ${(1 << TOY.L) - 1}] for the ${last.e.length} knapsack samples: ${last.e.join(" ")}`);
    html("p", {}, out, `Ciphertext c = (Σ eᵢxᵢ + m·2^${TOY.eta - 1 - TOY.mu}) mod x₀, ${bitLength(last.c)} bits: ${shortHex(last.c, 16)} (hex). It looks like a random number below x₀.`);
    const d = toyDecrypt(K, last.c);
    const vb = bits(d.v, TOY.eta);
    const row = html("p", { class: "mono" }, out);
    html("span", {}, row, "(c − μ) mod p = ");
    html("span", { class: "noisebits" }, row, vb.slice(0, 1));
    html("span", { class: "msgbits" }, row, vb.slice(1, 1 + TOY.mu));
    html("span", { class: "noisebits" }, row, vb.slice(1 + TOY.mu));
    html("p", {}, out, `Rounding at bit ${TOY.eta - 1 - TOY.mu} reads the highlighted bits as m = ${d.m}. `
      + `The lower bits are accumulated noise, well below half a step of 2^${TOY.eta - 1 - TOY.mu}.`);
    if (last.wrong) {
      const q = randBits(TOY.eta) | (1n << BigInt(TOY.eta - 1)) | 1n, dw = toyDecrypt(K, last.c, q);
      html("p", {}, out, `With a random wrong p the same steps give m = ${dw.m}: a guess, right one time in eight.`);
    }
  }
  render();
}
