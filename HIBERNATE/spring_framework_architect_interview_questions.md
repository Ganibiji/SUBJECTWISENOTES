# Spring Framework – Senior Java Developer & Java Architect Interview Questions

**Target:** Senior Java Engineers, Spring Architects, Technical Leads, and 15+ year professionals

**Total Questions:** 210
**Format:** Questions only

## Spring Framework Fundamentals and Evolution

1. What is the Spring Framework, and what problems does it solve in enterprise Java development?
2. Explain the major modules of the Spring Framework and their responsibilities.
3. How has Spring evolved from XML-based configuration to annotation-based and Java configuration?
4. What are the differences between Spring Framework and Spring Boot?
5. What are the major architectural principles behind Spring?
6. How does Spring promote loose coupling and testability?
7. What is the role of the Spring container?
8. How do Spring Framework versions and Java versions influence application compatibility?
9. How would you select Spring modules for a new enterprise application?
10. How would you establish Spring development standards across an enterprise engineering organization?

## Spring IoC Container and Dependency Injection

11. What is Inversion of Control, and how does Spring implement it?
12. Explain dependency injection and its major forms in Spring.
13. Compare constructor, setter, and field injection.
14. Why is constructor injection generally preferred for mandatory dependencies?
15. What are BeanFactory and ApplicationContext, and how do they differ?
16. How does Spring manage object creation and dependency wiring?
17. How can dependency injection improve testability and modularity?
18. What are the risks of excessive dependency injection or overusing the container?
19. How would you design a dependency graph for a complex enterprise application?
20. How would you diagnose a dependency injection failure in a Spring application?

## Bean Lifecycle and Configuration

21. Explain the Spring bean lifecycle from instantiation through destruction.
22. What are bean definition metadata and bean scopes?
23. How do singleton, prototype, request, session, and application scopes differ?
24. What are lifecycle callbacks and initialization methods?
25. How do BeanPostProcessor and BeanFactoryPostProcessor differ?
26. What is the role of ApplicationContextAware and other awareness interfaces?
27. How do lazy initialization and eager initialization work?
28. How should bean configuration be organized in a large application?
29. What are circular dependencies, and why should they generally be avoided?
30. How would you design lifecycle management for complex application components?

## Spring Beans and Component Scanning

31. What are @Component, @Service, @Repository, and @Controller?
32. How do stereotype annotations differ and why do they exist?
33. How does component scanning work?
34. How should component scan boundaries be defined?
35. How do bean names and naming conflicts affect application startup?
36. How can conditional or environment-specific bean registration be implemented?
37. How do @Bean methods differ from component-scanned classes?
38. How should configuration classes be organized?
39. How can component scanning affect startup performance and architecture?
40. How would you govern bean registration in a multi-module Spring application?

## Spring Configuration and Profiles

41. How does Java-based Spring configuration work?
42. What are @Configuration and @Bean?
43. How do profiles work in Spring?
44. How should environment-specific configuration be separated?
45. How does property resolution work?
46. How do @Value and environment-based configuration differ from strongly typed configuration objects?
47. How should secrets and sensitive configuration be handled?
48. How can configuration precedence and overrides be controlled?
49. How should configuration validation be implemented?
50. How would you design a configuration strategy for development, testing, staging, and production?

## Spring AOP and Proxy Architecture

51. What is Aspect-Oriented Programming, and what concerns can it address?
52. Explain Spring AOP architecture and proxy-based interception.
53. How do JDK dynamic proxies and CGLIB proxies differ?
54. What are advice, pointcuts, aspects, and join points in Spring AOP?
55. How do @Before, @After, @AfterReturning, @AfterThrowing, and @Around differ?
56. What are the limitations of Spring proxy-based AOP?
57. Why can self-invocation prevent an AOP advice from being applied?
58. How does AOP support transactions, logging, security, metrics, and auditing?
59. What are the risks of using overly broad pointcuts?
60. How would you design maintainable cross-cutting concerns using Spring AOP?

## Spring Transaction Management

