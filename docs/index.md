# A KEM from approximate GCD

Almost every post-quantum key exchange in use rests on one of two kinds of hard problem: **learning with errors** (LWE, behind ML-KEM
and FrodoKEM) or **structured codes** (Classic McEliece, HQC). If confidence in either family changes, and in 2026 asymptotic attacks
appeared on several of them, it helps to have a third well-studied problem to move to, with its cost known in advance.

This site explains one candidate: a key encapsulation mechanism built on the **approximate common divisor problem**. Its public key is a
list of numbers that are all *nearly* multiples of a secret number $p$. Encrypting adds up a random selection of them; the holder of $p$
reduces the sum modulo $p$, and everything except a little noise and the message disappears.

<div class="grid cards" markdown>

- **How it works.** [Approximate common divisors](agcd.md), then [encryption as a random knapsack](encrypt.md) and
  [why decryption works](decrypt.md). Each page runs a toy version of the scheme in your browser.
- **Why it should be hard.** [The attacks](attacks.md) are lattice reductions, the same ones that attack LWE, and they cost the same per
  bit. [What is proved](proofs.md) and what is only conjectured.
- **What it costs.** About {{xHeurOne}}–{{xProvFive}} times FrodoKEM's public key plus ciphertext, and milliseconds rather than
  microseconds ([costs](costs.md)). It suits static or long-lived keys first.
- **Break it.** The concrete parameters sit in a regime nobody else has studied. [Challenge instances](challenges.md) are public.

</div>

The scheme is a variant of the public-key encryption of van Dijk, Gentry, Halevi and Vaikuntanathan (DGHV, 2010), tuned to be a compact
KEM rather than a homomorphic scheme. The paper is *Approximate GCD as a Post-Quantum KEM Assumption: Hardness, Reductions and Concrete
Costs* (Howgrave-Graham, 2026); code, test vectors and challenges are at [github.com/nickhg/acd-kem](https://github.com/nickhg/acd-kem).

!!! note "What this is not"
    A research proposal, not a standard. Its concrete security is conjectural until people try to break it, and the code is a research
    prototype.
