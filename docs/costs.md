# What it costs

## Size

At NIST level 1 the public key plus ciphertext is {{xHeurOne}} times FrodoKEM's with the heuristic key compression, or {{xProvOne}} times
with the compression the proof covers; at levels 3 and 5 the factors are {{xHeurThree}} and {{xHeurFive}} (proved: {{xProvThree}} and
{{xProvFive}}). Public key and ciphertext are about the same size, {{pkHeurOne}} KB and {{ctHeurOne}} KB at level 1.

<div class="widget" data-widget="sizes"></div>

For static keys, where the public key is fetched once, the per-message cost is the ciphertext alone. Its floor is {{floorCtOne}} KB at
level 1, reached with public keys up to about {{kneePkFive}} MB. Classic McEliece makes the opposite trade: a 261 KB public key and tiny
ciphertexts.

## Speed

Measured on one laptop-class machine (Intel i3-1215U, single-threaded), in milliseconds:

| level 1 | this scheme | FrodoKEM-640 (AES) |
|---|---|---|
| encapsulation, expanded public key cached | {{spd_L1_cached}} | {{spd_L1_frodoaes}} |
| encapsulation from the wire-format key (AES expansion) | {{spd_L1_wireaes}} | {{spd_L1_frodoaes}} |
| one full ephemeral exchange (keygen + encaps + decaps, AES) | {{eph_L1_aes}} | {{eph_L1_frodoaes}} |

FrodoKEM regenerates its matrix on every call; this scheme's expanded public key is about 19 MB, and re-deriving it dominates the cost of a
fresh key. That is why the scheme suits **static or long-lived keys first**. The encapsulation itself is a small-integer matrix product,
fast with vector instructions ({{cAvxOne}} ms with AVX2 alone, {{cGmpOne}} ms in portable code). Encapsulation and decapsulation are
written to run in time independent of secrets; timing-leakage tests (dudect, {{dudDecMeas}} measurements at level 1, on a virtual machine) found no
evidence of leaks, which is evidence rather than proof.

## A cheaper hedge against one attack

Against the 2026 subexponential LWE algorithms of Gao, Han and Hu alone, the cheaper response is **LWE with larger noise**: width about
$\sqrt n$ lies *outside their demonstrated subexponential regime* (that regime needs polylogarithmic coefficient scales, which $\sqrt n$
noise exceeds), and such a scheme costs only {{lhXOne}}–{{lhXFive}} times FrodoKEM. That is a statement about which theorem applies, not a
concrete break at any deployed size. This scheme's case is different in kind: it is **not LWE at all**, so it is meant to survive a
structural attack on LWE that would hit every LWE parameterisation. What that buys and what it costs — including why the published
subexponential guarantees do not extend to ACD — is set out on [the cost and benefit of integrality](integrality.md).
