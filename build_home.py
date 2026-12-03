"""Generate index.html: home page (category card view) + all-topics dashboard.
Run from the NOTES folder:  python build_home.py
"""
import json, re
from pathlib import Path

ROOT = Path(__file__).parent
CATS = [
 ("Frontend", "#0f6cbd", ["HTML","CSS","SCSS","JS","TYPESCRIPT","ANGULAR","REACT","UI"]),
 ("Backend", "#1f8a5b", ["JAVA","SPRING","NODEJS","BACKEND","MICROSERVICES"]),
 ("Databases & Persistence", "#b4631b", ["DATABASE","SQL","PLSQL","JDBC","JPA","HIBERNATE","HIBERNATE_JPA","MONGODB","REDIS"]),
 ("Architecture & Design", "#7a4fd1", ["SOFTWARE_ARCHITECTURE","ARCHITECTURALPATTERNS","DESIGNPATTERNS","SOLIDPRINCIPLES","SYSTEM_DESIGN"]),
 ("CS Fundamentals", "#c2410c", ["ALGORITHMS","DATASTRUCTURES"]),
 ("DevOps", "#0e7490", ["DEVOPS"]),
 ("AI & GenAI", "#be185d", ["AI","GENAI"]),
]
NAMES = {"JS":"JavaScript","TYPESCRIPT":"TypeScript","UI":"UI","HTML":"HTML","CSS":"CSS","SCSS":"SCSS","NODEJS":"Node.js",
 "JAVA":"Core Java","SPRING":"Spring Framework","BACKEND":"Backend","MICROSERVICES":"Microservices","DATABASE":"Database",
 "SQL":"SQL","PLSQL":"PL/SQL","JDBC":"JDBC","JPA":"JPA","HIBERNATE":"Hibernate","HIBERNATE_JPA":"Hibernate & JPA","MONGODB":"MongoDB",
 "REDIS":"Redis","SOFTWARE_ARCHITECTURE":"Software Architecture","ARCHITECTURALPATTERNS":"Architectural Patterns",
 "DESIGNPATTERNS":"Design Patterns","SOLIDPRINCIPLES":"SOLID Principles","SYSTEM_DESIGN":"System Design","ALGORITHMS":"Algorithms",
 "DATASTRUCTURES":"Data Structures","DEVOPS":"DevOps","AI":"AI","GENAI":"Generative AI","ANGULAR":"Angular","REACT":"React"}

def rel(p): return p.relative_to(ROOT).as_posix()

topics = []
for cat, color, folders in CATS:
    for f in folders:
        d = ROOT / f
        if not d.is_dir(): continue
        htmls = sorted(d.glob("*.html")); mds = sorted(d.glob("*.md"))
        hub = next((h for h in htmls if "knowledge_hub" in h.name), None)
        qs = [h for h in htmls if "knowledge_hub" not in h.name]
        main = next((h for h in qs if "interview_questions" in h.name), qs[0] if qs else None)
        links = []
        if main: links.append(("Architect guide", rel(main)))
        for h in qs:
            if h is not main: links.append((h.stem.split("_architect")[-1].strip("_").title() or "Guide", rel(h)))
        if hub: links.append(("Knowledge hub", rel(hub)))
        for lh in sorted((d / "lab").glob("*.html")) if (d / "lab").is_dir() else []:
            links.append(("Lab: " + lh.stem.replace("_", " ").title(), rel(lh)))
        for vh in sorted((d / "VERSION_TOPICS").glob("*.html")) if (d / "VERSION_TOPICS").is_dir() else []:
            links.append(("Version-wise learning hub", rel(vh)))
        sections, total = [], 0
        if mds:
            cur = None
            for line in mds[0].read_text(encoding="utf-8").splitlines():
                if line.startswith("## "):
                    cur = {"t": line[3:].strip(), "n": 0, "q": []}; sections.append(cur)
                elif re.match(r"\d+\.\s", line) and cur:
                    cur["n"] += 1; total += 1; cur["q"].append(re.sub(r"^\d+\.\s*", "", line).strip())
        topics.append({"cat": cat, "color": color, "id": f, "name": NAMES.get(f, f.title()),
                       "total": total, "sections": sections, "links": links,
                       "href": links[0][1] if links else "#"})

html = (ROOT / "_home_template.html").read_text(encoding="utf-8").replace(
    "/*DATA*/[]", json.dumps(topics, ensure_ascii=False))
(ROOT / "index.html").write_text(html, encoding="utf-8")
print(len(topics), "topics,", sum(t["total"] for t in topics), "questions,", sum(len(t["sections"]) for t in topics), "sections")
