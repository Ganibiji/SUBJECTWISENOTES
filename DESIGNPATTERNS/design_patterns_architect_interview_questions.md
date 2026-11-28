# Design Patterns Architect Interview Questions

**Senior / Principal / Enterprise Architect Level — Questions Only**

## Design Pattern Fundamentals & Principles

1. What is a software design pattern, and what problem does it solve?
2. How do patterns differ from algorithms, frameworks, libraries, and architectural styles?
3. What are the key elements of a design pattern description?
4. How do you evaluate whether a design pattern is appropriate for a problem?
5. What are the risks of applying patterns unnecessarily?
6. How do patterns support maintainability, extensibility, and testability?
7. How do patterns relate to SOLID principles?
8. How do patterns relate to DRY, KISS, YAGNI, and separation of concerns?
9. What is the difference between a pattern and an anti-pattern?
10. How do design patterns evolve as programming languages evolve?
11. How do you identify a recurring design problem in an existing codebase?
12. How do you document a pattern decision?
13. How do you communicate pattern usage to a development team?
14. How do you measure the benefits and costs of introducing a pattern?
15. How do patterns help manage complexity in enterprise software?
16. How do you avoid pattern-driven overengineering?
17. How do patterns influence coupling and cohesion?
18. How do you evaluate a pattern's trade-offs?
19. How do you choose between a simple implementation and a pattern-based solution?
20. How do you assess design quality in a code review?

## Object-Oriented Design & SOLID

21. How do you apply Single Responsibility Principle in a real application?
22. What are common misunderstandings of the Open/Closed Principle?
23. How do you apply Liskov Substitution Principle when designing inheritance hierarchies?
24. How do you apply Interface Segregation Principle to large interfaces?
25. How do you apply Dependency Inversion Principle in a layered application?
26. How do SOLID principles interact with design patterns?
27. When can inheritance create fragile designs?
28. How do you favor composition over inheritance?
29. How do you design abstractions without overgeneralizing?
30. How do you identify an abstraction that is leaking implementation details?
31. How do you manage dependencies between classes?
32. How do you design objects with clear responsibilities?
33. How do you reduce temporal coupling between components?
34. How do you prevent circular dependencies?
35. How do you balance encapsulation with practical integration requirements?
36. How do you design for extensibility while avoiding speculative abstractions?
37. How do you refactor a class that violates several SOLID principles?
38. How do you identify low cohesion and high coupling?
39. How do you apply polymorphism without creating excessive class hierarchies?
40. How do you assess an object-oriented design against business requirements?

## Creational Patterns

41. How does the Factory Method pattern work, and when would you use it?
42. How does the Abstract Factory pattern differ from Factory Method?
43. How does the Builder pattern help construct complex objects?
44. When would you use Builder instead of a constructor or factory?
45. What are the trade-offs of the Prototype pattern?
46. How does the Singleton pattern work?
47. What are the risks of using Singleton in enterprise applications?
48. How do you make Singleton initialization thread-safe?
49. How do dependency injection containers change the need for Singleton?
50. How do you implement object creation when configuration varies by environment?
51. How do you manage factory selection based on runtime conditions?
52. How do you design factories for plugin-based systems?
53. How do you avoid factories becoming large conditional structures?
54. How do you handle validation during object construction?
55. How do you design immutable objects using creational patterns?
56. How do you manage object creation in tests?
57. How do you choose between Factory, Builder, and Prototype?
58. How do creational patterns interact with dependency injection?
59. How do you refactor scattered object construction into a cohesive creation strategy?
60. How would you design a configurable document-generation subsystem using creational patterns?

## Structural Patterns

61. How does the Adapter pattern solve interface incompatibility?
62. How does the Bridge pattern separate abstraction from implementation?
63. How does Composite support tree-shaped object structures?
64. How does Decorator add behavior without modifying the original class?
65. How does Facade simplify access to a complex subsystem?
66. How does Flyweight reduce memory consumption?
67. How does Proxy control access to another object?
68. What are the differences between Adapter, Facade, and Proxy?
69. When would you use Decorator instead of inheritance?
70. How do you manage decorator ordering?
71. How do you design a composite structure with safe operations?
72. How do you implement a remote proxy?
73. What are the risks of introducing a Facade that becomes a God object?
74. How does Bridge help avoid class explosion?
75. How do you choose between composition, Adapter, and Decorator?
76. How do structural patterns help integrate legacy systems?
77. How do you test structural pattern implementations?
78. How do you design transparent proxies?
79. How do you apply Flyweight to high-volume object models?
80. How would you redesign an incompatible third-party API using structural patterns?

