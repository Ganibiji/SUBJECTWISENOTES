# JavaScript UI Architect Interview Questions (15+ Years Experience)

## 1. JavaScript Fundamentals & Execution Model
1. Explain how JavaScript executes code.
2. What are the execution context and lexical environment?
3. Explain the call stack and how JavaScript manages function execution.
4. What is the difference between lexical scope and dynamic scope?
5. Explain scope, scope chains, and variable resolution.
6. What is the difference between `var`, `let`, and `const`?
7. What is hoisting, and how does it work?
8. What is the Temporal Dead Zone?
9. What are primitive and reference types?
10. How does JavaScript determine whether values are equal?

## 2. Closures & Functions
11. What is a closure, and how does it work?
12. What are practical enterprise use cases for closures?
13. How can closures cause memory leaks?
14. Explain function declarations, function expressions, and arrow functions.
15. How does `this` behave in different function types?
16. How is `this` determined for a function invocation?
17. What are `call`, `apply`, and `bind`?
18. How do you implement function currying?
19. What is partial application?
20. How would you design reusable functional utilities?

## 3. Objects, Prototypes & Inheritance
21. How are objects represented conceptually in JavaScript?
22. Explain the prototype chain.
23. What is prototypal inheritance?
24. How does the `new` operator work?
25. What is the difference between constructor functions and ES6 classes?
26. How does inheritance work with JavaScript classes?
27. What are property descriptors?
28. What is the difference between own properties and inherited properties?
29. How do `Object.create`, `Object.assign`, and object spread differ?
30. How would you implement object composition instead of inheritance?

## 4. Arrays, Collections & Data Handling
31. How do `map`, `filter`, and `reduce` work?
32. What are the differences between `forEach`, `map`, and `for...of`?
33. How do you efficiently process large arrays?
34. How do you remove duplicates from an array?
35. How do you group array elements by a property?
36. What are shallow copies and deep copies?
37. What are the limitations of JSON-based deep cloning?
38. How does `structuredClone` work, and what are its limitations?
39. What are `Map`, `Set`, `WeakMap`, and `WeakSet`?
40. When would you choose a Map over a plain object?

## 5. Asynchronous JavaScript
41. Explain synchronous and asynchronous execution.
42. How does the event loop work?
43. Explain the call stack, task queue, and microtask queue.
44. What is the difference between microtasks and macrotasks?
45. How do Promises work?
46. Explain Promise states and lifecycle.
47. What is Promise chaining?
48. How do `Promise.all`, `Promise.allSettled`, `Promise.race`, and `Promise.any` differ?
49. How do async and await work?
50. How do you handle errors in asynchronous code?

## 6. Event Loop & Concurrency
51. How does JavaScript handle concurrency despite being single-threaded?
52. What happens when a long-running task blocks the main thread?
53. How do browser APIs interact with the JavaScript event loop?
54. Explain task scheduling in browsers.
55. What is the rendering pipeline, and how can JavaScript block rendering?
56. How do you prevent UI freezing during heavy computation?
57. What are Web Workers?
58. What are Shared Workers and Service Workers?
59. How do you coordinate asynchronous tasks?
60. How would you design a concurrency-limited task executor?

## 7. Advanced Functions & Functional Programming
61. What is functional programming?
62. Explain pure functions and side effects.
63. What is referential transparency?
64. What is function composition?
65. What is a higher-order function?
66. What is recursion, and when should it be avoided?
67. What is memoization?
68. How would you implement memoization safely?
69. What are generators and iterators?
70. How do you design functional pipelines?

## 8. DOM, Browser & Web APIs
71. How does the DOM work?
72. What is the difference between the DOM and BOM?
73. How does event propagation work?
74. Explain capturing, bubbling, and event delegation.
75. What is the difference between `event.target` and `event.currentTarget`?
76. How do you prevent default browser behavior?
77. How do you optimize DOM manipulation?
78. What causes layout thrashing?
79. Explain reflow and repaint.
80. How do you manage browser storage?

## 9. JavaScript Modules & Application Structure
81. Explain ES modules.
82. What is the difference between named and default exports?
83. How do static imports differ from dynamic imports?
84. What is tree shaking?
85. How do circular dependencies affect applications?
86. How would you design a modular JavaScript application?
87. What are the differences between CommonJS and ES modules?
88. How do module scopes differ from global scopes?
89. How do you manage shared utilities without creating coupling?
90. How would you structure a large JavaScript codebase?

