"""Add a left-menu 'Topics' item (category cards) to every architect interview page. Idempotent."""
import subprocess
from pathlib import Path
ROOT = Path(__file__).parent
files = [f for f in subprocess.check_output(["git","ls-files","*architect_interview_questions.html","JS/javascript_ui_architect_tree.html"],cwd=ROOT,text=True).split() ]
CSS = """.menu-topics{display:flex;align-items:center;gap:8px;width:100%;margin-top:8px;padding:8px 10px;border:1px solid var(--brand);border-radius:8px;background:#e8f1fb;color:var(--brand);font-size:13px;font-weight:800;cursor:pointer;text-align:left}
.menu-topics:hover,.menu-topics.on{background:var(--brand);color:#fff}
.tcard{background:#fff;border:1px solid var(--line);border-top:4px solid var(--brand);border-radius:12px;padding:14px 16px;display:flex;flex-direction:column}
.tcard h3{margin:0 0 2px;font-size:15px;cursor:pointer;color:var(--ink)}
.tcard h3:hover{color:var(--brand)}
.tcard .cnt{color:var(--muted);font-size:12px;margin-bottom:8px}
.tcard ol{margin:0;padding-left:22px;font-size:12.5px;color:#344054}
.tcard li{padding:2px 0;cursor:pointer}
.tcard li:hover{color:var(--brand);text-decoration:underline}
.tgrid{display:grid;grid-template-columns:repeat(auto-fill,minmax(320px,1fr));gap:14px;align-items:start}
"""
BTN = '<button class="menu-topics" id="menuTopics" onclick="showTopics()">&#9638; Topics <span style="margin-left:auto;font-weight:600;opacity:.8">cards by category</span></button>\n    '
JS = """
function showTopics() {
  current = null;
  search.value = "";
  renderNav();
  document.getElementById("menuTopics").classList.add("on");
  main.innerHTML = "<h1>Topics</h1>" +
    '<p class="lead">' + sections.length + " categories &middot; " + flat.length + " topics. Each card is a category; click a topic to open it.</p>" +
    '<div class="tgrid">' + sections.map(s =>
      '<div class="tcard"><h3 onclick="openSection(' + s.id + ')">' + s.id + ". " + esc(s.title) + '</h3><div class="cnt">' + s.items.length + " topics</div><ol>" +
      s.items.map(i => '<li value="' + i.n + '" onclick="openTopic(' + i.n + ')">' + esc(i.title) + "</li>").join("") + "</ol></div>").join("") + "</div>";
  window.scrollTo(0, 0);
}
"""
done = 0
for rel in files:
    p = ROOT / rel; s = p.read_text(encoding="utf-8")
    if "showTopics" in s: continue
    assert s.count("</style>") == 1 and s.count('<button class="mtoggle"') == 1 and s.count("function showHome()") == 1, rel
    s = s.replace("</style>", CSS + "</style>", 1)
    s = s.replace('<button class="mtoggle"', BTN + '<button class="mtoggle"', 1)
    s = s.replace("function showHome() {", JS + "\nfunction showHome() {", 1)
    # clear active state when leaving Topics view
    s = s.replace("function showHome() {\n  current = null;", 'function showHome() {\n  const mt = document.getElementById("menuTopics"); if (mt) mt.classList.remove("on");\n  current = null;', 1)
    for fn in ("openSection(id) {", "openTopic(n) {"):
        assert ("function " + fn) in s, (rel, fn)
        s = s.replace("function " + fn, "function " + fn + '\n  document.getElementById("menuTopics").classList.remove("on");', 1)
    p.write_text(s, encoding="utf-8", newline="")
    done += 1
print("updated", done, "of", len(files))
