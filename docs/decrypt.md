# Why decryption works

Reduce the ciphertext modulo $p$. What is left is the message, scaled into the top bits, plus noise:

$$ c \bmod p \;=\; m\,A \;+\; \underbrace{\textstyle\sum_i e_i r_i - Q\,r_0 + \dots}_{\text{noise}} ,\qquad A = 2^{\eta-1-\mu}. $$

Seen from outside, ciphertexts are spread evenly. Seen modulo $p$, they sit on $t$ sharp spikes, one per message value:

<div class="widget" data-widget="histogram" data-config='{"n": 600}'></div>

Decryption rounds to the nearest multiple of $A$, and is correct as long as the noise stays below half the spacing, $A/2$. (Because
$p \ge tA$, the last spike is at least $A$ away from the first, wrapping round modulo $p$.) The noise of one sample is $\rho$ bits;
summing $k$ of them with coefficients up to $B$ adds a few more. So the secret $p$ must be longer than the noise by the **gap**

$$ g = \eta - \rho = \mu + 2 + \Big\lceil \log_2\!\big(2B\sqrt{2k\ln(2/\epsilon)} + 4\big)\Big\rceil , $$

where the square root comes from Hoeffding's inequality and $\epsilon$ makes the chance of any decryption failure at most $2^{-\lambda}$,
for every key. This bound is proved, not estimated.

<div class="widget" data-widget="gap"></div>

In the implementation, the largest noise measured over 150 ciphertext integers per level stays {{noiseMarginMin}}–{{noiseMarginMax}} bits
below the threshold $A/2$. The gap is the key to the whole cost: the attacks of the [next page](attacks.md) get cheaper as $g$ grows,
so the samples must grow roughly like $g^2$.