61. How does Spring transaction management work?
62. What is the role of PlatformTransactionManager?
63. How does declarative transaction management using @Transactional work?
64. How do propagation modes differ?
65. Explain REQUIRED, REQUIRES_NEW, SUPPORTS, NOT_SUPPORTED, MANDATORY, NEVER, and NESTED.
66. How do transaction isolation levels work in Spring?
67. How does rollback behavior differ for checked and unchecked exceptions?
68. What are transaction timeout, read-only transactions, and rollback rules?
69. Why might @Transactional not work in certain situations?
70. How would you design transaction boundaries across controller, service, repository, and integration layers?

## Transaction Propagation and Advanced Scenarios

71. How does REQUIRES_NEW affect transaction boundaries and resource usage?
72. When is NESTED propagation useful, and what are its limitations?
73. How do propagation and isolation interact?
74. How can transaction boundaries affect connection pool usage?
75. Why should remote API calls generally be avoided inside database transactions?
76. How should transactional event handling be designed?
77. What are the limitations of local transactions across multiple data sources?
78. How can application code manage transactions programmatically?
79. How would you diagnose unexpected commit or rollback behavior?
80. How would you design reliable transactional workflows that involve database changes and external systems?

## Spring MVC and Web Architecture

81. Explain the Spring MVC request processing architecture.
82. What are DispatcherServlet, HandlerMapping, HandlerAdapter, and ViewResolver?
83. How does the request lifecycle work in Spring MVC?
84. What are controllers and handler methods?
85. How does Spring MVC support REST APIs and traditional MVC views?
86. How should controller responsibilities be limited?
87. How do filters, interceptors, and controller advice differ?
88. How can request processing be customized?
89. How would you design a layered Spring MVC application?
90. How would you diagnose a request that is not reaching the expected controller?

## REST API Development and HTTP

91. How does Spring support REST API development?
92. How do @RequestMapping, @GetMapping, @PostMapping, @PutMapping, @PatchMapping, and @DeleteMapping differ?
93. How should request and response DTOs be designed?
94. How should HTTP status codes and API error responses be standardized?
95. How should validation be applied to API requests?
96. How should pagination, sorting, filtering, and versioning be implemented?
97. How should idempotency be handled for API operations?
98. How can API contracts remain stable while domain models evolve?
99. How should REST APIs be documented and tested?
100. How would you design an enterprise API platform using Spring MVC?

## Validation and Data Binding

101. How does Spring support request data binding?
102. How do Bean Validation annotations integrate with Spring?
103. How does @Valid differ from @Validated?
104. How should validation errors be handled consistently?
105. How can custom validation constraints be implemented?
106. How should cross-field and domain-level validation be separated?
107. What are the risks of binding requests directly to persistence entities?
108. How can validation groups be used?
109. How should validation be designed for complex nested request objects?
110. How would you build a reusable validation strategy across multiple Spring APIs?

## Exception Handling and Error Management

111. How does exception handling work in Spring MVC?
112. How do @ExceptionHandler and @ControllerAdvice work?
113. How should application exceptions be translated into HTTP responses?
114. How should validation, business, infrastructure, and unexpected exceptions be differentiated?
115. How should error responses be standardized across services?
116. How can exception handling prevent information leakage?
117. How should exception logging and correlation identifiers be handled?
118. How should errors from external services be translated?
119. How would you design a reusable error-handling framework for Spring applications?
120. How would you diagnose an exception that is handled differently across multiple layers?

## Spring Security Integration Concepts

121. How does Spring Security integrate with the Spring application architecture?
122. What are the responsibilities of authentication and authorization?
123. How does the SecurityFilterChain work?
124. How should security configuration be organized?
125. How can method-level and request-level authorization differ?
126. How should role-based and permission-based authorization be designed?
127. How can authentication context be propagated across application layers?
128. How should security concerns be separated from business logic?
129. How would you design secure Spring application boundaries?
130. How would you review a Spring application for common security architecture weaknesses?

## Spring Events and Messaging Integration

131. How does Spring's application event mechanism work?
132. How do ApplicationEventPublisher and event listeners work?
133. When should synchronous and asynchronous event handling be used?
134. How can events reduce coupling between modules?
135. What are the risks of in-process events for critical business workflows?
136. How should event payloads be designed?
137. How can event ordering, duplicate handling, and failure recovery be addressed?
138. How can Spring integrate with external messaging platforms?
139. How would you design domain events in a modular monolith?
140. How would you design reliable event-driven workflows using Spring?

