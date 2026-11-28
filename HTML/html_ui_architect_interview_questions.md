# HTML – Senior UI Architect Interview Questions
## 15+ Years Experience | Questions Only

## 1. HTML Foundations & Document Structure
1. How does HTML differ from a programming language?
2. What is the role of HTML in the browser rendering pipeline?
3. What makes an HTML document valid and well-structured?
4. Explain the purpose of `<!DOCTYPE html>`.
5. What happens when a browser encounters malformed HTML?
6. How does the HTML parser construct the DOM?
7. What are the differences between HTML, XHTML, and XML?
8. What are void elements, and how are they handled?
9. What is the difference between an element, tag, and attribute?
10. How do you establish a consistent HTML coding standard across teams?

## 2. Semantic HTML & Document Meaning
11. What is semantic HTML, and why is it important?
12. How do `header`, `footer`, `main`, `nav`, `section`, and `article` differ?
13. When should you use `section` versus `div`?
14. What is the purpose of heading hierarchy?
15. How should headings be structured in a large enterprise page?
16. What are the implications of using headings solely for styling?
17. How do semantic elements improve accessibility?
18. How do semantic elements help search engines understand content?
19. What are landmark elements?
20. How would you review semantic quality in a large application?

## 3. HTML Forms & Input Architecture
21. How does the HTML form submission process work?
22. What are the differences between GET and POST form submission?
23. How do form controls participate in form submission?
24. What is the purpose of the `name` attribute?
25. What is the difference between `name` and `id`?
26. How does the `label` element associate with form controls?
27. What are the different HTML input types?
28. How do native form validation attributes work?
29. What are `required`, `pattern`, `min`, `max`, and `step`?
30. What are the limitations of native HTML validation?

## 4. Advanced Forms & Data Entry
31. How do `fieldset` and `legend` improve form structure?
32. How do you group radio buttons correctly?
33. What is the difference between radio buttons and checkboxes?
34. How does the `autocomplete` attribute work?
35. How do you design accessible error messages for form fields?
36. What is the purpose of `inputmode`?
37. How do `readonly` and `disabled` differ?
38. How does the `required` attribute interact with disabled controls?
39. What are the constraints of HTML form controls when building dynamic forms?
40. How would you architect a reusable enterprise form system using native HTML semantics?

## 5. Accessibility & Inclusive HTML
41. What is the relationship between HTML semantics and accessibility?
42. What is the accessible name of an element?
43. How do browsers and assistive technologies determine accessible names?
44. When should you use native HTML elements instead of ARIA?
45. What is the first rule of ARIA?
46. What are the risks of using ARIA incorrectly?
47. How do you make a page accessible using only a keyboard?
48. How should skip links be implemented?
49. How do you handle focus order in HTML?
50. What is the difference between tab order and DOM order?

## 6. ARIA & Accessibility Patterns
51. What is ARIA, and when is it necessary?
52. How do `aria-label` and `aria-labelledby` differ?
53. What is `aria-describedby` used for?
54. How do `aria-hidden` and hidden content differ?
55. How do you implement an accessible tab interface?
56. How do you structure an accessible menu?
57. What accessibility requirements apply to dialogs?
58. How do you design accessible tables?
59. How do you implement live regions for dynamic status messages?
60. How would you audit ARIA usage across an enterprise component library?

## 7. HTML Tables & Structured Data
61. When should you use an HTML table?
62. Why should tables not be used for page layout?
63. What are `thead`, `tbody`, and `tfoot`?
64. What is the role of `th` and `td`?
65. How do `scope`, `colspan`, and `rowspan` work?
66. How do you associate complex table headers with data cells?
67. How do you make data tables accessible?
68. How should tables be handled on small screens?
69. What are the accessibility risks of interactive tables?
70. How would you design a semantic table structure for a large enterprise data grid?

## 8. Media, Images & Responsive Content
71. How do `img`, `picture`, and `source` differ?
72. What is the purpose of the `alt` attribute?
73. How do you decide between meaningful and decorative images?
74. What is responsive image delivery?
75. How do `srcset` and `sizes` work?
76. What is the purpose of the `picture` element?
77. How do you prevent layout shifts caused by images?
78. How do audio and video elements work?
79. How do captions, transcripts, and subtitles improve accessibility?
80. How would you design responsive media delivery for an enterprise web platform?

## 9. HTML Metadata, SEO & Head Management
81. What is the purpose of the `head` element?
82. How do title and meta description influence search presentation?
83. What is the role of canonical metadata?
84. How do robots metadata and robots.txt differ?
85. What is the purpose of Open Graph metadata?
86. How does structured data relate to HTML?
87. What are the implications of duplicate page titles?
88. How do you manage metadata for dynamically rendered routes?
89. What are the SEO implications of client-side rendering?
90. How would you establish metadata governance for a large web application?

## 10. Browser Parsing, DOM & Rendering
91. How does the browser parse HTML?
92. What is the DOM tree?
93. How does HTML parsing interact with CSS and JavaScript?
94. What are parser-blocking scripts?
95. What are the differences between `async` and `defer`?
96. How does script loading affect page rendering?
97. What is speculative parsing?
98. How do malformed or deeply nested HTML structures affect browser behavior?
99. What is the relationship between DOM structure and accessibility tree?
100. How would you optimize HTML structure for faster browser rendering?