## Behavioral Patterns

81. How does the Chain of Responsibility pattern work?
82. How does Command encapsulate an operation?
83. How does Interpreter represent and evaluate a grammar?
84. How does Iterator provide traversal abstraction?
85. How does Mediator reduce direct communication between components?
86. How does Memento preserve object state?
87. How does Observer support event-driven communication?
88. How does State change behavior based on object state?
89. How does Strategy encapsulate interchangeable algorithms?
90. How does Template Method define an algorithm skeleton?
91. How does Visitor add operations to object structures?
92. How do Strategy and State differ?
93. How do Observer and Mediator differ?
94. How do Command and Strategy differ?
95. How do Template Method and Strategy differ?
96. How do you prevent Observer memory leaks or excessive coupling?
97. How do you manage ordering and short-circuit behavior in Chain of Responsibility?
98. How do you design Command execution, undo, and audit capabilities?
99. How do you apply State pattern to complex business workflows?
100. How do you choose behavioral patterns for a rules-processing system?

## Pattern Combinations & Advanced Object Design

101. How do you combine Factory, Strategy, and Template Method in a business workflow?
102. How do you combine Decorator and Strategy to add runtime behavior?
103. How do you combine Observer and Mediator in a UI or domain event system?
104. How do you combine Command and Chain of Responsibility?
105. How do you combine Builder and Factory for complex configuration?
106. How do you use Composite and Visitor together?
107. How do you design extensible rule engines using patterns?
108. How do you design plugin architectures using Factory and Strategy?
109. How do you avoid pattern combinations becoming difficult to understand?
110. How do you select patterns for a configurable payment workflow?
111. How do you design multi-step processing pipelines using behavioral patterns?
112. How do you implement cross-cutting behavior through Decorator or Proxy?
113. How do you build extensible validation pipelines?
114. How do you manage pattern interactions with dependency injection?
115. How do you review a design that uses multiple patterns?
116. How do you refactor pattern-heavy code into a simpler design?
117. How do you use patterns in domain models without weakening domain invariants?
118. How do you choose patterns for dynamic business rules?
119. How do you design extensibility points without creating an abstraction for every class?
120. How do you evaluate a combination of patterns for performance and maintainability?

## Concurrency, Thread Safety & Patterns

121. How do design patterns help with concurrent application design?
122. How do you design a thread-safe Singleton?
123. What are the risks of shared mutable state?
124. How do you use immutable objects to simplify concurrency?
125. How do you apply Producer-Consumer pattern?
126. How do you design a bounded work queue?
127. How do you manage thread-safe Observer implementations?
128. How do you design concurrent command execution?
129. How do you use Read-Write Lock patterns?
130. How do you implement double-checked locking correctly, and what are its risks?
131. How do you manage object pooling, and when is it counterproductive?
132. How do you design concurrency control for shared resources?
133. How do you avoid deadlocks in pattern-based designs?
134. How do you manage task cancellation and lifecycle?
135. How do you apply Future, Promise, or asynchronous composition patterns?
136. How do you design backpressure in processing pipelines?
137. How do you distinguish concurrency patterns from distributed coordination patterns?
138. How do you test concurrent pattern implementations?
139. How do you assess contention and synchronization overhead?
140. How would you architect a thread-safe in-memory event dispatcher?

## Patterns in Java & Spring

141. How does Spring use Dependency Injection and the Factory pattern?
142. How does Spring's BeanFactory relate to Factory patterns?
143. How does ApplicationContext provide additional capabilities?
144. How does Spring implement proxy-based AOP?
145. How do JDK dynamic proxies and CGLIB proxies differ?
146. How does the Transactional annotation rely on proxy behavior?
147. Why can self-invocation bypass Spring proxy-based advice?
148. How does Spring MVC use Front Controller?
149. How does Spring use Template Method in framework APIs?
150. How does JdbcTemplate apply Template Method and resource management concepts?
151. How does Spring's Strategy-based configuration work?
152. How does Spring Security use chain-based processing?
153. How does Spring's event mechanism implement Observer-like behavior?
154. How does Spring manage Singleton beans, and what are the thread-safety implications?
155. How do prototype and scoped beans interact with singleton beans?
156. How do you implement Factory, Strategy, and Chain of Responsibility in Spring Boot?
157. How do you use decorators with Spring beans?
158. How do you implement a plugin-based Spring application?
159. How do you avoid excessive framework abstraction when applying patterns?
160. How do you identify design patterns in a Spring Boot codebase?

