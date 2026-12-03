# What is proved

**Correctness.** Decryption fails with probability at most $2^{-\lambda}$ for every key, by Hoeffding's inequality
([why decryption works](decrypt.md)).

**IND-CPA.** Proved in the random-oracle model from $\mathrm{dAGCD}^{\mathrm{odd}}$, an odd-quotient variant of decisional
approximate GCD: telling samples from uniform integers when one designated sample has an odd quotient (Theorem 1). The steps:

1. The compressed public key is statistically close to honest samples (Coron–Naccache–Tibouchi's lemma, with a slightly longer
   random multiple in the proved parameter sets).
2. The decisional assumption replaces the samples by uniform integers.
3. Then the knapsack $\sum e_i x_i \bmod x_0$ is statistically uniform by the **leftover hash lemma**, because the coefficients carry more
   entropy than $x_0$ has bits. Each ciphertext integer hides its message completely.

The odd-quotient condition comes from key generation (the message carrier's quotient must be odd) and cannot be simulated from samples
alone. Plain decisional AGCD would suffice if the parity of one quotient were hard to predict; that is known only for the search problem,
and only with extra noise. Cheon and Stehlé's 2015 proof has the same step.

**IND-CCA.** In the quantum random-oracle model, via the Fujisaki–Okamoto transform with implicit rejection (Bindel, Hamburg, Hövelmanns,
Hülsing, Persichetti, TCC 2019), under a stated heuristic that the derandomised scheme is injective (Theorem 2). For uniform samples
injectivity is provable; for real keys it is a heuristic, as for LWE schemes.

**What is not proved.**

- **No reduction from LWE.** Cheon and Stehlé reduce LWE to approximate GCD only in a regime with noise about half the sample length.
  Covering the paper's parameters that way would cost at least {{xCoverOne}} times FrodoKEM.
- **No reduction the other way.** None is known to LWE either.
- **Search to decision.** It would need far more noise than the parameters have.
- **Concrete hardness.** It rests on the best known attacks ([attacks](attacks.md)).

The paper's appendix audits its own proof step by step, and the odd-quotient condition is the gap that audit found.
