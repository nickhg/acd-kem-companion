# What is proved

**Correctness.** Decryption fails with probability at most $2^{-\lambda}$ for every key, by Hoeffding's inequality
([why decryption works](decrypt.md)).

**IND-CPA.** Proved in the random-oracle model from decisional approximate GCD: telling samples from uniform integers (Theorem 1).
The steps:

1. The compressed public key is statistically close to honest samples (Coron–Naccache–Tibouchi's lemma, with a slightly longer
   random multiple in the proved parameter sets).
2. The decisional assumption replaces the samples by uniform integers.
3. Then the knapsack $\sum e_i x_i \bmod x_0$ is statistically uniform by the **leftover hash lemma**, because the coefficients carry more
   entropy than $x_0$ has bits. Each ciphertext integer hides its message completely.

The one random oracle in this proof is the public-key compression itself: a short seed is expanded by an XOF (SHAKE, or AES in the AES
option) into the top bits of every sample, and the reduction simulates that expansion. It is public randomness, not a secret-dependent
oracle, which is why the step carries over to quantum adversaries — the IND-CCA proof below invokes exactly this, the quantum hardness of
decisional AGCD with the public key simulated the same way.

Key generation's only condition (no small prime factors in $x_0$) involves public numbers, so the reduction can apply it to whatever
samples it is given. An earlier version encoded the message with a sample and needed that sample's quotient to be odd, a condition on the
secret that a reduction cannot check; Cheon and Stehlé's 2015 proof has the same step. Encoding with a public constant, an observation from
a review by ChatGPT, removed it at no cost.

**IND-CCA.** In the quantum random-oracle model, via the Fujisaki–Okamoto transform with implicit rejection (Bindel, Hamburg, Hövelmanns,
Hülsing, Persichetti, TCC 2019; Theorem 2). That bound needs the derandomised scheme to be injective; here this is proved (Lemma 1): two
different messages give the same ciphertext with probability about $2^{-34{,}785}$ for the proved level-1 set. For the proved parameter sets nothing in the
security statement is heuristic beyond the random-oracle modelling; the smaller sets rely on a heuristic key compression, and the AES option
treats AES as a random oracle.

**What is not proved.**

- **No reduction from LWE.** Cheon and Stehlé reduce LWE to approximate GCD only in a regime with noise about half the sample length.
  Covering the paper's parameters that way would cost at least {{xCoverOne}} times FrodoKEM.
- **The other way, only in one dimension.** Cheon and Stehlé also reduce approximate GCD to *one-dimensional* LWE, again only with noise about
  half the sample length. Nothing is known to the high-dimensional LWE that FrodoKEM uses.
- **Search to decision.** It would need far more noise than the parameters have.
- **Concrete hardness.** It rests on the best known attacks ([attacks](attacks.md)).

The paper's appendix audits its own proof step by step; the gap it found in an earlier version is now closed.