## 11. HTML Attributes & APIs
101. What are global HTML attributes?
102. How do `data-*` attributes work?
103. What is the purpose of the `contenteditable` attribute?
104. How does the `draggable` attribute work?
105. How do `hidden`, `inert`, and CSS visibility differ conceptually?
106. What is the purpose of the `dir` attribute?
107. How does the `lang` attribute affect accessibility?
108. How does the `translate` attribute work?
109. How do you safely use custom data attributes?
110. How would you establish standards for HTML attribute usage?

## 12. HTML Security
111. What HTML-related attack surfaces exist in web applications?
112. What are the security risks of inserting untrusted HTML?
113. What is the relationship between HTML and XSS?
114. What are the risks of unsafe URL attributes?
115. How do you safely handle user-generated HTML?
116. What is the purpose of the `rel` attribute on links?
117. What are the security considerations when opening links in new tabs?
118. How does CSP help mitigate HTML-related security risks?
119. What are the risks of embedding third-party content with `iframe`?
120. How would you establish HTML security guidelines for frontend teams?

## 13. Links, Navigation & Embedded Content
121. How does the anchor element work?
122. What is the difference between a link and a button?
123. Why should buttons not be replaced with links, or vice versa, without considering semantics?
124. How do fragment identifiers work?
125. How do target attributes affect navigation?
126. What is the purpose of `iframe`?
127. How do iframe sandbox attributes work?
128. How do you provide accessible iframe titles?
129. What are the trade-offs of embedding external content?
130. How would you architect safe and accessible embedded content?

## 14. HTML Standards, Validation & Compatibility
131. How do HTML standards evolve?
132. How do you use HTML validation tools?
133. What is the impact of invalid markup?
134. How do you handle browser compatibility issues?
135. What are progressive enhancement and graceful degradation?
136. How do you evaluate browser support for an HTML feature?
137. How do you avoid relying on undocumented browser behavior?
138. How do custom elements relate to HTML?
139. What are the responsibilities of a design system regarding HTML standards?
140. How would you enforce HTML quality in CI?

## 15. Web Components & HTML Integration
141. What are Web Components?
142. What are custom elements?
143. What is the Shadow DOM?
144. How does slot-based composition work?
145. How do HTML custom elements integrate with React or Angular?
146. What are the advantages and limitations of Web Components?
147. How does encapsulation work with Shadow DOM?
148. How do custom elements affect accessibility?
149. How do you version and distribute Web Components?
150. When would you choose Web Components over framework-specific components?

## 16. Performance & HTML Architecture
151. How does HTML structure affect perceived performance?
152. How do you optimize critical HTML delivery?
153. What is the critical rendering path?
154. How do preload, prefetch, and preconnect differ?
155. How does lazy loading work for images and iframes?
156. How do you avoid excessive DOM size?
157. How does DOM size affect rendering and memory?
158. How do you prioritize content in the initial HTML?
159. What are the trade-offs of server-rendered HTML and client-rendered HTML?
160. How would you conduct an HTML performance review?

## 17. Enterprise Standards & Governance
161. How would you define HTML standards for a large engineering organization?
162. How do you enforce semantic HTML across multiple teams?
163. How do you define accessibility acceptance criteria for HTML?
164. How do you review markup in architecture reviews?
165. How do you prevent shared components from producing invalid or inaccessible markup?
166. How do you manage HTML standards in legacy applications?
167. How do you plan incremental semantic improvements without disrupting functionality?
168. How do you train developers on semantic HTML and accessibility?
169. How do you measure HTML quality across applications?
170. How do you establish long-term HTML governance?

## 18. Real-World Architect Scenarios
171. How would you redesign the HTML structure of a legacy enterprise application with thousands of pages?
172. How would you audit an application where screen readers struggle to navigate?
173. How would you design semantic HTML for a complex ERP dashboard?
174. How would you make a large dynamic form accessible without changing its business logic?
175. How would you address a page with excessive DOM nodes and poor performance?
176. How would you design a responsive, accessible data table with complex headers?
177. How would you improve SEO and metadata in a React application that renders most content client-side?
178. How would you standardize HTML across React, Angular, and Web Component applications?
179. How would you migrate non-semantic legacy markup incrementally?
180. How would you establish HTML architecture and quality practices that remain sustainable for 10+ years?

## 19. Architecture Review & Practical Exercises
181. Given a page composed entirely of nested `div` elements, how would you redesign its semantics?
182. Review a form with unlabeled inputs, missing validation feedback, and keyboard traps. What would you change?
183. Review a data table that uses visual styling instead of semantic headers. How would you correct it?
184. Design a semantic page structure for an enterprise application shell with navigation, breadcrumbs, main content, and contextual panels.
185. Design accessible markup for a modal confirmation workflow.
186. Design an HTML structure for a dashboard containing summary cards, charts, filters, and a data table.
187. How would you make a content-heavy page navigable using landmarks and heading structure?
188. How would you review third-party HTML content for accessibility and security?
189. How would you build an HTML checklist for code reviews and automated quality gates?
190. What HTML architectural decisions would you document in an enterprise frontend architecture decision record?
