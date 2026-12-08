# One identity, two moduli

The whole scheme turns on a single hidden quantity. Everything else — the gap, the noise budget, the reduction modulo a noisy modulus —
is the bookkeeping that keeps that quantity in range. Meet it first, and the later pages read as its consequences.

## The one identity

Key generation chooses a secret odd integer $p$ and secret noises $r_i$, and publishes samples $x_i = p\,q_i + r_i$. To encrypt a message
$m$, the sender independently chooses small coefficients $e_i$ and forms, with $A$ a fixed public constant,

$$ c = \Big(\sum_i e_i x_i + m\,A\Big) \bmod x_0 $$

Reduce modulo $p$ and every $p\,q_i$ disappears, leaving one hidden inner product beside the message:

$$ c \equiv m\,A + \langle e, r\rangle \pmod p, \qquad \langle e, r\rangle = \sum_i e_i r_i $$

(reducing modulo the *noisy* $x_0$ rather than an exact multiple adds one more small term, $-Q\,r_0$, with $Q$ the quotient of that
reduction; it is part of the same noise and changes nothing here). Decryption works precisely when this hidden product stays below the decoding threshold $A/2$. Two parties who never
share their private vectors — the generator's $r$, the sender's $e$ — meet only in that single bounded number. The generator fixes the size
of $r$; the sender, without knowing a single $r_i$, still shapes the whole distribution of the error. Everything technical that follows —
the gap $g = \eta - \rho$ between the secret's bit-length and the noise's, the noise growth under the knapsack, that $-Q\,r_0$ term, the
truncation — is just the accounting that keeps $\langle e, r\rangle$ under the threshold.

## Correctness and security live under two different moduli

Read the same ciphertext $c$ through two moduli and it tells two different stories.

- **Modulo $p$** it is $m\,A + \langle e, r\rangle$: the message, plus a small error. Decryption works when that error is **small** — and
  only the holder of $p$ ever sees this. That is **correctness**.
- **Modulo $x_0$** it is **uniform**. Replace the samples by uniform integers — a swap no efficient attacker can detect, under decisional
  approximate GCD — and the leftover hash lemma makes the knapsack $\sum_i e_i x_i$ *statistically close to uniform* on $\mathbb{Z}_{x_0}$;
  so the real ciphertext is *computationally* indistinguishable from uniform. The message is added *modulo $x_0$*, so however large $m\,A$ is, it
  only **translates** a uniform distribution — which stays uniform for every $m$. The ciphertext therefore looks the same whatever the
  message. That is **security** (IND-CPA), and it is all anyone without $p$ can see.

Keep the two as a named pair: **small error modulo $p$** (correctness) and **uniform modulo $x_0$** (security); the parameters are where
those two demands meet. The hiding is *modular*, not a matter of noise outweighing the message — which is why the size of the $m\,A$ term
buys an attacker nothing. (That the sender "shapes the error" is a correctness fact; it is not a claim about security.)

Both demands land on a single object the sender controls: the **spread of the coefficients** $e_i$. They must carry enough entropy for
the knapsack to hide the message modulo $x_0$ — more bits than $x_0$ itself has, with a margin to spare — yet stay concentrated enough that
$\langle e, r\rangle$ falls below the threshold modulo $p$. Widening the coefficients buys hiding and costs correctness noise; narrowing
them does the reverse. It is one dial, and the parameters are where it balances.

## The mechanism is old

The bounded hidden product $\sum_i e_i r_i$ runs through the lineage of public-key encryption.
[Merkle–Hellman](https://en.wikipedia.org/wiki/Merkle%E2%80%93Hellman_knapsack_cryptosystem) (1978) used such a sum as a decodable
*message*; [NTRU](https://en.wikipedia.org/wiki/NTRUEncrypt) (Hoffstein, Pipher and Silverman, 1998) as a bounded polynomial convolution;
[Ajtai–Dwork](https://dwork.seas.harvard.edu/publications/public-key-cryptosystem-worst-caseaverage-case-equivalence) (1997) as bounded
error in a hidden projection; Regev's [LWE](https://en.wikipedia.org/wiki/Learning_with_errors) (2005) as the scalar $\sum_i s_i e_i$; and
[DGHV](https://eprint.iacr.org/2009/616) (van Dijk, Gentry, Halevi and Vaikuntanathan, 2010) as the integer form this scheme descends from.
The approximate common divisor problem itself is due to Howgrave-Graham (2001).

What differs here is only the sum's **role**. In Merkle–Hellman it was the message, to be inverted and decoded — which is what the
superincreasing sequence made possible, and what made the scheme breakable. Here it is noise, to be bounded and discarded, and the trapdoor
is the GACD secret $p$, not any decodable structure in the coefficients. This is a statistically-hiding knapsack, set out as an expository
through-line, not a new idea.

---

From here: [approximate common divisors](agcd.md) is the hardness the trapdoor rests on; [encrypting with a knapsack](encrypt.md) and
[why decryption works](decrypt.md) are the two sides of the ledger in full.
