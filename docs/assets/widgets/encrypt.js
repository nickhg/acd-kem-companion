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
    html("p", {}, out, `Key: secret p of ${bitLength(K.p)} bits (${K.attempts} attempt${K.attempts > 1 ? "s" : ""} to meet the two key-generation conditions). `
      + `Public key: ${K.xs.length} samples of about ${TOY.gamma} bits, modulus x₀ = sample ${K.i0 + 1}, message carrier x₁ = sample ${K.i1 + 1}.`);
    if (!last) { html("p", { class: "muted" }, out, "Choose a message and press Encrypt."); return; }
    html("p", {}, out, `Random coefficients eᵢ ∈ [−${1 << TOY.L}, ${(1 << TOY.L) - 1}] for the ${last.e.length} knapsack samples: ${last.e.join(" ")}`);
    html("p", {}, out, `Ciphertext c = (Σ eᵢxᵢ + m·⌊x₁/8⌋) mod x₀, ${bitLength(last.c)} bits: ${shortHex(last.c, 16)} (hex). It looks like a random number below x₀.`);
    const d = toyDecrypt(K, last.c);
    const vb = bits(d.v, TOY.eta);
    const row = html("p", { class: "mono" }, out);
    html("span", {}, row, "(c − μ) mod p = ");
    html("span", { class: "msgbits" }, row, vb.slice(0, TOY.mu));
    html("span", { class: "noisebits" }, row, vb.slice(TOY.mu));
    html("p", {}, out, `The top ${TOY.mu} bits (highlighted) read w = ${d.w} after rounding; w = m·b mod 8 with b = ${K.b} = ⌊x₁/p⌉ mod 8, so m = ${d.m}. `
      + `The other ${TOY.eta - TOY.mu} bits are accumulated noise.`);
    if (last.wrong) {
      const q = randBits(TOY.eta) | (1n << BigInt(TOY.eta - 1)) | 1n, dw = toyDecrypt(K, last.c, q);
      html("p", {}, out, `With a random wrong p the same steps give m = ${dw.m}: a guess, right one time in eight.`);
    }
  }
  render();
}