## Patterns in JavaScript, TypeScript & React

161. How do you implement Factory patterns in JavaScript or TypeScript?
162. How do Strategy patterns work with functions and closures?
163. How do you implement Observer using event emitters?
164. How do you implement Mediator in a frontend application?
165. How do you apply Decorator in TypeScript?
166. How do Proxy and Reflect APIs support Proxy pattern implementations?
167. How do module patterns compare with ES modules?
168. How do you use dependency injection without a framework?
169. How do you implement Command patterns for undoable UI actions?
170. How do you use State pattern in frontend state modeling?
171. How do React hooks change the implementation of behavioral patterns?
172. How do Context and composition relate to structural patterns?
173. How do you apply Facade to simplify frontend API access?
174. How do you implement Adapter for inconsistent backend APIs?
175. How do you use Strategy to switch UI behavior or validation rules?
176. How do you design reusable component composition using Composite principles?
177. How do you avoid overusing Singleton state in frontend applications?
178. How do you design event-driven frontend systems with clean boundaries?
179. How do you test frontend pattern implementations?
180. How do you choose between a React-specific solution and a language-level design pattern?

## Patterns in Microservices & Distributed Systems

181. How do design patterns differ at application level and distributed-system level?
182. What is the API Gateway pattern?
183. What is the Backend-for-Frontend pattern?
184. What is the Circuit Breaker pattern?
185. What is the Bulkhead pattern?
186. What is the Retry pattern, and how can it create risk?
187. What is the Timeout pattern?
188. What is the Saga pattern?
189. What is the Strangler Fig pattern?
190. What is the Anti-Corruption Layer pattern?
191. What is the CQRS pattern?
192. What is the Event Sourcing pattern?
193. What is the Transactional Outbox pattern?
194. What is the Inbox pattern?
195. What is the Service Registry pattern?
196. What is the Sidecar pattern?
197. What is the Ambassador pattern?
198. What is the Branch by Abstraction pattern?
199. What is the Scatter-Gather pattern?
200. What is the Pipes and Filters pattern in distributed processing?

## Enterprise Integration Patterns

201. What are Enterprise Integration Patterns, and how do they differ from object design patterns?
202. What is Message Channel?
203. What is Point-to-Point Channel?
204. What is Publish-Subscribe Channel?
205. What is Message Router?
206. What is Content-Based Router?
207. What is Message Filter?
208. What is Splitter?
209. What is Aggregator?
210. What is Resequencer?
211. What is Routing Slip?
212. What is Process Manager?
213. What is Message Translator?
214. What is Envelope Wrapper?
215. What is Dead Letter Channel?
216. What is Guaranteed Delivery?
217. What is Idempotent Consumer?
218. What is Claim Check?
219. What is Request-Reply?
220. What is Correlation Identifier?
221. How do you select Enterprise Integration Patterns for asynchronous business workflows?

## Patterns for Persistence, Data & Transactions

222. How does Repository pattern differ from DAO?
223. How do you implement Unit of Work?
224. How does Identity Map prevent duplicate object instances?
225. What is Data Mapper?
226. What is Active Record, and when is it inappropriate?
227. What is Table Data Gateway?
228. What is Row Data Gateway?
229. What is Specification pattern?
230. What is Query Object?
231. What is Lazy Loading?
232. What is Eager Loading, and what are its trade-offs?
233. What is Cache-Aside?
234. What is Write-Through caching?
235. What is Write-Behind caching?
236. How do you design repository abstractions without hiding important query behavior?
237. How do you apply Unit of Work in ORM-based applications?
238. How do you handle transaction boundaries in service-oriented systems?
239. How do you avoid leaking persistence concerns into domain logic?
240. How do you use Specification for complex business filtering?
241. How do you manage persistence pattern trade-offs in large systems?
242. How would you design a data-access layer for multiple database technologies?

## Patterns for Security & Cross-Cutting Concerns

243. How does Proxy support security enforcement?
244. How do you apply Decorator for logging, metrics, and authorization?
245. How does Chain of Responsibility support authentication and authorization pipelines?
246. How do you implement a policy-based authorization strategy?
247. How do you design audit logging without coupling it to business logic?
248. How do you use Interceptor patterns?
249. How do you design exception handling as a cross-cutting concern?
250. How do you manage validation pipelines?
251. How do you design request correlation and tracing infrastructure?
252. How do you avoid duplicated security logic across services?
253. How do you apply Anti-Corruption Layer to security integration?
254. How do you design reusable rate-limiting components?
255. How do you implement feature toggles using a Strategy-like approach?
256. How do you use Decorator without creating excessive nesting?
257. How do you test cross-cutting pattern implementations?
258. How do you avoid cross-cutting abstractions becoming global coupling?
259. How do you apply policy objects to complex rules?
260. How do you design tenant-aware cross-cutting components?
261. How do you evaluate cross-cutting patterns for performance impact?
262. How would you design a reusable security and auditing framework?

