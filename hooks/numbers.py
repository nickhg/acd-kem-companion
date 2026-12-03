"""Replace {{name}} in page Markdown with the paper's generated number of that name (docs/assets/data/numbers.json,
exported from paper/numbers.tex by scripts/export_numbers.py). An unknown name fails the build."""
import json, pathlib, re
from mkdocs.exceptions import PluginError

_numbers = {}

def on_config(config):
    global _numbers
    _numbers = json.loads((pathlib.Path(config["docs_dir"]) / "assets/data/numbers.json").read_text())["numbers"]

def on_page_markdown(markdown, page, config, files):
    def rep(m):
        k = m.group(1)
        if k not in _numbers:
            raise PluginError(f"unknown number {{{{{k}}}}} in {page.file.src_path}")
        return _numbers[k]
    return re.sub(r"\{\{\s*(\w+)\s*\}\}", rep, markdown)
