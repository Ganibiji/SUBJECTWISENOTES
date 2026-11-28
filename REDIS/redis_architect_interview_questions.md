# Redis — Senior / Architect-Level Interview Questions

**Questions only | Comprehensive Redis question bank**

## Redis Fundamentals & Architecture

1. What is Redis, and what are its primary use cases?
2. How does Redis differ from traditional relational databases?
3. How does Redis differ from MongoDB?
4. What does in-memory data storage mean?
5. What are Redis persistence and durability trade-offs?
6. What is the Redis server architecture?
7. How does Redis process commands?
8. What is the role of the Redis event loop?
9. How does Redis handle client connections?
10. What are Redis databases and keyspaces?
11. What is the difference between Redis and a distributed cache?
12. How does Redis handle memory allocation?
13. What is the Redis keyspace?
14. What are the major Redis deployment modes?
15. What are Redis Stack capabilities at a high level?
16. How do Redis versions and feature sets affect architecture decisions?
17. What are the advantages and limitations of Redis?
18. When is Redis a good architectural choice?
19. When should Redis not be used?
20. How do you evaluate Redis as part of an enterprise architecture?

## Redis Data Types & Data Modeling

21. What Redis data types are available?
22. How do strings work in Redis?
23. How do hashes work in Redis?
24. How do lists work in Redis?
25. How do sets work in Redis?
26. How do sorted sets work in Redis?
27. How do streams work in Redis?
28. How do bitmaps work in Redis?
29. How do bitfields work in Redis?
30. How do HyperLogLog structures work?
31. How do geospatial structures work?
32. What are Redis modules?
33. How do you select a Redis data type for a use case?
34. How do you model application data in Redis?
35. How do you design key naming conventions?
36. How do you design keys for multi-tenant systems?
37. How do you manage key cardinality?
38. How do you avoid oversized values?
39. How do you model relationships with Redis data structures?
40. How do you manage data duplication in Redis?
41. How do you design Redis structures for efficient access patterns?
42. How do you manage data structure growth?
43. How do you choose between hashes and serialized strings?
44. How do you use nested or composite data representations?
45. How do you model complex business data using Redis?

## Commands, Operations & Query Patterns

46. How do you perform basic Redis CRUD operations?
47. What are the differences between SET, SETNX, and conditional SET options?
48. How do you implement atomic counters?
49. How do you increment and decrement values safely?
50. How do you implement expiration with Redis commands?
51. How do you retrieve multiple keys efficiently?
52. How do you use MGET and MSET?
53. How do you perform list operations?
54. How do you perform set operations?
55. How do you perform sorted-set operations?
56. How do you use range queries in sorted sets?
57. How do you scan keys safely in production?
58. Why should KEYS be avoided in large production keyspaces?
59. How do you use SCAN, HSCAN, SSCAN, and ZSCAN?
60. How do you implement atomic multi-command workflows?
61. How do you use Redis transactions?
62. How do you use pipelines?
63. What is the difference between pipelining and transactions?
64. How do you optimize command round trips?
65. How do you identify expensive Redis commands?
66. How do you design command usage for high throughput?
67. How do you handle command errors?
68. How do you safely delete or expire large key sets?
69. How do you manage command compatibility across Redis versions?

## TTL, Expiration & Eviction

70. How does Redis key expiration work?
71. How do TTL and PTTL differ?
72. What happens when an expiration time is reached?
73. How does Redis handle expiration internally?
74. What is passive expiration?
75. What is active expiration?
76. How do you design expiration policies?
77. When should cached data expire?
78. How do you choose TTL values?
79. What is eviction in Redis?
80. What eviction policies are available?
81. How do volatile and allkeys eviction policies differ?
82. How do LRU, LFU, random, and TTL-based eviction policies differ?
83. How does Redis approximate LRU?
84. How does Redis LFU work at a high level?
85. How do you select an eviction policy?
86. How do you handle eviction in a cache versus a data store?
87. How do you avoid unexpected eviction of critical keys?
88. How do you monitor expired and evicted keys?
89. How do you design key expiration for large workloads?
90. How do you prevent synchronized expiration storms?
91. How do you manage memory when TTLs are inconsistent?
92. How do you test expiration behavior?
93. How do expiration and persistence interact?

