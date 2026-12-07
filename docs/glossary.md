# Glossary

**Approximate common divisor (ACD).** Given many $x_i = p\,q_i + r_i$ with small $r_i$, find $p$. Introduced in 2001. The paper writes
**ACD** for the problem and **GACD** (general ACD) for the small-noise integer variant this scheme uses; *also called* AGCD or "approximate
GCD". *Decisional ACD*: tell such samples from uniform integers.

**Gap $g$.** $\eta - \rho$: how many bits the secret $p$ has beyond the noise. Small gaps make the scheme cheap and the attacks expensive.

**Knapsack.** A sum of public numbers with small random coefficients. Here it is the ciphertext.

**Leftover hash lemma.** If the coefficients carry enough randomness, a random knapsack modulo $x_0$ is statistically uniform.

**Lattice reduction (BKZ).** The family of algorithms behind the best attacks on both LWE and approximate GCD; block size $\beta$
costs about $2^{0.292\beta}$.

**SDA.** Simultaneous Diophantine approximation: the main lattice attack on approximate GCD.

**FO transform.** Fujisaki–Okamoto: re-encrypts on decryption to make a passively secure scheme secure against chosen ciphertexts.

**Static and ephemeral keys.** A static key is used for many exchanges, so its one-time costs (fetching and expanding the public key)
are paid once. An ephemeral key is made for a single exchange.
