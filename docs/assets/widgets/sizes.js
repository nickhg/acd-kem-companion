// Public key against ciphertext, log-log, for this scheme's parameter sets and the comparators named in the paper.
import { svg, html, numbers } from "./common.js";

export default async function (el) {
  const d = await numbers();
  const num = (s) => +String(s).replace(/,/g, "");
  const pts = [];
  d.params.forEach((r) => {
    if (r[1].startsWith("rd")) return;
    const heur = r[1].startsWith("0");
    pts.push({ label: `${r[0]}${heur ? "" : " proved"}`, pk: num(r[10]), ct: num(r[11]), cls: heur ? "pt" : "pt2", dx: heur ? -8 : 8, dy: heur ? -8 : 16 });
  });
  [["", 9616, 9720], ["", 15632, 15744], ["FrodoKEM-640/976/1344", 21520, 21632], ["HQC-1", 2241, 4433], ["McEliece-348864", 261120, 96]]
    .forEach(([label, pk, ct]) => pts.push({ label, pk, ct, cls: "pt3", dx: 8, dy: -6 }));
  const fig = svg("svg", { viewBox: "0 0 720 380", class: "wfig" }, el);
  const lx = (v) => 70 + ((Math.log10(v) - 3) / 3.2) * 620, ly = (v) => 330 - ((Math.log10(v) - 1.5) / 4.5) * 300;
  for (let e = 3; e <= 6; e++) { svg("line", { x1: lx(10 ** e), y1: 30, x2: lx(10 ** e), y2: 330, class: "grid" }, fig);
    svg("text", { x: lx(10 ** e), y: 350, class: "tlabel" }, fig).textContent = ["1 KB", "10 KB", "100 KB", "1 MB"][e - 3]; }
  for (let e = 2; e <= 6; e++) { svg("line", { x1: 70, y1: ly(10 ** e), x2: 690, y2: ly(10 ** e), class: "grid" }, fig);
    svg("text", { x: 62, y: ly(10 ** e) + 4, class: "tlabel end" }, fig).textContent = ["100 B", "1 KB", "10 KB", "100 KB", "1 MB"][e - 2]; }
  svg("text", { x: 380, y: 372, class: "tlabel" }, fig).textContent = "public key (bytes)";
  svg("text", { x: 14, y: 20, class: "tlabel start" }, fig).textContent = "ciphertext";
  pts.forEach((q) => {
    svg("circle", { cx: lx(q.pk), cy: ly(q.ct), r: 5, class: q.cls }, fig);
    if (q.label) svg("text", { x: lx(q.pk) + q.dx, y: ly(q.ct) + q.dy, class: "tlabel small " + (q.dx < 0 ? "end" : "start") }, fig).textContent = q.label;
  });
  html("p", { class: "wout" }, el, "Teal: this scheme with heuristic key compression; dark teal: with the proved compression; grey: comparators. "
    + "Sizes in bytes from the paper's tables.");
}
