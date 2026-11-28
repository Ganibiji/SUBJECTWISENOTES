# System Design — Senior / Architect-Level Interview Questions

**Questions only | Comprehensive system design question bank**

## System Design Fundamentals & Core Concepts

1. What is system design, and how does it differ from detailed software design?
2. How do you approach a system design problem when requirements are initially ambiguous?
3. What are the primary goals of system design in a large-scale application?
4. How do functional and non-functional requirements influence architecture decisions?
5. How do you identify system boundaries and responsibilities?
6. What is the difference between a system constraint and an architectural assumption?
7. How do you define system quality attributes?
8. How do you prioritize competing quality attributes?
9. What is the difference between a conceptual, logical, and physical architecture?
10. How do you translate business requirements into architectural requirements?
11. How do you establish measurable system design objectives?
12. What is a design trade-off, and how do you document it?
13. How do you evaluate whether a system design is unnecessarily complex?
14. How do you design for evolutionary architecture?
15. How do you distinguish a solution architecture from a reference architecture?
16. How do you identify hidden requirements in a system design interview?
17. How do you manage architectural uncertainty?
18. What role does domain knowledge play in system design?
19. How do you validate a proposed architecture before implementation?
20. How do you balance simplicity and extensibility in a system design?

## Requirements, Capacity Planning & Estimation

21. How do you conduct requirements discovery for a large distributed system?
22. How do you distinguish business requirements from technical requirements?
23. How do you estimate traffic for a system with millions of users?
24. How do you estimate requests per second from daily active users?
25. How do you estimate peak traffic and traffic variability?
26. How do you estimate storage capacity over several years?
27. How do you estimate bandwidth and network throughput?
28. How do you calculate the impact of payload size on infrastructure?
29. How do you estimate read-to-write ratios?
30. How do you estimate concurrent users and active sessions?
31. How do you model growth and capacity headroom?
32. How do you plan for burst traffic and seasonal workloads?
33. How do you perform back-of-the-envelope calculations?
34. How do you estimate database capacity and IOPS?
35. How do you estimate cache capacity?
36. How do you estimate queue capacity and consumer throughput?
37. How do you plan capacity for multi-region deployments?
38. How do you identify workload characteristics that influence architecture?
39. How do you validate capacity estimates against production telemetry?
40. How do you communicate capacity assumptions to stakeholders?

## Scalability & Performance Architecture

41. What is scalability, and how does it differ from performance?
42. What is the difference between vertical and horizontal scaling?
43. When would you choose vertical scaling over horizontal scaling?
44. What are the limits of horizontal scaling?
45. What is scale-out architecture?
46. What is a scalability bottleneck, and how do you identify it?
47. How do you design stateless services for horizontal scaling?
48. How do you scale stateful services?
49. How do you handle hotspots in distributed systems?
50. How do you scale a system with uneven tenant workloads?
51. What is load amplification?
52. How do you design for high throughput?
53. How do you optimize tail latency?
54. What is the significance of p50, p95, p99, and p99.9 latency?
55. How do you prevent cascading performance degradation?
56. How do you design a system that scales independently by workload?
57. How do you perform load testing and capacity testing?
58. How do you design for graceful degradation under load?
59. How do you identify performance bottlenecks across service boundaries?
60. How do you define and enforce performance budgets?

## Availability, Reliability & Resilience

61. What is the difference between availability, reliability, durability, and resiliency?
62. How do you calculate availability from component-level availability?
63. What does five-nines availability mean operationally?
64. How do you design a system with no single point of failure?
65. What is a failure domain?
66. How do you isolate failure domains?
67. What is fault tolerance?
68. What is fault isolation?
69. How do you design graceful degradation?
70. What is a bulkhead pattern?
71. What is a circuit breaker, and where should it be applied?
72. What is retry amplification, and how do you prevent it?
73. How do you design retries with exponential backoff and jitter?
74. When should a system fail fast?
75. How do you handle partial failures in distributed systems?
76. How do you design health checks and readiness checks?
77. How do you prevent cascading failures?
78. How do you design redundancy across availability zones?
79. How do you evaluate dependency reliability?
80. How do you test resilience through fault injection?

