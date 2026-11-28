"""Builds PLSQL/plsql_knowledge_hub.html in the SQL V3 style.

Run from anywhere:  python build.py
Reads the question parts and the V3 stylesheet of ../../SQL/sql_knowledge_hub_v3.html.
"""
import json
import os
import re
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)

import part1_beginner, part2_intermediate, part3_advanced  # noqa: E402

OUT = os.path.join(HERE, "..", "plsql_knowledge_hub.html")
SQL_V3 = os.path.join(HERE, "..", "..", "SQL", "sql_knowledge_hub_v3.html")

FIXTURES = {
    "employees": {
        "columns": ["emp_id", "name", "dept_id", "salary", "manager_id", "hire_date"],
        "rows": [
            [101, "Asha", 10, 9000, None, "2019-03-15"],
            [102, "Ravi", 10, 7000, 101, "2020-07-01"],
            [103, "Meena", 20, 6500, 101, "2021-01-10"],
            [104, "John", 20, 4000, 103, "2022-05-20"],
            [105, "Priya", 30, 5500, 101, "2023-02-01"],
            [106, "Kiran", 30, 3000, 105, "2023-09-12"],
        ],
    },
    "departments": {
        "columns": ["dept_id", "dept_name"],
        "rows": [[10, "Engineering"], [20, "Sales"], [30, "Support"], [40, "Finance"]],
    },
    "accounts": {
        "columns": ["acc_no", "balance"],
        "rows": [["A-100", 5000], ["A-200", 1200]],
    },
}

CATEGORY_ORDER = [
    "PL/SQL Fundamentals", "Control Flow", "Cursors & Queries", "Exception Handling",
    "Procedures & Functions", "Records & Collections", "Bulk Processing",
    "Dynamic SQL & REF Cursors", "Transactions & Locking", "Packages", "Triggers",
    "Performance & Tuning", "Security & Design", "Objects, JSON & Utilities",
]


def collect():
    items = []
    for part in (part1_beginner, part2_intermediate, part3_advanced):
        items.extend(part.Q)
    questions = []
    for n, (level, cat, title, purpose, how, code, out, edge, tables) in enumerate(items, 1):
        questions.append({
            "number": n,
            "level": level,
            "category": cat,
            "title": title,
            "purpose": purpose,
            "how": how,
            "code": code.strip("\n"),
            "out": out,
            "edge": edge,
            "tables": [t.strip() for t in tables.split(",") if t.strip()],
        })
    return questions


def stylesheet():
    with open(SQL_V3, encoding="utf-8") as f:
        text = f.read()
    m = re.search(r"<style>(.*?)</style>", text, re.S)
    return m.group(1)


EXTRA_CSS = """
    .output-box{margin:0;padding:14px 16px;border-radius:6px;background:#f3f6fb;border:1px solid #dde5ef;color:#17233b;overflow:auto;font:12.5px/1.65 Consolas,"Cascadia Code",monospace;white-space:pre}
    .detail h2{margin-bottom:6px}
    .detail p{margin:0 0 8px}
    .detail h4{margin:14px 0 6px;font-size:13px;color:#344054}
    .pill{display:inline-block;margin-right:6px;padding:3px 9px;border:1px solid #dce5f2;border-radius:99px;background:#fff;font-size:11px;font-weight:700;color:#5f6b7a}
    .pill.beginner{border-color:#b9d9c0;color:#208052}.pill.intermediate{border-color:#b8cbea;color:#315bd6}.pill.advanced{border-color:#dec7a9;color:#b4631b}
"""

