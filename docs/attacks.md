# The attacks

## Lattices, and a surprise

The strongest known attacks on approximate common divisors use **lattice reduction**. The main one, simultaneous Diophantine
approximation (SDA), builds a lattice from the samples whose shortest vector reveals the quotients $q_i$, and hence $p$. Lattice
reduction (BKZ with block size $\beta$) finds that vector once the samples are short enough relative to the gap; it costs about
$2^{0.292\beta}$ classically.

The same reduction attacks LWE, and the paper makes the comparison exact. Under the standard 2016 estimate for when BKZ finds a planted
short vector, the SDA attack on samples of $\gamma$ bits with gap $g$ and the primal attack on LWE with $n\log_2 q$ bits and
$\log_2(q/\sigma) = g$ have **the same closed form**, with $\gamma - \rho$ in place of $n\log_2 q$ (Proposition 1). Measured with the same
noise convention, GACD needs only {{acdExcessFive}}–{{acdExcessOne}}% more bits than LWE at FrodoKEM's own block sizes
$\beta^* = {{betaStarOne}}/{{betaStarThree}}/{{betaStarFive}}$. **The best known attacks cost the same per unit of lattice volume.**

So why is the scheme ten to twenty-two times larger than FrodoKEM (in public key plus ciphertext)? Because of how the two pack that volume:

- FrodoKEM's secret is a whole vector, so its noise can be tiny (a few bits) and half of the attacker's lattice comes from the secret,
  which is never sent.
- Here the secret is a single integer. A gcd-based noise search forces $\lambda$ bits of noise into every sample, and every lattice
  dimension the attacker uses has to be a published sample.

That also means the scheme is **independent of LWE as an assumption — no reduction is known in either direction for these parameters
(Cheon–Stehlé applies only in the half-length-noise regime) — but not of lattice reduction as a technique**: a general improvement in BKZ
or sieving would hit FrodoKEM and this scheme together.

## What else was tried

Recent breaks of post-quantum schemes exploited structure, so the paper tries hard to attack its own regime. In three groups:

1. **Outside the published attack theorems' regimes.** The 2026 quasi-polynomial quantum algorithms for module lattices need module
   structure over power-of-two cyclotomic rings, or specific integral-lattice tasks; GACD's lattices have neither. The 2026 subexponential
   algorithms of Gao, Han and Hu [GHH26] need small coefficients relative to a polynomial modulus; GACD is the opposite regime — their key
   quantity $D$ tends to 0, not infinity — so the published subexponential guarantees do not extend to it (the paper states this for the
   parameter family as it grows with $\lambda$, not at one size: §5.1 Scaling, §5.4). Chen–Liu–Zhandry filtering needs
   LWE-like quantum states. Being outside a theorem's hypotheses is not a proof that its algorithm cannot be adapted; it means only that
   nothing published reaches these parameters.
2. **Examined and found unpromising.** Quantum period finding (the samples are far too sparse), the dihedral coset problem (even at
   Kuperberg-type cost, about $2^{ {{kupExpOne}} }$ at level 1), Eldar–Hallgren's algorithm for $q$-periodic lattices, BKW-style
   combinatorics (noise growth limits it to at least $2^{ {{bkwNoiseOne}} }$), and subset-sum algorithms (viewing recovery as a planted
   number-balancing problem in dimension about {{ssDimOne}}).
3. **Analysed only up to Grover.** Composing Grover with the classical noise search still costs about $2^\rho$, and even a square-root
   speed-up gives only $2^{\rho/2}=2^{64}$ — Grover's cost on AES-128, the level-1 bar — with anything beyond that left open (the paper, §5.3).

The paper's parameters sit in a **small-gap, large-ratio regime** ($\gamma/\eta \approx {{ratioLo}}$–${{ratioHi}}$) that the earlier
cryptanalysis of approximate common divisors did not study. Its concrete security there is a standing conjecture — which is what the
[challenges](challenges.md) invite people to test.

## Decision and search

The security proof needs the *decisional* problem (tell samples from random integers), while the attacks above solve the *search*
problem. For LWE the best distinguisher is a few blocks cheaper than search. Here the analogous trick has nothing to work on: modulo $x_0$
the samples satisfy $q_0 x_i \equiv e_i$ with no extra term to test, and a short combination $\sum u_i x_i$ carries a bias only if it lies
in a hidden sublattice of index $q_0$, which a random short vector hits with probability about $2^{-(\gamma-\eta)}$. No dedicated analysis
of distinguishers exists yet; the parameters are sized against search.

## References for the 2026 results

So readers can check the hypotheses themselves:

- **Subexponential algorithms for the lattice families** (ML-KEM, FrodoKEM, Dilithium, SABER, NTRU): Gao, Han and Hu, *Provable
  Subexponential Algorithms for NIST Third-Round Lattice Families*, ePrint 2026/2386 (arXiv 2610.11254). Asymptotic; the authors state it
  does not reduce the concrete security of the specified parameter sets.
- **Classic McEliece — quasi-polynomial distinguisher:** Ghoshal, Ishai, Jain and Sun, ePrint 2026/1630. Its reach into *deployed*
  parameters is contested — the German BSI reads it as not applying to Classic McEliece's own parameter sets — so the statement here is
  kept asymptotic.
- **HAWK — key recovery:** Straznickas and Weis; HAWK was withdrawn from NIST's additional-signatures process on 29 July 2026.
