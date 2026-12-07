# The cost and benefit of integrality

The paper's title question is about a single word. The approximate common divisor problem comes in two shapes that differ only in whether
the hidden divisor is a **rational** number or an **integer**. With a rational divisor the problem is, assembling known reductions,
*polynomially equivalent to LWE*. With an integer divisor no reduction to LWE is known in either direction. The gap between those two
sentences — what imposing integrality costs, and what it might buy — is the mathematical core of the work, independent of the KEM.

```text
        Learning with errors (LWE)
                     ↕   polynomially equivalent (structural; given enough samples)
            Rational ACD        p = X/s, exact public multiple X
                     ┊
                     ┊   integrality blocks the forward reduction;
                     ┊   the noisy public multiple blocks the converse   ← open, not a reduction
                     ┊
          Small-noise integer ACD (GACD)   the scheme's assumption
```

The solid link is a theorem; the dotted link is the open question. Nothing below upgrades the dotted link to a reduction.

## Why is rational ACD equivalent to LWE?

Take the divisor to be a rational $p = X/s$, with $X$ a public $\gamma$-bit prime and $s < X$ a secret integer. A sample is then a
discrete Gaussian centred at an integer multiple of $p$. In this form ACD is a discretisation of the real-valued problem Cheon and Stehlé
call *zero-dimensional LWE*, and a chain of known reductions connects it to LWE in both directions:

- **LWE $\to$ rational ACD.** $\text{LWE}_{n,q} \to \text{LWE}_{1,q^n}$ (Brakerski et al., modulus–dimension switch) $\to$ one-dimensional
  LWE $\to$ zero-dimensional LWE (Cheon–Stehlé, Lemmas 1–2) $\to$ rational ACD (their Lemma 3, with randomised rounding). Because
  $p = X/s$ *exactly*, mapping a sample introduces no quotient-dependent error.
- **Rational ACD $\to$ LWE.** The converse (Cheon–Stehlé, Lemmas 15–17) reaches one-dimensional LWE of any modulus, and then, via Brakerski
  et al.'s own route, binary-secret LWE in dimension $n' \approx 2\gamma$ with a polynomial modulus — given enough samples.

So believing rational ACD hard, at these sizes, commits you to believing LWE hard at the corresponding parameters: in that precise sense
**LWE is ACD with a rational divisor**. The equivalence is *structural*, not concrete — the reverse direction lands on much larger
instances, so a structural break of LWE would break rational ACD, while a concrete attack on Frodo-sized LWE need not transfer.

## Where does the reduction fail once the divisor must be integral?

The last forward step maps a sample $y=(k+e)/s$ to $x=\lfloor Xy\rceil$ with $p=\lfloor X/s\rceil$. When $p$ is forced to be an **integer**,
rounding $X/s$ leaves a quotient-dependent error of size about $2^{\gamma-\eta}$ in every sample. To hide it, the noise must *flood* it —
which forces $\rho \gtrsim \gamma-\eta$, i.e. noise about half the sample length ($\gamma \approx 2\eta$). That is Cheon and Stehlé's
large-noise regime. The scheme's small-noise parameters ($\gamma/\eta \approx {{ratioLo}}$–${{ratioHi}}$) are nowhere near it, so the
forward reduction does not reach them. With a rational divisor the term $X/s - \lfloor X/s\rceil$ is simply absent, which is why the
rational problem has the reduction and the integer problem does not. **Integrality is the obstruction.**

## Why does the noisy public multiple obstruct the reverse reduction?

The converse needs a clean multiple of the secret to divide by. Rational ACD publishes one: the exact multiple $X$. Integer ACD does not —
its modulus $x_0 = p q_0 + r_0$ is itself only an *approximate* multiple of $p$ (a noisy $x_0$, the "Shor-safe" choice, since an exact
multiple would hand $p$ to a quantum period-finder). That noise is the second obstruction: the known converse (Cheon–Stehlé, Lemma 17)
again needs $\rho \gtrsim \gamma-\eta$ to absorb it. The one case that escapes is *partial* ACD, with an exact multiple $x_0 = p q_0$: there
the converse goes through with noise near the smoothing parameter — but an exact multiple is exactly what the scheme avoids. So for
small-noise integer ACD **no reduction to LWE is known in either direction**, with integrality blocking the forward direction and the noisy
multiple blocking the converse.

