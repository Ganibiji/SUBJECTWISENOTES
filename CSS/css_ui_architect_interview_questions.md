# CSS – Senior UI Architect Interview Questions
## 15+ Years Experience | Questions Only

## 1. CSS Fundamentals & Cascade
1. How does the CSS cascade determine which declaration wins?
2. Explain origin, importance, cascade layers, specificity, and source order.
3. How do inheritance and initial values work?
4. What is the difference between inherited and non-inherited properties?
5. How do shorthand and longhand properties interact?
6. What is the difference between `initial`, `inherit`, `unset`, and `revert`?
7. How does specificity work, and how should teams avoid specificity wars?
8. How do inline styles affect the cascade?
9. How do CSS custom properties participate in inheritance and the cascade?
10. How would you establish cascade governance for a large codebase?

## 2. Selectors & Selector Architecture
11. Explain element, class, ID, attribute, pseudo-class, and pseudo-element selectors.
12. How do combinators work?
13. How do `:nth-child()` and `:nth-of-type()` differ?
14. How do `:not()`, `:is()`, and `:where()` differ?
15. How does `:has()` work, and what are its use cases?
16. What are selector specificity implications of `:is()` and `:not()`?
17. How do you avoid brittle selectors?
18. What are the architectural risks of deeply nested selectors?
19. How do you design selectors for reusable components?
20. How would you enforce selector conventions across teams?

## 3. Layout – Box Model & Flow
21. Explain the CSS box model.
22. What is the difference between content-box and border-box?
23. How do margin collapsing rules work?
24. How does normal document flow work?
25. What is the difference between block, inline, and inline-block?
26. How do intrinsic dimensions affect layout?
27. How do min-content, max-content, and fit-content sizing work?
28. What is the role of `min-width` and `min-height` in responsive layouts?
29. How do overflow properties affect layout and scrolling?
30. How would you diagnose unexpected layout behavior?

## 4. Flexbox
31. How does Flexbox solve layout problems?
32. Explain main axis and cross axis.
33. What are `flex-grow`, `flex-shrink`, and `flex-basis`?
34. How does `justify-content` differ from `align-items`?
35. What is the role of `align-content`?
36. How does wrapping work in Flexbox?
37. Why can flex items overflow unexpectedly?
38. What is the significance of `min-width: 0` for flex children?
39. When should Flexbox be preferred over Grid?
40. How would you design a flexible application shell using Flexbox?

## 5. CSS Grid
41. How does CSS Grid differ from Flexbox?
42. Explain grid tracks, lines, areas, and cells.
43. How do `fr`, `minmax()`, and auto sizing work?
44. What is the difference between auto-fit and auto-fill?
45. How does implicit grid placement work?
46. How do grid template areas improve maintainability?
47. How do nested grids and subgrid work?
48. How do you design responsive grids without many media queries?
49. What are common Grid layout pitfalls?
50. How would you design an enterprise dashboard layout using Grid?

## 6. Responsive Design & Adaptation
51. What is responsive web design?
52. How do mobile-first and desktop-first approaches differ?
53. How do media queries work?
54. How do you choose breakpoints?
55. What are container queries?
56. How do container queries differ from media queries?
57. How do fluid typography and `clamp()` work?
58. How do you handle responsive navigation?
59. How do you design responsive tables and complex data layouts?
60. How would you architect responsive behavior for a component library?

## 7. CSS Architecture & Maintainability
61. How would you architect CSS for a large enterprise application?
62. What are the trade-offs of BEM, utility-first, CSS Modules, and component-scoped styles?
63. What is CSS-in-JS, and what are its trade-offs?
64. How do Sass/SCSS and native CSS features complement each other?
65. How do you organize styles by feature, component, and global scope?
66. How do you prevent global styles from leaking?
67. How do you manage legacy CSS safely?
68. How do you define naming conventions?
69. How do you prevent duplicate and conflicting styles?
70. How would you establish a scalable CSS architecture across multiple teams?

## 8. Design Systems & Design Tokens
71. What is a design system, and what role does CSS play in it?
72. How do you define and organize design tokens?
73. How do semantic tokens differ from primitive tokens?
74. How do you implement light and dark themes?
75. How do you support multiple brand themes?
76. How do CSS custom properties support theming?
77. How do you design tokens for spacing, typography, color, borders, and elevation?
78. How do you manage token versioning and backward compatibility?
79. How do you enforce token usage instead of hard-coded values?
80. How would you architect a CSS design system used by multiple applications?

## 9. CSS Custom Properties & Modern CSS
81. How do CSS custom properties differ from Sass variables?
82. How do custom properties inherit and resolve at runtime?
83. How does the `var()` fallback mechanism work?
84. What is the `@property` rule?
85. How do custom properties enable dynamic themes?
86. How do CSS functions such as `calc()`, `min()`, `max()`, and `clamp()` work?
87. How do logical properties work?
88. How do logical properties support internationalization and RTL?
89. How do modern CSS features reduce JavaScript-based layout logic?
90. How would you use modern CSS while maintaining compatibility?

## 10. Typography & Visual Systems
91. How do you architect typography scales?
92. What are relative, absolute, and viewport-based units?
93. How do `rem`, `em`, `px`, `vw`, and `vh` differ?
94. How do variable fonts work?
95. How do you optimize font loading?
96. What are the performance implications of custom fonts?
97. How do line-height and font metrics affect layout?
98. How do you design accessible text sizing?
99. How do you implement fluid typography?
100. How would you establish typography standards in a design system?