## Distributed Systems & Communication

81. What are the fundamental challenges of distributed systems?
82. What does it mean for a distributed system to have partial failure?
83. What is the difference between synchronous and asynchronous communication?
84. When should you use REST, RPC, messaging, or streaming?
85. What is the CAP theorem, and how does it influence design?
86. What is the PACELC model?
87. What is eventual consistency?
88. What is strong consistency?
89. What is causal consistency?
90. What are quorum reads and writes?
91. How do distributed systems detect failures?
92. Why are distributed clocks difficult to use for ordering events?
93. What is clock skew, and how can it affect system behavior?
94. What is a distributed lock, and what are its risks?
95. What is leader election?
96. What is consensus, and where is it used?
97. What is a split-brain scenario?
98. How do you design idempotent distributed operations?
99. How do you handle network partitions?
100. How do you reason about correctness in distributed systems?

## API Design & Service Contracts

101. How do you design APIs for large-scale systems?
102. How do you choose between REST, GraphQL, RPC, and event-driven interfaces?
103. How do you version APIs without breaking clients?
104. How do you design backward-compatible API changes?
105. How do you define API contracts across teams?
106. What is contract-first API development?
107. How do you design pagination for large datasets?
108. How do you design filtering, sorting, and search interfaces?
109. How do you implement idempotency for API requests?
110. How do you handle API rate limiting?
111. What are token-bucket and leaky-bucket rate-limiting algorithms?
112. How do you design APIs for bulk operations?
113. How do you handle long-running API operations?
114. How do you design asynchronous request-response APIs?
115. How do you protect APIs against abuse?
116. How do you design error contracts?
117. How do you manage API deprecation?
118. How do you handle request validation and schema evolution?
119. How do you design APIs for multiple client types?
120. How do you evaluate API gateway responsibilities?

## Database Architecture & Data Modeling

121. How do you select a database technology for a system?
122. How do you decide between relational and NoSQL databases?
123. How do you design data models for high-scale workloads?
124. How do you choose between normalized and denormalized data models?
125. How do you design database schemas for evolving business domains?
126. How do you identify when a database becomes a bottleneck?
127. How do you scale database reads and writes?
128. What are the trade-offs of read replicas?
129. How do you handle replication lag?
130. How do you choose an indexing strategy?
131. How do you design partitioning and sharding?
132. How do you choose a shard key?
133. How do you handle shard rebalancing?
134. How do you design cross-shard queries?
135. How do you handle transactions across services?
136. What are the trade-offs of distributed transactions?
137. How do you use optimistic and pessimistic locking?
138. How do you prevent hot partitions?
139. How do you plan data retention and archival?
140. How do you design database backup and recovery strategies?

## Cache Architecture & Data Access

141. What problems does caching solve in system design?
142. How do you determine what data should be cached?
143. How do you select a cache placement strategy?
144. What is client-side caching?
145. What is CDN caching?
146. What is application-level caching?
147. What is database query caching?
148. What is cache-aside?
149. What are read-through and write-through caching?
150. What are write-behind and write-around caching?
151. How do you design cache invalidation?
152. How do you prevent cache stampedes?
153. What is cache penetration, and how do you prevent it?
154. What is cache avalanche?
155. How do you handle cache consistency?
156. How do you design distributed cache clusters?
157. How do you choose cache keys and TTLs?
158. How do you manage cache eviction policies?
159. How do you cache tenant-specific data safely?
160. How do you monitor cache hit rate and effectiveness?

## Messaging, Queues & Event-Driven Design

