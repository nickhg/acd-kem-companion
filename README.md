# A KEM from approximate GCD: a companion

A picture-led companion to

> Nick Howgrave-Graham, *Approximate GCD as a Post-Quantum KEM Assumption: Hardness, Reductions and Concrete Costs* (2026).

Site: <https://nickhg.github.io/acd-kem-companion/>. Code, test vectors and challenges: <https://github.com/nickhg/acd-kem>.

## Preview it locally

```
python3 -m venv .venv && .venv/bin/pip install -r requirements.txt
.venv/bin/mkdocs serve
```

Then open <http://localhost:8000>. Before committing, `.venv/bin/mkdocs build --strict` checks every link and every `{{number}}`.

## Numbers

Every number in the prose is a `{{name}}` placeholder filled at build time (`hooks/numbers.py`) from `docs/assets/data/numbers.json`, which
`scripts/export_numbers.py PATH/TO/acd-kem` exports from the paper's generated `paper/numbers.tex` and tables. An unknown name fails the build.
The widgets read the same file.

## Layout

- `docs/*.md`: the pages. `docs/assets/widgets/`: one ES module per interactive figure, loaded by `loader.js`; `common.js` holds a toy
  implementation of the scheme in BigInt (same algorithm as the specification, toy sizes, no security).
- `docs/assets/vendor/katex`: KaTeX, vendored so the site needs no CDN.

## How it is published

Every push to `main` runs `.github/workflows/deploy.yml` (GitHub Pages; Settings → Pages → Source: GitHub Actions).

Text CC BY 4.0, code MIT (see `LICENSE`).