## Testing Patterns & Testable Design

263. What is Test Double, and how does it differ from a mock, stub, fake, and spy?
264. What is the Test Data Builder pattern?
265. What is Object Mother, and what are its trade-offs?
266. What is Arrange-Act-Assert?
267. What is Given-When-Then?
268. How do you use dependency injection to enable testability?
269. How do you design components for isolated testing?
270. How do you avoid over-mocking?
271. How do you test Strategy implementations?
272. How do you test Factory behavior?
273. How do you test Observer interactions?
274. How do you test asynchronous Command processing?
275. How do you test Decorator behavior?
276. How do you design reusable test fixtures?
277. How do you manage test setup complexity?
278. How do you use contract testing for service boundaries?
279. How do you apply patterns to improve integration test isolation?
280. How do you test stateful workflow implementations?
281. How do you identify designs that are difficult to test?
282. How do you refactor production code to improve testability without changing behavior?

## Refactoring, Anti-Patterns & Code Smells

283. What is the difference between refactoring and redesign?
284. How do you identify a God Object?
285. What is Shotgun Surgery?
286. What is Feature Envy?
287. What is Primitive Obsession?
288. What is an Inappropriate Intimacy code smell?
289. What is a Long Method, and how do you refactor it?
290. What is a Large Class, and how do you decompose it?
291. What is a Switch Statement code smell in object-oriented design?
292. When is a switch statement preferable to polymorphism?
293. What is the Golden Hammer anti-pattern?
294. What is Lava Flow?
295. What is Spaghetti Code?
296. What is the Singleton anti-pattern, and when is Singleton legitimate?
297. What is the Service Locator anti-pattern?
298. What is the God Service anti-pattern?
299. What is overengineering through excessive abstraction?
300. How do you refactor conditional business logic using Strategy or State?
301. How do you refactor tightly coupled code incrementally?
302. How do you refactor without introducing behavioral regressions?
303. How do you prioritize code smells in an enterprise application?

## Architecture, Pattern Selection & Design Reviews

304. How do design patterns influence architectural decisions?
305. How do you distinguish an architectural pattern from a design pattern?
306. How do you select patterns based on quality attributes?
307. How do you evaluate the impact of a pattern on performance?
308. How do you evaluate pattern impact on maintainability?
309. How do you evaluate pattern impact on testability?
310. How do you document pattern decisions using ADRs?
311. How do you conduct a design review focused on patterns?
312. How do you prevent teams from implementing patterns inconsistently?
313. How do you establish a pattern catalog for an organization?
314. How do you teach patterns to developers without encouraging overuse?
315. How do you govern shared abstractions and reusable libraries?
316. How do you decide whether a pattern belongs in a platform library?
317. How do you assess patterns in legacy code?
318. How do you evaluate the maintainability of pattern-heavy systems?
319. How do you balance design consistency and team autonomy?
320. How do patterns support evolutionary architecture?
321. How do you manage pattern adoption across multiple teams?
322. How do you assess architecture risks caused by misuse of patterns?
323. How would you establish design principles and patterns for a large enterprise?

## Design Pattern Case Studies & Scenario-Based Questions

324. How would you design a payment processing system supporting multiple payment providers?
325. How would you implement a notification platform supporting email, SMS, and push?
326. How would you design a document generation framework supporting multiple formats?
327. How would you design a configurable pricing engine?
328. How would you design a validation framework with extensible rules?
329. How would you design a workflow engine with configurable steps?
330. How would you design a plugin-based enterprise application?
331. How would you design a logging and auditing framework?
332. How would you design a multi-tenant feature configuration system?
333. How would you design a dynamic report generation subsystem?
334. How would you design a product pricing strategy with different calculation policies?
335. How would you design an order lifecycle with state transitions?
336. How would you design a UI undo/redo mechanism?
337. How would you design a caching abstraction with multiple cache providers?
338. How would you design an adapter layer for several legacy APIs?
339. How would you refactor a monolithic service containing hundreds of conditional branches?
340. How would you design an event-processing pipeline with configurable stages?
341. How would you design a reusable authentication integration layer?
342. How would you design a rule-based approval workflow?
343. How would you explain and defend your pattern choices in an architecture review?