161. When should you introduce a message broker?
162. How do you choose between queues and pub-sub?
163. How do you select a messaging technology?
164. What is message ordering, and how do you guarantee it?
165. What is at-most-once, at-least-once, and exactly-once delivery?
166. What does exactly-once processing mean in practice?
167. How do you design idempotent consumers?
168. How do you handle duplicate messages?
169. How do you handle poison messages?
170. What is a dead-letter queue?
171. How do you design retry policies for consumers?
172. How do you manage backpressure?
173. How do you scale message consumers?
174. How do you partition messages?
175. How do you handle event schema evolution?
176. What is event replay?
177. How do you design durable event processing?
178. How do you ensure database changes and event publication are consistent?
179. What is the transactional outbox pattern?
180. What is the saga pattern?

## Microservices & Service Decomposition

181. When should an application be decomposed into services?
182. How do you identify service boundaries?
183. How do you apply domain-driven design to service decomposition?
184. What is a bounded context?
185. How do you avoid overly granular services?
186. What are the trade-offs of a modular monolith and microservices?
187. How do you design service ownership?
188. How do you manage dependencies between services?
189. How do you avoid distributed monoliths?
190. How do you design service discovery?
191. How do you manage service-to-service communication?
192. How do you handle shared libraries in microservices?
193. How do you design independent deployments?
194. How do you manage cross-service data consistency?
195. How do you implement saga orchestration and choreography?
196. How do you handle service version compatibility?
197. How do you consolidate or split services as domains evolve?
198. How do you manage multi-team microservice architecture?
199. How do you identify services that should be merged?
200. How do you govern a microservices platform?

## Security, Identity & Privacy

201. How do you incorporate security into system design?
202. How do you threat-model a distributed system?
203. How do you design authentication and authorization?
204. How do you choose between session-based and token-based authentication?
205. How do you design OAuth 2.0 and OpenID Connect flows?
206. How do you handle JWT validation and revocation?
207. How do you implement service-to-service authentication?
208. How do you manage secrets in distributed systems?
209. How do you design least-privilege access?
210. How do you implement defense in depth?
211. How do you protect against SQL injection and other injection attacks?
212. How do you prevent SSRF, CSRF, XSS, and replay attacks?
213. How do you design encryption in transit and at rest?
214. How do you manage encryption keys and rotation?
215. How do you design tenant isolation?
216. How do you protect personally identifiable information?
217. How do you implement audit logging?
218. How do you design secure file uploads and downloads?
219. How do you incorporate regulatory requirements into architecture?
220. How do you conduct security validation of a system design?

## Observability, Monitoring & Operations

221. What is observability, and how does it differ from monitoring?
222. How do logs, metrics, and traces complement each other?
223. How do you design distributed tracing?
224. How do you propagate correlation and trace identifiers?
225. How do you design service-level indicators and objectives?
226. What is an error budget?
227. How do you define meaningful alerting thresholds?
228. How do you prevent alert fatigue?
229. How do you monitor dependencies and external services?
230. How do you design dashboards for operational teams?
231. How do you monitor queue depth and consumer lag?
232. How do you monitor database performance?
233. How do you design structured logging?
234. How do you handle sensitive data in telemetry?
235. How do you troubleshoot latency in a distributed system?
236. How do you troubleshoot intermittent failures?
237. How do you design incident response workflows?
238. How do you perform root-cause analysis?
239. How do you implement synthetic monitoring?
240. How do you measure system health beyond uptime?

## Deployment, Infrastructure & Cloud Architecture

241. How do you design cloud-native system architecture?
242. How do you choose between IaaS, PaaS, and SaaS?
243. How do you select a cloud deployment model?
244. How do you design infrastructure for multiple environments?
245. How do you design immutable infrastructure?
246. What is infrastructure as code, and how does it affect architecture?
247. How do you design container-based deployments?
248. How do you choose between containers and serverless?
249. How do you design Kubernetes workloads?
250. How do you design autoscaling policies?
251. How do you manage ingress, egress, and network segmentation?
252. How do you design cloud networking for distributed services?
253. How do you manage configuration across environments?
254. How do you design secrets and configuration distribution?
255. How do you design rolling deployments?
256. What are blue-green and canary deployments?
257. How do you roll back a deployment safely?
258. How do you design disaster recovery across regions?
259. How do you evaluate cloud cost and architecture trade-offs?
260. How do you prevent cloud vendor lock-in without overengineering?