## Redis Caching Architecture & Patterns

94. Why is Redis commonly used as a cache?
95. What is cache-aside?
96. What is read-through caching?
97. What is write-through caching?
98. What is write-behind caching?
99. What is write-around caching?
100. What are the trade-offs between cache strategies?
101. How do you decide which data to cache?
102. How do you design cache keys?
103. How do you design cache TTLs?
104. How do you invalidate cache entries?
105. How do you handle cache consistency?
106. How do you prevent cache stampedes?
107. How do you prevent cache penetration?
108. How do you prevent cache avalanches?
109. How do you handle hot keys?
110. How do you implement negative caching?
111. How do you cache database query results?
112. How do you cache API responses?
113. How do you cache session data?
114. How do you cache tenant-specific data safely?
115. How do you cache authorization or permission data?
116. How do you handle cache warming?
117. How do you handle cache cold starts?
118. How do you measure cache effectiveness?
119. How do you design caching across multiple application layers?

## Redis Transactions, Atomicity & Lua Scripting

120. How do Redis transactions work?
121. What is MULTI and EXEC?
122. What does DISCARD do?
123. What are Redis transaction limitations?
124. How do Redis transactions differ from relational database transactions?
125. How does WATCH support optimistic concurrency?
126. How do you handle WATCH conflicts?
127. Are Redis transactions rollback-based?
128. What does atomic command execution mean in Redis?
129. When should you use Lua scripting?
130. How does Lua scripting provide atomicity?
131. What are the trade-offs of Lua scripts?
132. How do you manage script execution time?
133. How do you prevent long-running scripts from blocking Redis?
134. What is the difference between EVAL and EVALSHA?
135. How do you design idempotent Redis workflows?
136. How do you implement atomic business operations?
137. How do you handle transaction retries?
138. How do you design multi-key operations in clustered Redis?
139. How do you validate transactional correctness?

## Concurrency, Distributed Locks & Coordination

140. How do you implement distributed locks using Redis?
141. What is the purpose of SET NX with expiration?
142. How do you safely release a Redis lock?
143. Why should lock release verify ownership?
144. What is a lock token?
145. What is lock expiration, and why is it important?
146. What happens if a lock holder pauses beyond its TTL?
147. What is a fencing token?
148. What are the limitations of Redis-based distributed locks?
149. How do you evaluate Redlock?
150. What are the arguments for and against Redlock?
151. How do you implement leader election using Redis?
152. How do you coordinate distributed workers?
153. How do you prevent duplicate job execution?
154. How do you design lock renewal?
155. How do you handle lock contention?
156. How do you avoid deadlocks?
157. How do you handle lock failures and network partitions?
158. How do you design distributed counters?
159. How do you coordinate scheduled jobs using Redis?
160. How do you test distributed locking behavior?
161. How do you decide whether Redis locks are appropriate for a critical business operation?

## Redis Persistence & Durability

162. What persistence mechanisms does Redis support?
163. What is RDB persistence?
164. What is AOF persistence?
165. How does RDB snapshotting work?
166. How does AOF logging work?
167. What is the difference between RDB and AOF?
168. What is the role of fsync in AOF?
169. What are AOF rewrite operations?
170. What are the trade-offs of RDB snapshots?
171. What are the trade-offs of AOF persistence?
172. How do you choose a persistence strategy?
173. How do you combine RDB and AOF?
174. What is the impact of persistence on latency?
175. How do you monitor persistence operations?
176. How do you recover Redis after a crash?
177. How do you validate persistence recovery?
178. How do you manage disk space for persistence files?
179. How do you back up Redis data?
180. How do you restore Redis data?
181. How do you design Redis for data that must not be lost?
182. How do you evaluate Redis versus a durable database?
183. How do you plan persistence for large datasets?
184. How do you handle persistence during upgrades?
185. How do you test durability guarantees?

