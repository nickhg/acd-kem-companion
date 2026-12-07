# Break it

The paper's parameters sit in a regime that has not been studied: very long samples ($\gamma/\eta$ in the hundreds) with a gap of only
about 20 bits. Attacks are the most useful feedback. Six instances are public:

| file | estimated security | $\gamma/\eta$ |
|---|---|---|
| `acd_64.txt` … `acd_128.txt` | 64, 80, 96, 112, 128 bits | {{chRatioLo}}–{{chRatioHi}} |
| `spec_L1_xi0.txt` | a real level-1 public key | {{ratioSpecOne}} |

Each file lists samples $x_i = p\,q_i + r_i$; the goal is $p$. The header gives the parameters, a SHA3-256 commitment to the secret seed
(seeds will be revealed later, so anyone can check the instances were generated honestly) and SHA3-256 of $p$, so a solution can be checked
with `verify_solution.py`. The level-1 key is literally a public key of the proposed scheme: recovering its $p$ breaks it.

Partial results are just as welcome: a smaller instance broken with less work than estimated, or a measured BKZ block size. Instances,
verifier and instructions: [github.com/nickhg/acd-kem](https://github.com/nickhg/acd-kem) (challenge-set tag `acd_challenges_v0`, which
versions the instances themselves and is separate from the code repository's own release number). Please report by opening an issue there.
