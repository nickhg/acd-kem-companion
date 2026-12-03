# Notes on the first pass (2 Dec 2026)

Built by cc from the paper (main repo commit 7c1e105 and later) on Nick's request ("a nice companion site for how encryption works, like the
isodual constant"). Infrastructure copied from isodual-companion (loader, KaTeX setup, CSS, deploy workflow). Voice: impersonal, occasional
"we", as Nick chose for the isodual site.

## Points for Nick to check
- **index.md:** the framing sentence about 2026 ("asymptotic attacks appeared on several of them") and "ten to twenty-two times".
- **agcd.md:** "studied since 2001"; the noise-search sentence (CN12 is 2^{3ρ/2} time, CNT ~2^ρ; the page says "best known … about 2^ρ").
- **encrypt.md / widgets:** the toy (48-bit p, 480-bit samples, k = 24, L = 2, μ = 3) uses the specification's algorithm without compression,
  truncation or FO. Checked in Node: 0 decryption failures in 1,000 encryptions over 20 keys; mean 11 key-generation attempts.
- **attacks.md:** the three-group list and the decision/search paragraph paraphrase §5 and §5.4. "ten to twenty times" in the subheading
  question (paper: 10–22×).
- **proofs.md:** summary of §4, §7 and App. A; check the wording of the odd-quotient explanation.
- **costs.md:** the speed table quotes Table 7/8 (pk cached, wire pk with AES, ephemeral with AES) at level 1 only.
- **challenges.md:** assumes the challenges are a release asset named acd_challenges_v0 on github.com/nickhg/acd-kem.
- Not done: a page on the lattice-ACD view (§8) and on FrodoKEM through the reduction (§9); a picture of the SDA lattice.