## Replication, High Availability & Failover

186. How does Redis replication work?
187. What is primary-replica replication?
188. How does Redis replication synchronize data?
189. What is replication backlog?
190. How does partial synchronization work?
191. What happens when a replica reconnects?
192. How do you monitor replication lag?
193. What is Redis Sentinel?
194. What responsibilities does Sentinel perform?
195. How does Sentinel detect failures?
196. How does Sentinel perform failover?
197. What is quorum in Sentinel?
198. How do Sentinel deployments avoid false failovers?
199. How do you configure Sentinel?
200. What are the limitations of Sentinel?
201. How do you design Redis high availability?
202. How do you handle failover-related data loss?
203. How do you design application connection behavior during failover?
204. How do you test failover?
205. How do you perform Redis maintenance without unnecessary downtime?
206. How do you upgrade a replicated Redis deployment?
207. How do you monitor replica health?
208. How do you design recovery after failover?
209. How do you evaluate Redis HA guarantees for business-critical systems?

## Redis Cluster & Horizontal Scaling

210. What is Redis Cluster?
211. When should you use Redis Cluster?
212. How does Redis Cluster distribute data?
213. What are hash slots?
214. How does CRC16 hash-slot mapping work at a high level?
215. What are hash tags?
216. How do hash tags influence key placement?
217. How do you design keys for multi-key operations in Redis Cluster?
218. What are the limitations of multi-key commands in Cluster?
219. What are cluster nodes and node roles?
220. How does Redis Cluster handle node failures?
221. How does Redis Cluster perform failover?
222. How does cluster slot migration work?
223. How do you reshard a Redis Cluster?
224. How do you add nodes to a cluster?
225. How do you remove nodes from a cluster?
226. How do you balance slots?
227. How do you handle hot slots?
228. How do you monitor cluster health?
229. How do you design client-side routing?
230. How do cluster-aware clients handle MOVED and ASK responses?
231. How do you manage cross-slot errors?
232. How do you scale Redis Cluster capacity?
233. How do you plan cluster upgrades?
234. How do you design Redis Cluster for multi-tenant workloads?

## Pub/Sub, Streams & Messaging

235. How does Redis Pub/Sub work?
236. What are the limitations of Redis Pub/Sub?
237. Is Redis Pub/Sub durable?
238. When should you use Redis Pub/Sub?
239. How do Redis Streams work?
240. How do streams differ from Pub/Sub?
241. What are stream IDs?
242. How do consumer groups work?
243. What is a pending entries list?
244. How do consumers acknowledge messages?
245. How do you use XACK?
246. How do you inspect pending messages?
247. How do you recover messages from failed consumers?
248. How do you implement message retries?
249. How do you manage poison messages?
250. How do you design dead-letter processing with streams?
251. How do you scale stream consumers?
252. How do you handle stream trimming?
253. How do you design message retention?
254. How do you handle duplicate stream processing?
255. How do you design idempotent stream consumers?
256. How do you handle ordering in streams?
257. How do you monitor consumer lag?
258. How do you choose Redis Streams versus Kafka or RabbitMQ?
259. How do you use Redis messaging in an enterprise architecture?

## Rate Limiting, Counters & Abuse Protection

260. How do you implement rate limiting with Redis?
261. How do you implement a fixed-window rate limiter?
262. How do you implement a sliding-window rate limiter?
263. How do you implement a token-bucket rate limiter?
264. How do you implement a leaky-bucket rate limiter?
265. What are the trade-offs between rate-limiting algorithms?
266. How do you implement global rate limits?
267. How do you implement per-user rate limits?
268. How do you implement per-tenant rate limits?
269. How do you implement per-IP rate limits?
270. How do you implement API throttling?
271. How do you enforce concurrent request limits?
272. How do you implement atomic rate-limit updates?
273. How do you handle rate limiting in Redis Cluster?
274. How do you design rate limiting across regions?
275. How do you handle Redis failure in a rate-limiting system?
276. How do you prevent abuse of counters?
277. How do you monitor rate-limit behavior?
278. How do you test rate-limiting correctness?
279. How do you select rate-limit thresholds?

