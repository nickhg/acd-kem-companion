# A KEM from approximate GCD

Almost every post-quantum key exchange in use rests on **learning with errors** (LWE, behind ML-KEM and FrodoKEM) or
**structured codes** (Classic McEliece, HQC). Through 2026 asymptotic attacks appeared across both families — provable classical
subexponential algorithms for the lattice schemes (ML-KEM, FrodoKEM, Dilithium, SABER, NTRU) and a quasi-polynomial distinguisher plus a
heuristic subexponential key recovery for Classic McEliece — and one scheme, HAWK, was broken concretely and withdrawn. None of the
asymptotic results is practical at deployed parameters, but it helps to have a third well-studied problem to move to, with its cost known
in advance.

This site is the companion to a paper about one such problem and its relationship to LWE. The **approximate common divisor problem** (ACD)
asks, given many integers that are all *nearly* multiples of a secret $p$, to find $p$. With a *rational* divisor the problem is
polynomially equivalent to LWE — in that sense LWE is ACD with a rational divisor. With an *integer* divisor no reduction is known in
either direction: integrality blocks the reduction from LWE, and the noisy public multiple blocks the converse. That gap is the subject of
the paper.

A key encapsulation mechanism (KEM) built on integer ACD is its worked demonstration. The public key is a list of numbers that are all
*nearly* multiples of a secret $p$; encrypting adds up a random selection of them; the holder of $p$ reduces the sum modulo $p$, and
everything except a little noise and the message disappears. Pricing that KEM against FrodoKEM is how the paper measures what the
distinction between rational and integer divisors costs.

<div class="grid cards" markdown>

- **How it works.** Start with [one identity, two moduli](mechanism.md), the single identity the rest builds on; then
  [approximate common divisors](agcd.md), [encryption as a random knapsack](encrypt.md) and [why decryption works](decrypt.md), each
  running a toy version of the scheme in your browser.
- **Why it should be hard.** [The attacks](attacks.md) are lattice reductions, the same ones that attack LWE, and cost the same per unit
  of lattice volume (to within about 4% in bits). [What is proved](proofs.md) and what is only conjectured.
- **What it costs.** About {{xHeurOne}}–{{xHeurFive}}× FrodoKEM's public key plus ciphertext with the heuristic key compression
  ({{xProvOne}}–{{xProvFive}}× with the compression the proof covers), and milliseconds rather than microseconds ([costs](costs.md)). It
  suits static or long-lived keys first.
- **Break it.** The concrete parameters sit in a regime nobody else has studied. [Challenge instances](challenges.md) are public.

</div>

📄 **Paper:** *Approximate Common Divisors and Learning with Errors: The Cost and Benefit of Integrality* (Howgrave-Graham, December
2026) — submitted to ePrint (link to follow once moderation clears). Code, test vectors and challenges are at
[github.com/nickhg/acd-kem](https://github.com/nickhg/acd-kem).

The scheme is a variant of the public-key encryption of van Dijk, Gentry, Halevi and Vaikuntanathan (DGHV, 2010), tuned to be a compact
KEM rather than a homomorphic scheme.

!!! note "What this is"
    A research proposal, not a standard. Like any KEM, its security rests on hardness assumptions and proof models that can be accepted or
    refuted but not proved, and our understanding of them can change over time — 2026 was a reminder that even cryptographic schemes long
    thought secure can fall. We would like the community to try to break this one; that scrutiny is how the understanding advances. The code
    is a research prototype.