## Spring Scheduling and Async

141. How does Spring scheduling work?
142. How do @Scheduled and scheduling configuration differ?
143. How should scheduled task concurrency be controlled?
144. How does @Async work?
145. How should executors be configured for Spring asynchronous operations?
146. How are exceptions handled in asynchronous Spring methods?
147. Why might @Async not work in certain proxy scenarios?
148. How should context propagation be handled for asynchronous execution?
149. How would you prevent duplicate scheduled task execution across multiple application instances?
150. How would you design a reliable scheduled processing framework using Spring?

## Spring Resource Management and Integration

151. How does Spring manage resources such as files, streams, and external connections?
152. What are Resource and ResourceLoader?
153. How can Spring integrate with external services and APIs?
154. How should integration boundaries be designed?
155. How can connection pools and resource lifecycle be managed?
156. How should retry and timeout strategies be implemented?
157. How should external integration errors be handled?
158. How can Spring support pluggable integrations?
159. How would you design a reusable integration layer for enterprise applications?
160. How would you troubleshoot a resource leak in a Spring application?

## Testing Spring Applications

161. How should Spring unit, integration, and application-context tests differ?
162. How do Spring test annotations and test context caching work?
163. When should a test load the full application context?
164. How can controllers, services, repositories, and integrations be tested independently?
165. How should Mockito be used in Spring tests?
166. How can Testcontainers be integrated with Spring testing?
167. How should transaction rollback behavior be tested?
168. How can test configuration and test data be managed?
169. How would you reduce the startup overhead of a large Spring test suite?
170. How would you establish a testing strategy for a large Spring enterprise application?

## Spring Framework Performance and Observability

171. How can Spring application startup performance be measured and optimized?
172. What factors affect Spring bean creation and application context startup?
173. How can excessive bean initialization and component scanning be reduced?
174. How can Spring applications expose metrics and health information?
175. How should logging and correlation identifiers be integrated?
176. How can application tracing be designed across request boundaries?
177. How can AOP and proxy overhead affect application performance?
178. How should Spring application performance be investigated under load?
179. How would you design observability for a Spring enterprise platform?
180. How would you identify and optimize a performance bottleneck in a Spring application?

## Modular Architecture and Enterprise Design

181. How should a large Spring application be structured into modules?
182. How can Spring support a feature-based modular monolith?
183. How should module boundaries be enforced?
184. How can Spring dependencies be prevented from creating circular module coupling?
185. How should domain, application, infrastructure, and presentation layers be separated?
186. How can Spring support hexagonal or clean architecture?
187. How should shared libraries and common services be governed?
188. How can a Spring application evolve without prematurely splitting into microservices?
189. How would you design a modular Spring platform for multiple business domains?
190. How would you conduct a Spring architecture review covering modularity, security, performance, maintainability, and operations?

## Real-World Spring Architecture Scenarios

191. How would you modernize a legacy XML-configured Spring application?
192. How would you migrate a Spring application to a newer framework version?
193. How would you refactor a monolithic Spring application into maintainable modules?
194. How would you resolve circular dependencies in a large Spring application?
195. How would you troubleshoot an application that fails during context initialization?
196. How would you design a common exception-handling and logging framework across Spring services?
197. How would you handle transaction failures in a business workflow?
198. How would you prevent duplicated scheduled tasks across instances?
199. How would you improve a Spring application with slow startup and excessive memory usage?
200. How would you establish Spring architecture governance across multiple engineering teams?

## Practical Spring Framework Exercises

201. Design a Spring application configuration using Java-based configuration rather than XML.
202. Implement a constructor-injected service and explain the dependency graph.
203. Create a reusable exception-handling strategy using ControllerAdvice.
204. Implement a transaction boundary with rollback rules and explain its behavior.
205. Design a custom Spring AOP aspect for a cross-cutting concern.
206. Implement a custom validation constraint and apply it to a request DTO.
207. Design a modular Spring application with clear module dependencies.
208. Implement a scheduled task with controlled concurrency and failure handling.
209. Create a test strategy for a service that uses a database and external integration.
210. Review a Spring application and produce a prioritized architecture improvement plan.