## 11. Positioning, Stacking & Layering
101. Explain static, relative, absolute, fixed, and sticky positioning.
102. How does an element establish its containing block?
103. How does sticky positioning work?
104. Why can sticky positioning fail?
105. What is a stacking context?
106. How do stacking contexts affect `z-index`?
107. What properties create stacking contexts?
108. How do you architect overlays, dialogs, menus, tooltips, and popovers?
109. How do you manage a consistent z-index scale?
110. How would you diagnose a complex layering issue?

## 12. Animation, Transitions & Motion
111. How do CSS transitions work?
112. How do CSS keyframe animations work?
113. What is the difference between transitions and animations?
114. Which properties are generally better to animate for performance?
115. Why can animating layout properties be expensive?
116. How do transform and opacity animation affect rendering?
117. How do you implement reduced-motion support?
118. How do you design animation standards for enterprise applications?
119. How do you avoid animation conflicts and excessive motion?
120. How would you architect reusable motion patterns?

## 13. CSS Performance & Rendering
121. How does CSS participate in the browser rendering pipeline?
122. What are style recalculation, layout, paint, and compositing?
123. How can CSS trigger layout thrashing?
124. What is the impact of large DOM trees and complex selectors?
125. How do you optimize CSS delivery?
126. How do unused CSS and large stylesheets affect performance?
127. What are critical CSS and CSS code splitting?
128. How do containment properties work?
129. How do you use performance tools to diagnose CSS issues?
130. How would you establish CSS performance budgets?

## 14. Accessibility & CSS
131. How can CSS accidentally make content inaccessible?
132. What are the accessibility risks of using `display: none`?
133. How do visibility, opacity, and off-screen positioning affect accessibility?
134. How do you design visible focus indicators?
135. How do you support keyboard navigation visually?
136. How do color contrast requirements affect CSS architecture?
137. How do you support high-contrast or forced-colors modes?
138. How do you handle reduced motion?
139. How do you avoid conveying information using color alone?
140. How would you enforce accessibility standards in a CSS component library?

## 15. CSS Security & Isolation
141. What security considerations exist in CSS?
142. Can CSS expose sensitive information, and under what circumstances?
143. What are risks of loading stylesheets from third-party sources?
144. How do CSP policies affect CSS?
145. How do you prevent style injection?
146. What are the risks of dynamic style generation?
147. How do you safely handle user-controlled values in CSS?
148. How do Shadow DOM styles provide encapsulation?
149. What are the trade-offs of CSS isolation strategies?
150. How would you establish CSS security standards?

## 16. Sass, CSS Modules & Tooling
151. How do Sass variables, mixins, functions, and maps work?
152. When should mixins be avoided?
153. What are the risks of deep Sass nesting?
154. How do Sass and native CSS nesting differ?
155. How do CSS Modules work?
156. How do PostCSS and CSS preprocessors differ?
157. How do linting and formatting tools improve CSS quality?
158. How do you configure CSS tooling in Vite?
159. How do you manage CSS builds in a monorepo?
160. How would you evaluate CSS tooling for an enterprise platform?

## 17. Cross-Browser, RTL & Internationalization
161. How do you handle browser-specific CSS behavior?
162. How do you test CSS across browsers and devices?
163. How do you design layouts for right-to-left languages?
164. What are logical properties, and why are they important for RTL?
165. How do you handle localization-driven content length?
166. How do you avoid layouts that break with translated text?
167. How do you support zoom and reflow?
168. How do you handle responsive layouts in embedded or constrained contexts?
169. How do you manage CSS compatibility and fallbacks?
170. How would you establish cross-browser CSS standards?

## 18. CSS Architecture Leadership & Governance
171. How do you define CSS architectural standards for multiple teams?
172. How do you evaluate CSS architecture trade-offs?
173. How do you prevent design systems from becoming rigid or overly generic?
174. How do you manage CSS technical debt?
175. How do you review CSS changes at architecture level?
176. How do you enforce design tokens and component boundaries?
177. How do you mentor developers in advanced CSS?
178. How do you measure CSS maintainability and quality?
179. How do you manage breaking changes in shared styles?
180. How do you establish governance for a shared CSS platform?

## 19. Real-World Architect Scenarios
181. How would you redesign CSS architecture in a legacy application with thousands of styles?
182. How would you diagnose an application with inconsistent spacing, typography, and colors?
183. How would you build a themeable enterprise component library using SCSS and CSS custom properties?
184. How would you implement a responsive application shell with a collapsible sidebar and complex content area?
185. How would you fix a page where sticky headers, dropdowns, dialogs, and tooltips conflict?
186. How would you optimize a page with excessive layout shifts and expensive rendering?
187. How would you support light, dark, and multiple brand themes without duplicating styles?
188. How would you migrate from globally scoped CSS to component-scoped architecture?
189. How would you standardize CSS across React, Angular, and Web Component applications?
190. How would you design CSS architecture that remains maintainable for 10+ years?

## 20. Practical CSS Architecture Review Questions
191. How would you review a stylesheet containing deeply nested selectors and excessive specificity?
192. How would you redesign a layout that uses absolute positioning for most page elements?
193. How would you replace a collection of hard-coded colors and spacing values with design tokens?
194. How would you design a responsive card, form, and table system using Grid, Flexbox, and container queries?
195. How would you audit a component library for accessibility, performance, and style isolation?
196. How would you prevent theme overrides from breaking shared components?
197. How would you design a layering strategy for a large application with many overlay types?
198. How would you create CSS standards and automated checks for code review?
199. What CSS architecture decisions would you document in an Architecture Decision Record?
200. How would you balance native CSS capabilities, SCSS abstractions, and component-level styling in an enterprise application?