## Memory Management, Capacity & Performance

280. How do you estimate Redis memory requirements?
281. How do you calculate memory overhead for Redis keys and values?
282. How do you estimate capacity for a cache workload?
283. How do you estimate capacity for a persistent Redis workload?
284. What is maxmemory?
285. How do you configure maxmemory?
286. How do you monitor Redis memory?
287. What is memory fragmentation?
288. How do you identify memory fragmentation?
289. How do you manage fragmentation?
290. How do you diagnose memory growth?
291. How do you identify large keys?
292. How do you identify hot keys?
293. What is the impact of large collections on Redis performance?
294. How do you optimize Redis data structures for memory?
295. How do you use MEMORY commands for diagnostics?
296. How do you manage memory overhead from replication?
297. How does persistence affect memory consumption?
298. How do you benchmark Redis?
299. How do you monitor latency?
300. How do you use latency monitoring tools?
301. How do you identify slow commands?
302. How do you optimize command complexity?
303. How do you manage connection counts?
304. How do you design Redis for low-latency workloads?

## Security, Authentication & Network Controls

305. How do you secure Redis in production?
306. Why should Redis not be exposed directly to the public internet?
307. How does Redis ACL work?
308. How do you create least-privilege Redis users?
309. How do you restrict commands through ACLs?
310. How do you restrict key patterns through ACLs?
311. How do you manage Redis authentication?
312. How do you configure TLS?
313. How do you secure client connections?
314. How do you manage Redis secrets?
315. How do you rotate credentials?
316. How do you secure Redis network access?
317. How do you isolate Redis environments?
318. How do you protect against unauthorized commands?
319. How do you audit Redis access?
320. How do you manage security in Redis Cluster?
321. How do you secure Redis in containers?
322. How do you secure managed Redis services?
323. How do you design tenant isolation?
324. How do you handle security incidents involving Redis?
325. How do you perform Redis security hardening?

## Redis Observability, Monitoring & Troubleshooting

326. What metrics should be monitored in Redis?
327. How do you monitor cache hit and miss rates?
328. How do you monitor key expiration?
329. How do you monitor eviction rates?
330. How do you monitor memory usage?
331. How do you monitor CPU utilization?
332. How do you monitor command latency?
333. How do you monitor connection counts?
334. How do you monitor replication health?
335. How do you monitor Sentinel?
336. How do you monitor Redis Cluster?
337. How do you monitor persistence operations?
338. How do you monitor stream consumer groups?
339. How do you monitor Pub/Sub channels?
340. How do you identify slow commands?
341. How do you diagnose latency spikes?
342. How do you troubleshoot connection failures?
343. How do you troubleshoot memory exhaustion?
344. How do you troubleshoot replication issues?
345. How do you troubleshoot cluster failover?
346. How do you build Redis operational dashboards?
347. How do you design Redis alerting?
348. How do you conduct Redis root-cause analysis?
349. How do you establish operational SLOs for Redis?

## Redis in Application Architecture & Java Integration

350. How do you integrate Redis with a Spring Boot application?
351. How do you choose between Lettuce and Jedis?
352. What are the architectural differences between Lettuce and Jedis?
353. How does connection pooling work with Redis clients?
354. How do you configure Redis connection pools?
355. How do you configure Redis in application profiles?
356. How do you manage Redis connection timeouts?
357. How do you handle Redis exceptions in application services?
358. How do you design Redis repository abstractions?
359. How do you use Spring Data Redis?
360. How do you configure serializers?
361. What are the risks of Java serialization in Redis?
362. How do you choose JSON, string, or binary serialization?
363. How do you manage Redis key prefixes?
364. How do you implement cache annotations in Spring?
365. How do you manage cache invalidation from application code?
366. How do you use Redis transactions with Spring?
367. How do you use Redis Lua scripts from Java?
368. How do you implement distributed locking in Spring Boot?
369. How do you integrate Redis with messaging?
370. How do you test Redis integration using Testcontainers?
371. How do you manage Redis configuration across dev, test, and production?
372. How do you design Redis integration for a modular monolith?
373. How do you prevent Redis-specific implementation details from spreading through application code?

