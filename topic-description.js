(function () {
  "use strict";

  const keywords = new Set((
    "abstract as async await break case catch class const continue default delete do else export extends " +
    "finally for from function get if implements import in instanceof interface let new of package private " +
    "protected public return set static super switch this throw try typeof var void while yield " +
    "select distinct from where join left right inner outer on and or not null is group by having order " +
    "limit offset insert into values update set delete create alter drop table primary key foreign references " +
    "union all exists between like case when then else end over partition rows range current row fetch next " +
    "with recursive commit rollback savepoint"
  ).split(" "));
  const types = new Set((
    "array boolean byte char class double float int long short string number bigint object symbol undefined " +
    "void connection datasource preparedstatement resultset statement callablestatement optional list map set " +
    "date timestamp decimal integer varchar"
  ).split(" "));
  const constants = new Set(["false", "null", "true", "undefined", "none"]);
  const codeTokens = /<!--[\s\S]*?-->|<\/?[A-Za-z][^>\r\n]*>|\/\*[\s\S]*?\*\/|\/\/[^\r\n]*|--(?=\s)[^\r\n]*|"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|`(?:\\.|[^`\\])*`|\b\d+(?:\.\d+)?\b|[A-Za-z_$][\w$]*/g;

  window.prettifyCode = function (source, escapeHtml) {
    const code = String(source || "");
    let result = "";
    let cursor = 0;

    for (const match of code.matchAll(codeTokens)) {
      const token = match[0];
      const start = match.index;
      result += escapeHtml(code.slice(cursor, start));
      const lower = token.toLowerCase();
      let tokenClass = "";

      if (/^(?:<!--|\/\*|\/\/|--)/.test(token)) {
        tokenClass = "comment";
      } else if (/^<\/?[A-Za-z]/.test(token)) {
        tokenClass = "tag";
      } else if (/^(?:"|'|`)/.test(token)) {
        tokenClass = "string";
      } else if (/^\d/.test(token)) {
        tokenClass = "number";
      } else if (keywords.has(lower)) {
        tokenClass = "keyword";
      } else if (types.has(lower)) {
        tokenClass = "type";
      } else if (constants.has(lower)) {
        tokenClass = "constant";
      } else if (/^\s*\(/.test(code.slice(start + token.length))) {
        tokenClass = "function";
      }

      result += tokenClass
        ? '<span class="code-token-' + tokenClass + '">' + escapeHtml(token) + "</span>"
        : escapeHtml(token);
      cursor = start + token.length;
    }

    return result + escapeHtml(code.slice(cursor));
  };

  window.renderTopicDescription = function (item, escapeHtml, renderRich) {
    const format = (value) => {
      if (!value) return "";
      return typeof renderRich === "function"
        ? renderRich(value)
        : "<p>" + escapeHtml(value) + "</p>";
    };
    const optionalPart = (title, value, ordered) => {
      if (!value || (Array.isArray(value) && !value.length)) return "";
      const content = Array.isArray(value)
        ? "<" + (ordered ? "ol" : "ul") + ">" +
          value.map((entry) => "<li>" + format(entry) + "</li>").join("") +
          "</" + (ordered ? "ol" : "ul") + ">"
        : format(value);
      return content ? '<div class="description-part"><h4>' + title + "</h4>" + content + "</div>" : "";
    };
    const step = (label, value) =>
      value
        ? '<div class="concept-flow-step"><b>' + label + "</b><span>" + escapeHtml(value) + "</span></div>"
        : "";
    const expandedSections = [
      ["Design intent", item.designIntent],
      ["Core concepts", item.coreConcepts],
      ["Internal working mechanism", item.mechanism],
      ["Architecture and data flow", item.architecture],
      ["Step-by-step execution flow", item.executionSteps, true],
      ["Real-world enterprise use case", item.enterpriseUseCase],
      ["Performance implications", item.performance],
      ["Best practices", item.bestPractices],
      ["Common mistakes and anti-patterns", item.antiPatterns],
      ["Alternatives and trade-offs", item.alternatives],
      ["Testing strategy", item.testing],
      ["Security considerations", item.security],
      ["Architect-level perspective", item.architectPerspective],
    ].map(([title, value, ordered]) => optionalPart(title, value, ordered)).join("");
    const followUps = Array.isArray(item.follow) && item.follow.length
      ? '<div class="description-part"><h4>Further questions to explore</h4><ul>' +
        item.follow.map((question) => "<li>" + format(question) + "</li>").join("") +
        "</ul></div>"
      : "";

    return '<section class="card topic-description"><h3>Description</h3>' +
      '<div class="concept-flow" role="group" aria-label="Concept diagram">' +
      step("Design intent", item.summary) +
      '<span class="concept-flow-arrow" aria-hidden="true">&rarr;</span>' +
      step("Concept", item.title) +
      '<span class="concept-flow-arrow" aria-hidden="true">&rarr;</span>' +
      step("In practice", item.usecase) +
      "</div>" +
      expandedSections +
      '<div class="description-part"><h4>Why it exists and how it works</h4>' + format(item.detail) + "</div>" +
      (item.answer
        ? '<div class="description-part"><h4>Interview answer</h4>' + format(item.answer) + "</div>"
        : "") +
      (item.usecase
        ? '<div class="description-part"><h4>Practical example</h4>' + format(item.usecase) + "</div>"
        : "") +
      (item.code
        ? '<div class="description-part"><h4>Code example</h4><pre><code>' + window.prettifyCode(item.code, escapeHtml) + "</code></pre></div>"
        : "") +
      followUps +
      "</section>";
  };

  window.renderKnowledgeQuestionDescription = function (question, escapeHtml) {
    const text = (value) => value ? "<p>" + escapeHtml(value) + "</p>" : "";
    const part = (title, content) => content
      ? '<div class="description-part"><h4>' + title + "</h4>" + content + "</div>"
      : "";
    const steps = [
      ["Purpose", question.purpose],
      ["Topic", question.topic],
      ["Example context", question.sample],
    ];
    const diagram = steps
      .filter((step) => step[1])
      .map((step, index) =>
        (index ? '<span class="concept-flow-arrow" aria-hidden="true">&rarr;</span>' : "") +
        '<div class="concept-flow-step"><b>' + step[0] + "</b><span>" +
        escapeHtml(step[1]) + "</span></div>"
      )
      .join("");
    const example = text(question.sample) +
      (question.code
        ? "<pre><code>" + window.prettifyCode(question.code, escapeHtml) + "</code></pre>"
        : "") +
      text(question.result);

    return '<section class="detail-section topic-description"><h3>Description</h3>' +
      (diagram
        ? '<div class="concept-flow" role="group" aria-label="Concept diagram">' + diagram + "</div>"
        : "") +
      part("Why it matters and how it works", text(question.purpose) + text(question.explanation)) +
      part("Example and expected effect", example) +
      part("Assumptions and edge cases", text(question.edge)) +
      "</section>";
  };
})();
