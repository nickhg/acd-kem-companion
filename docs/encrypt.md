# Encrypting with a knapsack

The public key holds $k+2$ samples $x_i = p\,q_i + r_i$. Two are set aside: the largest, $x_0$, is the **modulus**, and one other,
$x_1$, carries the message. To encrypt a small message $m$ (a few bits), pick small random integer coefficients $e_i$ and send

$$ c = \Big(\sum_i e_i x_i + m\,\lfloor x_1/t \rfloor\Big) \bmod x_0 , $$

where $t = 2^\mu$ is the number of possible messages. This is a **knapsack**: a random combination of public numbers. Without the
secret it looks like a random number below $x_0$. With it, everything collapses:

- modulo $p$, every $x_i$ becomes its small noise $r_i$, so $\sum e_i x_i$ becomes the small $\sum e_i r_i$;
- $\lfloor x_1/t\rfloor$ becomes $p\,(q_1 \bmod t)/t$ plus a little, so the message lands in the **top bits** of the residue.

<div class="widget" data-widget="encrypt"></div>

The toy above uses a 48-bit $p$, 480-bit samples and 24 knapsack samples, so that the numbers fit on a screen; it has no security at all.
The real level-1 parameters are a {{etaHeurOne}}-bit $p$, {{gammaHeurOne}}-bit samples and k = {{kHeurOne}} of them, with coefficients
between $-32$ and $31$ and 5-bit messages; a 128-bit key needs 26 such integers.

Three details complete the scheme:

- **Two conditions at key generation.** The modulus $x_0$ must have no small prime factors (so that the knapsack spreads evenly modulo
  $x_0$), and the quotient $\lfloor x_1/p\rceil$ must be odd (so that the message can be divided back out modulo $t$). Key generation
  retries until both hold.
- **A mean correction.** The coefficients are drawn from $[-B, B-1]$, which takes exactly $L+1$ random bits each with no rejection, but
  has mean $-\tfrac12$. The secret key stores the resulting average offset $\hat\mu$ of the noise and decryption subtracts it.
- **Compression.** Written out, the level-1 public key is about 19 MB. A short seed regenerates the top bits of every sample, so only
  about {{etaHeurOne}} bits per sample are stored: {{pkHeurOne}} KB in all. Ciphertexts drop their low $\rho$ bits, which hold only noise.

Finally a standard Fujisaki–Okamoto transform turns this into a KEM that is secure against chosen-ciphertext attacks.