## Redis Testing, Deployment & Operations

374. How do you test Redis-backed applications?
375. How do you test caching behavior?
376. How do you test expiration?
377. How do you test eviction?
378. How do you test distributed locks?
379. How do you test rate limiting?
380. How do you test Redis transactions?
381. How do you test Redis Streams consumers?
382. How do you test failover?
383. How do you test replication lag?
384. How do you test persistence and recovery?
385. How do you test memory limits?
386. How do you test performance under load?
387. How do you test Redis Cluster behavior?
388. How do you deploy Redis using containers?
389. How do you manage Redis configuration in Docker?
390. How do you deploy Redis in Kubernetes?
391. How do you manage Redis upgrades?
392. How do you plan Redis version compatibility?
393. How do you automate Redis operations?
394. How do you manage Redis environments?
395. How do you design operational runbooks?
396. How do you plan Redis maintenance?
397. How do you establish production readiness for Redis?

## Redis Enterprise, Managed Services & Cloud

398. What is Redis Enterprise at a high level?
399. What is the difference between Redis open-source deployments and managed Redis services?
400. How do you evaluate managed Redis offerings?
401. How do you choose a managed Redis tier?
402. How do you evaluate Redis Cloud?
403. How do you evaluate AWS ElastiCache for Redis-compatible workloads?
404. How do you evaluate Azure managed Redis offerings?
405. How do you evaluate Google Cloud managed Redis offerings?
406. How do managed services change operational responsibilities?
407. How do you design private connectivity for managed Redis?
408. How do you manage managed-service authentication?
409. How do you design managed Redis high availability?
410. How do you manage managed Redis backups?
411. How do you plan managed Redis scaling?
412. How do you manage cloud-region failover?
413. How do you evaluate cost for managed Redis?
414. How do you avoid vendor lock-in?
415. How do you migrate between Redis managed services?
416. How do you validate feature compatibility?
417. How do you design Redis cloud architecture for enterprise applications?

## Multi-Tenancy, Governance & Enterprise Design

418. How do you design Redis for multi-tenant applications?
419. How do you isolate tenant keys?
420. How do you design tenant-specific key prefixes?
421. How do you enforce tenant-aware access controls?
422. How do you prevent tenant cache collisions?
423. How do you design tenant-level cache invalidation?
424. How do you manage tenant-specific TTLs?
425. How do you design tenant-level rate limits?
426. How do you prevent noisy-neighbor effects?
427. How do you manage tenant-level memory usage?
428. How do you partition tenants across Redis clusters?
429. How do you manage tenant provisioning?
430. How do you handle tenant offboarding and key deletion?
431. How do you design tenant-level monitoring?
432. How do you manage tenant data privacy?
433. How do you establish Redis architecture standards?
434. How do you govern Redis use across teams?
435. How do you prevent Redis from becoming a shared architectural bottleneck?
436. How do you document Redis design decisions?
437. How do you evaluate Redis enterprise readiness?

## Redis Architecture Scenarios & Case Studies

438. Design Redis caching for a high-volume e-commerce application.
439. Design Redis caching for a payroll application.
440. Design a distributed rate-limiting service using Redis.
441. Design a session-management platform using Redis.
442. Design a real-time leaderboard using Redis.
443. Design a notification system using Redis Streams.
444. Design a job queue using Redis data structures.
445. Design a distributed lock service using Redis.
446. Design a high-availability Redis architecture.
447. Design a Redis Cluster for a large-scale application.
448. Design a cache for a multi-tenant SaaS platform.
449. Design a Redis-based shopping cart.
450. Design Redis for API response caching.
451. Design Redis for database query caching.
452. Design Redis for user presence and online status.
453. Design Redis for real-time analytics counters.
454. Design Redis for an IoT ingestion platform.
455. Design Redis for a high-throughput event processing workload.
456. Design Redis for geographically distributed applications.
457. Design Redis disaster recovery for a critical enterprise system.
