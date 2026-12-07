"""Export the paper's generated numbers (paper/numbers.tex macros and the speed tables) to docs/assets/data/numbers.json,
so the site's prose ({{name}} placeholders, hooks/numbers.py) and widgets use exactly the paper's values.
usage: python3 scripts/export_numbers.py PATH/TO/acd-kem"""
import json, re, sys, pathlib
root = pathlib.Path(sys.argv[1] if len(sys.argv) > 1 else "../acd-kem")
tex = (root / "paper/numbers.tex").read_text() + "\n" + (root / "paper/rational_numbers.tex").read_text()
num = {k: v.replace("{,}", ",") for k, v in re.findall(r"\\newcommand\{\\(\w+)\}\{((?:[^{}]|\{,\})*)\}", tex)}
def table(name):
    rows = []
    for line in (root / f"paper/{name}.tex").read_text().splitlines():
        if re.match(r"L\d &", line):
            rows.append([c.strip().rstrip("\\").strip().replace("{,}", ",") for c in line.split("&")])
    return rows
cols = ["cached", "wire", "wireaes", "keygen", "frodoaes", "frodoshake"]
for r in table("tab_speed"):
    for c, v in zip(cols, r[1:]): num[f"spd_{r[0]}_{c}"] = v
for r in table("tab_ephem"):
    for c, v in zip(["shake", "aes", "frodoaes", "frodoshake"], r[1:]): num[f"eph_{r[0]}_{c}"] = v
out = {"numbers": num, "speed": table("tab_speed"), "ephem": table("tab_ephem"), "params": table("tab_params")}
p = pathlib.Path(__file__).resolve().parent.parent / "docs/assets/data/numbers.json"
p.write_text(json.dumps(out, indent=1)); print(f"wrote {len(num)} numbers and 3 tables to {p}")
