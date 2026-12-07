# Approximate common divisors

Pick a secret odd number $p$. Given exact multiples $x_1 = p\,q_1$, $x_2 = p\,q_2$ whose quotients share no factor, anyone recovers $p$
with one greatest-common-divisor computation — $\gcd(x_1, x_2) = p\,\gcd(q_1, q_2) = p$ when $\gcd(q_1, q_2) = 1$. Now add a little noise:

$$ x_i = p\,q_i + r_i, \qquad |r_i| < 2^\rho . $$

Each $x_i$ is still within $2^\rho$ of a multiple of $p$, but the gcd of the $x_i$ is now essentially random. Recovering $p$ from many
such samples is the **approximate common divisor problem**, studied since 2001. It is the problem underneath the DGHV family of
homomorphic encryption schemes.

<div class="widget" data-widget="samples"></div>

Three numbers describe an instance:

| symbol | meaning | level 1 of the scheme |
|---|---|---|
| $\eta$ | bits of the secret $p$ | {{etaHeurOne}} |
| $\rho$ | bits of noise in each sample | 128 |
| $\gamma$ | bits of each sample $x_i$ | {{gammaHeurOne}} |

The difference $g = \eta - \rho$, the **gap**, is how far the secret stands above the noise. At level 1 it is {{gHeurOne}} bits: tiny
compared with the samples, which are about {{ratioLo}} times longer than $p$. That small-gap, very-long-sample regime is what makes the
scheme cheap enough to consider, and it is also what nobody else has studied ([attacks](attacks.md)).

Two simple attacks fix the noise level. If one sample's noise were guessed, $x_1 - r_1$ would be an exact multiple of $p$ and a gcd would
finish the job; the best known method along these lines (Chen–Nguyen, improved by Coron–Naccache–Tibouchi) costs about $2^\rho$ classically, so
$\rho$ equals the security level $\lambda$. A quantum version of the noise search is not fully analysed; combined with Grover it saves at
most a square root, about $2^{\rho/2} = 2^{\lambda/2}$ — the same bar Grover sets against AES-$\lambda$, which is what defines the NIST
security level — and whether a quantum algorithm beats that bound is an open question. And the scheme never publishes an exact multiple of
$p$: factoring one would reveal $p$, and factoring is easy for a quantum computer.