## 10. Error Handling & Reliability
91. How does exception handling work in JavaScript?
92. What is the difference between synchronous and asynchronous errors?
93. How do you handle rejected Promises?
94. What are unhandled Promise rejections?
95. How would you design a global error-handling strategy?
96. How do you create custom error classes?
97. How do you distinguish operational errors from programming errors?
98. How do you ensure errors are logged without exposing sensitive information?
99. How do you handle errors in event handlers?
100. How do you design resilient frontend workflows?

## 11. Memory Management & Performance
101. How does JavaScript memory management work?
102. Explain garbage collection at a conceptual level.
103. What are common causes of memory leaks?
104. How can event listeners cause memory leaks?
105. How can closures contribute to memory retention?
106. How do you identify memory leaks in browser applications?
107. What are performance bottlenecks in JavaScript applications?
108. How do you profile JavaScript execution?
109. How do you optimize large object and array processing?
110. How do you reduce JavaScript bundle size?

## 12. Security
111. What is Cross-Site Scripting (XSS)?
112. How can JavaScript applications introduce XSS vulnerabilities?
113. What is Content Security Policy (CSP)?
114. What is prototype pollution?
115. How can prototype pollution be prevented?
116. What are the security risks of `eval` and `Function`?
117. How do you safely handle untrusted input?
118. What are the security risks of browser storage?
119. How do you secure client-side API communication?
120. What frontend security practices should be enforced at architecture level?

## 13. Type System, Modern JavaScript & Compatibility
121. What are the key features introduced in modern ECMAScript?
122. How do optional chaining and nullish coalescing differ?
123. What is the difference between `||` and `??`?
124. Explain destructuring and default values.
125. How do template literals work?
126. What are symbols, and when are they useful?
127. What are BigInt values?
128. How do you handle compatibility across browsers?
129. What are transpilation and polyfills?
130. How do you decide which JavaScript features to support?

## 14. Networking & APIs
131. How does the Fetch API work?
132. How does Fetch differ from XMLHttpRequest?
133. How do you cancel a fetch request?
134. What is AbortController?
135. How do you handle request timeouts?
136. How do you handle concurrent API calls?
137. How do you prevent race conditions in API-driven UI?
138. How do you implement retry and backoff strategies?
139. How do you handle network failures and offline scenarios?
140. How would you design a reusable API client in JavaScript?

## 15. Testing & Quality Engineering
141. How do you test JavaScript functions?
142. What is the difference between unit, integration, and end-to-end testing?
143. How do you test asynchronous code?
144. How do you test Promise-based workflows?
145. How do you mock browser APIs?
146. How do you test event-driven behavior?
147. How do you test code that depends on timers?
148. How do you avoid flaky tests?
149. How do you enforce code quality and standards?
150. How would you design a testing strategy for a large JavaScript platform?

## 16. Architecture, Patterns & Design
151. How would you design a large-scale JavaScript application?
152. What is the difference between monolithic and modular JavaScript architecture?
153. Explain the Observer pattern.
154. Explain the Pub/Sub pattern.
155. Explain the Strategy pattern in JavaScript.
156. Explain the Factory pattern and its use cases.
157. Explain the Adapter pattern.
158. Explain the Decorator pattern.
159. How do you avoid global state?
160. How do you establish architectural boundaries in a JavaScript codebase?

## 17. Build Tools, Deployment & Runtime
161. What is the role of bundlers?
162. How do Vite, Webpack, and Rollup differ conceptually?
163. What is code splitting?
164. What is lazy loading?
165. How does bundle optimization work?
166. What are source maps, and what are their security considerations?
167. How do you manage environment configuration?
168. How do you handle caching of JavaScript assets?
169. How do you monitor JavaScript errors in production?
170. How would you design a JavaScript build and deployment pipeline?

## 18. Real-World Senior Architect Scenarios
171. How would you investigate a frontend application that freezes intermittently?
172. How would you handle thousands of records without blocking the browser?
173. How would you design a reusable JavaScript SDK for multiple applications?
174. How would you migrate a legacy JavaScript application to modern ECMAScript?
175. How would you reduce the size and improve the loading performance of a large JavaScript application?
176. How would you design a reliable client-side workflow with multiple asynchronous operations?
177. How would you handle race conditions in a complex UI?
178. How would you architect a frontend application that must support multiple teams and releases?
179. How would you establish JavaScript coding, security, and performance standards across teams?
180. How would you design JavaScript application architecture that remains maintainable for 10+ years?