PAGE = r"""<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width,initial-scale=1">
  <title>PL/SQL Interview Notes - V3</title>
  <style>__CSS__</style>
</head>
<body>
  <aside>
    <div class="brand">PL/SQL Notes V3</div>
    <div class="muted"><span id="sideCount"></span> interview questions</div>
    <input id="search" class="search" placeholder="Search question or PL/SQL code">
    <button class="mobile-topics-toggle" onclick="toggleTopics()">Browse questions by topic</button>
    <nav id="nav" class="nav-list"></nav>
  </aside>
  <main>
    <div id="listView">
      <section class="dashboard">
        <div class="welcome">
          <div>
            <h1>PL/SQL Learning Dashboard</h1>
            <p>Oracle PL/SQL interview questions in a structured path: Beginner, Intermediate and Advanced, each with code, sample data and expected output.</p>
          </div>
          <div class="welcome-stats">
            <div class="welcome-stat"><strong id="welcomeCount"></strong><span>questions</span></div>
            <div class="welcome-stat"><strong id="catCount"></strong><span>topics</span></div>
            <div class="welcome-stat"><strong>3</strong><span>levels</span></div>
          </div>
        </div>
      </section>
      <div class="toolbar">
        <h1>All PL/SQL Questions</h1>
        <div class="toolbar-right">
          <span id="count" class="count"></span>
          <div class="view-toggle" role="group" aria-label="View mode">
            <button id="cardView" class="view-btn active" title="Card view" aria-label="Card view" onclick="setView('card')">
              <svg viewBox="0 0 24 24"><rect x="3" y="3" width="8" height="8" rx="1.5"/><rect x="13" y="3" width="8" height="8" rx="1.5"/><rect x="3" y="13" width="8" height="8" rx="1.5"/><rect x="13" y="13" width="8" height="8" rx="1.5"/></svg>
            </button>
            <button id="listViewBtn" class="view-btn" title="List view" aria-label="List view" onclick="setView('list')">
              <svg viewBox="0 0 24 24"><path d="M8 5h13M8 12h13M8 19h13"/><circle cx="4" cy="5" r="1"/><circle cx="4" cy="12" r="1"/><circle cx="4" cy="19" r="1"/></svg>
            </button>
          </div>
        </div>
      </div>
      <div id="cards" class="cards"></div>
    </div>
    <article id="detail" class="detail"></article>
  </main>
  <script>
    const questions = __QUESTIONS__;
    const fixtures = __FIXTURES__;
    const LEVELS = [
      ["Beginner", "beginner"],
      ["Intermediate", "intermediate"],
      ["Advanced", "advanced"]
    ];
    const cardContainer = document.getElementById("cards");
    const search = document.getElementById("search");
    const nav = document.getElementById("nav");
    let viewMode = "card";

    function escapeHtml(v) {
      return String(v).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
    }

    function tableHtml(name) {
      const f = fixtures[name];
      if (!f) return "";
      const head = f.columns.map((c) => "<th>" + escapeHtml(c) + "</th>").join("");
      const body = f.rows.map((r) =>
        "<tr>" + r.map((v) => "<td>" + escapeHtml(v === null ? "NULL" : v) + "</td>").join("") + "</tr>").join("");
      return "<h4>" + escapeHtml(name) + "</h4>" +
        '<div class="table-wrap"><table class="table"><thead><tr>' + head + "</tr></thead><tbody>" + body + "</tbody></table></div>";
    }

    function openQuestion(number) {
      const q = questions.find((x) => x.number === number);
      if (!q) return;
      document.getElementById("listView").style.display = "none";
      const sample = q.tables.length
        ? "<p>Illustrative rows used by this example (not production data):</p>" + q.tables.map(tableHtml).join("")
        : "<p>This example is self-contained and does not read a table.</p>";
      const css = q.level.toLowerCase();
      document.getElementById("detail").innerHTML =
        '<button class="back" onclick="showList()">&larr; All questions</button>' +
        "<section><h2>" + escapeHtml(q.title) + "</h2>" +
        '<div class="meta"><span class="pill ' + css + '">' + q.level + '</span><span class="pill">' +
        escapeHtml(q.category) + '</span><span class="pill">Question ' + String(q.number).padStart(3, "0") + "</span></div></section>" +
        "<section><h3>Explanation</h3>" +
        "<p><b>Purpose:</b> " + escapeHtml(q.purpose) + "</p>" +
        "<p><b>How it works:</b> " + escapeHtml(q.how) + "</p></section>" +
        "<section><h3>Sample data</h3>" + sample + "</section>" +
        "<section><h3>PL/SQL code</h3><pre>" + escapeHtml(q.code) + "</pre></section>" +
        '<section><h3>Expected output</h3><div class="output-box">' + escapeHtml(q.out) + "</div></section>" +
        "<section><h3>Edge cases and notes</h3><p>" + escapeHtml(q.edge) + "</p></section>";
      document.getElementById("detail").classList.add("active");
      window.scrollTo(0, 0);
    }

    function showList() {
      document.getElementById("detail").classList.remove("active");
      document.getElementById("listView").style.display = "block";
    }

    function setView(mode) {
      viewMode = mode;
      document.getElementById("cardView").classList.toggle("active", mode === "card");
      document.getElementById("listViewBtn").classList.toggle("active", mode === "list");
      filterQuestions();
    }

    function matches(q, term) {
      return !term || (q.title + " " + q.category + " " + q.code + " " + q.purpose).toLowerCase().includes(term);
    }

    function renderQuestions(filtered) {
      cardContainer.innerHTML = LEVELS.map(([name, css]) => {
        const items = filtered.filter((q) => q.level === name);
        if (!items.length) return "";
        return '<section class="level-section ' + css + '">' +
          '<header class="level-heading"><h2>' + name + '</h2><span>' + items.length + ' questions</span></header>' +
          '<div class="cards ' + (viewMode === "list" ? "list-view" : "") + '">' + items.map((q) =>
            '<article class="card" onclick="openQuestion(' + q.number + ')">' +
              '<span class="qno">Question ' + String(q.number).padStart(3, "0") + '</span>' +
              '<h3>' + escapeHtml(q.title) + '</h3>' +
              '<div class="card-footer"><span>' + escapeHtml(q.category) + '</span><b>' + name + '</b></div>' +
            '</article>').join("") + '</div></section>';
      }).join("") || '<p class="muted">No questions match your search.</p>';
    }

    function renderNav(filtered) {
      const groups = {};
      filtered.forEach((q) => { (groups[q.category] = groups[q.category] || []).push(q); });
      nav.innerHTML = '<button class="all-button" onclick="showAllQuestions()">All questions (' + filtered.length + ')</button>' +
        '<div class="tree-actions">' +
          '<button class="tree-action" onclick="setTreeState(true)">Expand all</button>' +
          '<button class="tree-action" onclick="setTreeState(false)">Collapse all</button>' +
        '</div>' +
        Object.entries(groups).map(([cat, items]) =>
          '<details class="tree-root"><summary>' + escapeHtml(cat) + ' (' + items.length + ')</summary>' +
          '<div class="tree-child">' + items.map((q) =>
            '<button class="tree-button" onclick="openQuestion(' + q.number + ')">' + q.number + '. ' + escapeHtml(q.title) + '</button>'
          ).join("") + '</div></details>').join("");
    }

    function filterQuestions() {
      const term = search.value.toLowerCase().trim();
      const filtered = questions.filter((q) => matches(q, term));
      renderQuestions(filtered);
      renderNav(filtered);
      document.getElementById("count").textContent = filtered.length + " questions";
    }

    function showAllQuestions() {
      search.value = "";
      showList();
      filterQuestions();
      window.scrollTo(0, 0);
    }

    function setTreeState(open) {
      document.querySelectorAll(".tree-root").forEach((d) => { d.open = open; });
    }

    function toggleTopics() {
      nav.classList.toggle("mobile-open");
    }

    search.addEventListener("input", () => { showList(); filterQuestions(); });
    document.getElementById("sideCount").textContent = questions.length;
    document.getElementById("welcomeCount").textContent = questions.length;
    document.getElementById("catCount").textContent = new Set(questions.map((q) => q.category)).size;
    filterQuestions();
  </script>
</body>
</html>
"""


def main():
    questions = collect()
    cats = {q["category"] for q in questions}
    unknown = cats - set(CATEGORY_ORDER)
    if unknown:
        raise SystemExit("Unknown categories: %s" % unknown)
    for q in questions:
        for t in q["tables"]:
            if t not in FIXTURES:
                raise SystemExit("Question %d uses unknown table %s" % (q["number"], t))

    def js(obj):
        return json.dumps(obj, ensure_ascii=False).replace("</", "<\\/")

    page = (PAGE.replace("__CSS__", stylesheet() + EXTRA_CSS)
                .replace("__QUESTIONS__", js(questions))
                .replace("__FIXTURES__", js(FIXTURES)))
    with open(OUT, "w", encoding="utf-8", newline="\n") as f:
        f.write(page)
    by_level = {}
    for q in questions:
        by_level[q["level"]] = by_level.get(q["level"], 0) + 1
    print("Wrote", os.path.normpath(OUT), len(questions), "questions", by_level, len(cats), "categories")


if __name__ == "__main__":
    main()