This is *absence of a known reduction*, not proof of independence. Failing the hypotheses of a reduction is not evidence that none exists.

## What might integrality buy, and what does it cost?

**What it might buy — the hedge.** An integer-divisor instance has a single hidden integer as its secret and only noisy public multiples of
it. The recent subexponential and structural results on lattice assumptions are all stated for regimes integer ACD sits outside (see the
box below). So an attack on LWE's own structure — even one strong enough to break large-noise, large-modulus LWE, which *would* break
rational ACD through the equivalence above — has no known handle on integer ACD. That asymmetry is the whole of the hedge, and its limits
are stated plainly: it is not a hedge against lattice reduction (integer ACD's best attacks *are* lattice reduction, at the same cost per
unit of volume as LWE's), and it rests on the absence of a reduction, not on any proof of hardness.

**What it costs.** Sizing the same KEM with a rational divisor isolates the price of each restriction. Relative to FrodoKEM:

| step | cost (×FrodoKEM pk+ct, level 1) |
|---|---|
| one-dimensional packaging (the rational-divisor KEM) | about {{ratUncOne}}× |
| imposing integrality (the integer-divisor KEM this paper proposes) | a further {{ratIntFacOne}}×, to {{xHeurOne}}× ({{xProvOne}}× proof-covered) |
| for comparison: giving the rational scheme actual LWE coverage | about {{ratCovFacOne}}× |

Integrality is cheap to *adopt* — about {{ratIntFacOne}}× over the rational scheme, roughly what LWE coverage would cost that scheme
anyway. It is prohibitively expensive to *prove-cover from LWE*: obtaining an LWE reduction for the integer scheme at these parameters would
blow the size up about {{xCoverOne}}× FrodoKEM. That asymmetry — adopt for ~{{ratIntFacOne}}×, prove for ~{{xCoverOne}}× — is the concrete
face of "no reduction known".

### The hedge, stated carefully

The sharpest recent result for calibrating this is that of Gao, Han and Hu (GHH, ePrint 2026/2386, *Provable Subexponential Algorithms for
NIST Third-Round Lattice Families*; arXiv 2610.11254). Three things are true together, and belong together:

- **It is a theorem, and it covers Frodo.** GHH give a *provable classical* subexponential secret-recovery algorithm, expected time and
  space $2^{(1/2+o(1))\,n/\ln\ln n}$, for the NIST third-round lattice families — FrodoKEM explicitly, which has a polynomial modulus
  ($q \approx n^{1.5}$) and polylogarithmic noise. "Frodo's family is subexponential" is a theorem, not a conjecture.
- **It is asymptotic, not a concrete break — said in the same breath.** By the authors' own statement the result does not reduce the
  concrete security of the specified parameter sets; its formal leading term at FrodoKEM-640's parameters is $2^{511}$. The content is an
  asymptotic complexity class, not a deployed attack.
- **The hedge.** Integer ACD's parameters lie outside the regime these theorems cover — a super-polynomial modulus (the $\approx 30{,}000$-bit
  $x_0$) and large noise — so the published subexponential guarantees do not extend to it. The separation is asymptotic, and that is the
  whole claim: Frodo's family has a proven subexponential algorithm and integer ACD's does not. It is **not** a claim that Frodo is broken,
  and being outside the hypotheses is not proof the approach cannot be adapted. The paper states the separation for the ACD family as it
  grows with $\lambda$ — GHH's quantity $D\to0$ where their theorem needs $D\to\infty$ — in §5.1 (Scaling) and §5.4.

!!! note "An open question (not a claim)"
    The two problems make an unusually clean comparison, and the interesting question is why their *older* lattice attacks behave so alike
    while the *newer* combinatorial ones behave so differently.

    | property | LWE | integer ACD, this regime |
    |---|---|---|
    | secret | a vector | a single integer |
    | noise scale | small | large in absolute terms |
    | primal lattice attack | yes | yes |
    | BKZ cost per unit of lattice volume | — | comparable |
    | GHH subexponential theorem | applies to the families | not established |
    | efficient reduction between the regimes | unknown | unknown |

    Is the subexponential solvability of small-noise LWE tied to its rational-divisor representation? Even a rigorous account of *why* the
    GHH approach does not transfer to integer ACD would be worth having, without settling the hardness question either way.