## System Design Patterns & Architectural Styles

261. How do you compare monolithic, modular monolithic, microservices, and serverless architectures?
262. What is layered architecture, and when is it appropriate?
263. What is hexagonal architecture?
264. What is clean architecture?
265. What is event-driven architecture?
266. What is CQRS, and when should it be used?
267. What is event sourcing, and what are its trade-offs?
268. What is the strangler pattern?
269. What is the sidecar pattern?
270. What is the ambassador pattern?
271. What is the adapter pattern at the architectural level?
272. What is the API composition pattern?
273. What is the backend-for-frontend pattern?
274. What is the shared-nothing architecture?
275. What is a cell-based architecture?
276. What is a multi-tier architecture?
277. What is a pipeline architecture?
278. What is a plugin architecture?
279. What is a control-plane and data-plane architecture?
280. How do you select an architectural style based on requirements?
281. How do you avoid pattern-driven overengineering?

## Concurrency, Coordination & Distributed Data

282. How do you design concurrent processing in a distributed system?
283. How do you prevent duplicate business operations?
284. How do you design distributed coordination?
285. What is a fencing token?
286. How do you handle race conditions across service instances?
287. How do you design distributed counters?
288. How do you manage concurrent updates to shared resources?
289. How do you design optimistic concurrency at the API level?
290. How do you coordinate scheduled jobs across nodes?
291. How do you prevent overlapping job executions?
292. How do you design leader-dependent workloads?
293. How do you handle ordering across partitions?
294. How do you design a distributed workflow?
295. How do you handle timeouts across nested service calls?
296. How do you propagate cancellation?
297. How do you handle resource contention?
298. How do you design concurrent rate limits?
299. How do you safely perform bulk updates?
300. How do you coordinate distributed cache updates?
301. How do you test concurrency failures?

## Search, Files, Media & Specialized Workloads

302. How do you design a scalable search system?
303. How do you choose between database search and a dedicated search engine?
304. How do you design indexing pipelines?
305. How do you handle search index consistency?
306. How do you design autocomplete and suggestion systems?
307. How do you design a file upload system for large files?
308. How do you design resumable uploads?
309. How do you design secure file storage?
310. How do you design media processing pipelines?
311. How do you design document generation at scale?
312. How do you design notification delivery?
313. How do you design email, SMS, and push notification services?
314. How do you manage notification preferences and delivery retries?
315. How do you design geospatial workloads?
316. How do you design real-time collaboration systems?
317. How do you design a leaderboard?
318. How do you design a workflow engine?
319. How do you design a scheduling system?
320. How do you design a recommendation system at a high level?
321. How do you choose specialized infrastructure for workload-specific requirements?

## Multi-Tenancy, Governance & Enterprise Architecture

322. How do you design a multi-tenant system?
323. How do you compare shared database, schema-per-tenant, and database-per-tenant approaches?
324. How do you isolate tenant data?
325. How do you manage tenant-specific configuration?
326. How do you implement tenant-aware caching?
327. How do you implement tenant-aware observability?
328. How do you prevent noisy-neighbor effects?
329. How do you design tenant provisioning and onboarding?
330. How do you manage tenant migrations?
331. How do you implement tenant-level rate limits?
332. How do you design tenant-specific encryption and key management?
333. How do you support enterprise identity integration?
334. How do you design extensibility for enterprise customers?
335. How do you govern architecture across multiple teams?
336. How do you define architecture standards without blocking delivery?
337. How do you evaluate and approve technology choices?
338. How do you manage architectural decision records?
339. How do you establish architectural fitness functions?
340. How do you design systems that support organizational change?
341. How do you balance enterprise governance with team autonomy?

## Testing, Validation & Quality Engineering

342. How do you validate a system architecture before implementation?
343. How do you design a test strategy for distributed systems?
344. What is the role of unit, integration, contract, end-to-end, and system testing?
345. How do you test service contracts?
346. How do you test failure scenarios?
347. How do you test resilience and recovery?
348. How do you test performance and scalability?
349. How do you test security at architectural boundaries?
350. How do you test database migration strategies?
351. How do you test backward compatibility?
352. How do you use production-like environments effectively?
353. How do you design synthetic test data?
354. How do you test multi-region failover?
355. How do you validate RTO and RPO?
356. How do you test asynchronous workflows?
357. How do you test event replay?
358. How do you design architecture fitness tests?
359. How do you prevent flaky integration tests?
360. How do you incorporate quality gates into CI/CD?
361. How do you measure architectural quality over time?

## Disaster Recovery, Business Continuity & Data Protection

362. How do you design a disaster recovery strategy?
363. What is the difference between RTO and RPO?
364. How do you derive RTO and RPO from business requirements?
365. How do you choose between backup-based, pilot-light, warm-standby, and active-active recovery?
366. How do you design region-level failover?
367. How do you ensure backup integrity?
368. How do you design point-in-time recovery?
369. How do you plan recovery for dependent systems?
370. How do you manage failover and failback?
371. How do you avoid split-brain during disaster recovery?
372. How do you validate disaster recovery plans?
373. How do you conduct disaster recovery exercises?
374. How do you protect against ransomware?
375. How do you design immutable backups?
376. How do you recover critical business data?
377. How do you manage data loss during failover?
378. How do you design business continuity for external dependencies?
379. How do you maintain disaster recovery documentation?
380. How do you define recovery priorities?
381. How do you continuously improve disaster recovery readiness?

## Architecture Trade-offs, Reviews & Leadership

382. How do you lead a system design review?
383. How do you evaluate multiple architectural alternatives?
384. How do you communicate architecture to executives and engineers?
385. How do you create and maintain architecture decision records?
386. How do you handle disagreement between architects?
387. How do you identify and manage technical debt?
388. How do you assess the risk of a proposed architecture?
389. How do you manage architecture changes after implementation begins?
390. How do you avoid analysis paralysis?
391. How do you defend architecture decisions using measurable criteria?
392. How do you prioritize architectural improvements?
393. How do you establish a roadmap for architecture evolution?
394. How do you influence teams without direct authority?
395. How do you coordinate architecture across distributed teams?
396. How do you assess build-versus-buy decisions?
397. How do you evaluate open-source technology risks?
398. How do you manage legacy modernization at system level?
399. How do you balance delivery deadlines with architectural quality?
400. How do you assess the long-term cost of architecture decisions?
401. How do you demonstrate architecture outcomes to leadership?

## End-to-End System Design Scenarios

402. Design a URL shortening service.
403. Design a scalable social media news feed.
404. Design a messaging and chat application.
405. Design a real-time notification platform.
406. Design an online payment processing system.
407. Design an e-commerce platform.
408. Design an inventory management system.
409. Design an online food ordering and delivery system.
410. Design a ride-hailing platform.
411. Design a video streaming platform.
412. Design a music streaming service.
413. Design a cloud file storage and sharing system.
414. Design a collaborative document editor.
415. Design a ticket booking platform.
416. Design an online banking system.
417. Design a payroll processing platform.
418. Design a multi-tenant SaaS application.
419. Design an authentication and identity platform.
420. Design a distributed logging and monitoring platform.
421. Design a metrics aggregation system.
422. Design a search engine for product catalogs.
423. Design a large-scale web crawler.
424. Design an API rate-limiting service.
425. Design a distributed job scheduler.
426. Design a workflow orchestration platform.
427. Design a notification preference and delivery system.
428. Design a real-time analytics pipeline.
429. Design a fraud detection platform.
430. Design an IoT telemetry ingestion platform.
431. Design a multi-region database-backed application.
432. Design a system that supports millions of concurrent users.
