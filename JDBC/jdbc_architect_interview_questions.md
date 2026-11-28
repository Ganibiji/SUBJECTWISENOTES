# JDBC – Senior Java Developer & Java Architect Interview Questions

**Target:** Senior Java Engineers, Java Architects, Database Application Architects, and 15+ year professionals

**Total Questions:** 200
**Format:** Questions only

## JDBC Fundamentals and Architecture

1. What is JDBC, and what role does it play in Java database access?
2. Explain the JDBC architecture and its major components.
3. What are JDBC drivers, and what are the different driver types historically defined by JDBC?
4. How does a JDBC driver communicate with a database?
5. What are the responsibilities of DriverManager, DataSource, Connection, Statement, and ResultSet?
6. How does JDBC fit into a layered enterprise application architecture?
7. What are the differences between JDBC and higher-level persistence abstractions?
8. How has JDBC evolved across major Java versions?
9. What are the advantages and limitations of using JDBC directly?
10. How would you establish JDBC standards for a large enterprise application?

## Connection Management and DataSource

11. How do you establish a JDBC connection using DriverManager?
12. Why is DataSource generally preferred over DriverManager in enterprise applications?
13. What is the difference between a basic DataSource, pooled DataSource, and XADataSource?
14. How does connection pooling work?
15. What is the lifecycle of a pooled JDBC connection?
16. Why should applications close connections even when connection pooling is enabled?
17. How should database connection configuration be externalized?
18. How can connection pool sizing be determined?
19. What causes connection pool exhaustion, and how would you diagnose it?
20. How would you design connection management for a high-traffic Java application?

## Connection Pooling and Production Operations

21. How do HikariCP and other JDBC connection pools manage connections?
22. What are minimum idle, maximum pool size, connection timeout, idle timeout, and max lifetime?
23. How should pool sizing be balanced against database capacity and application concurrency?
24. What is connection leak detection, and how can it be used?
25. How can pool metrics be monitored in production?
26. How can connection validation and keepalive settings help prevent stale connections?
27. How can pool configuration differ across development, test, and production environments?
28. What are the risks of configuring excessively large connection pools?
29. How would you investigate slow connection acquisition?
30. How would you handle pool behavior during database outages and recovery?

## Statement, PreparedStatement, and CallableStatement

31. What are Statement, PreparedStatement, and CallableStatement?
32. When should PreparedStatement be preferred over Statement?
33. How does PreparedStatement help prevent SQL injection?
34. How are parameter placeholders used in prepared SQL statements?
35. Can PreparedStatement parameters represent table names, column names, or SQL keywords?
36. How should dynamic SQL identifiers be handled safely?
37. How does CallableStatement invoke stored procedures and functions?
38. How can PreparedStatement be reused efficiently?
39. What are the limitations of prepared statements in dynamic query construction?
40. How would you design a reusable SQL execution layer using JDBC statements?

## ResultSet and Data Mapping

41. What is a ResultSet, and how do its cursor and navigation modes work?
42. What are forward-only, scroll-insensitive, and scroll-sensitive ResultSets?
43. What are read-only and updatable ResultSets?
44. How do ResultSet concurrency and fetch direction settings affect behavior?
45. How should ResultSet resources be managed?
46. What is the difference between getObject(), typed getters, and handling SQL NULL values?
47. How can ResultSet data be mapped to domain objects?
48. What are RowMapper-style abstractions, and how can they be implemented without a framework?
49. How can ResultSet processing avoid loading large datasets into memory?
50. How would you design a maintainable JDBC mapping strategy for complex domain models?

## SQL Execution and Query Design

51. How does JDBC execute SQL statements?
52. How should SQL queries be separated from Java application code?
53. How can dynamic query construction be designed safely?
54. How can query parameters be bound and typed correctly?
55. How should database-specific SQL be handled in a multi-database application?
56. How can SQL execution time and query behavior be monitored?
57. How can indexes, execution plans, and query tuning be incorporated into JDBC application diagnostics?
58. How should pagination be implemented using JDBC and SQL?
59. How would you design a query execution abstraction that remains transparent and debuggable?
60. How would you diagnose a JDBC query that is slow only in production?

## Transactions and Transaction Management

61. What is a database transaction, and how does JDBC manage transaction boundaries?
62. What is auto-commit mode, and when should it be disabled?
63. How do commit() and rollback() work?
64. How should transaction boundaries be designed in Java application layers?
65. How does JDBC transaction management differ from framework-managed transactions?
66. What are isolation levels, and how do they affect concurrent transactions?
67. What are dirty reads, non-repeatable reads, phantom reads, and lost updates?
68. How should rollback behavior be implemented when exceptions occur?
69. What are savepoints, and when can they be useful?
70. How would you design a transaction strategy for a complex business operation?

## Isolation, Locking, and Concurrency

71. How do JDBC transaction isolation levels map to database behavior?
72. What are optimistic and pessimistic locking?
73. How can JDBC applications avoid lost updates?
74. How should lock timeouts be handled?
75. What are deadlocks, and how can application-level transaction design reduce their likelihood?
76. How should transaction duration be minimized?
77. Why should external API calls generally be avoided inside database transactions?
78. How can concurrent JDBC requests affect connection pool and database capacity?
79. How would you diagnose database locking issues from a Java application perspective?
80. How would you design safe concurrent data updates using JDBC?

## Batch Processing and Bulk Operations

81. What is JDBC batch processing?
82. How do addBatch() and executeBatch() work?
83. When should batching be used for inserts, updates, and deletes?
84. How can batch size affect memory, throughput, and transaction duration?
85. How should batch failures and partial results be handled?
86. What is BatchUpdateException, and how can its update counts be interpreted?
87. How do driver-specific batch behaviors affect portability?
88. How can large bulk operations be designed to avoid long transactions?
89. How would you benchmark JDBC batch processing?
90. How would you design a high-volume bulk import using JDBC?

## CallableStatement and Stored Procedures

91. How does CallableStatement invoke database procedures and functions?
92. How are IN, OUT, and INOUT parameters handled?
93. How are JDBC parameter types registered for output values?
94. How can multiple ResultSets and update counts be processed?
95. How should stored procedure errors be mapped to application exceptions?
96. How should Java applications manage database-specific procedure contracts?
97. What are the trade-offs between stored procedures and application-side business logic?
98. How can stored procedure calls be tested and versioned?
99. How should JDBC support legacy database procedures?
100. How would you design a Java service that integrates with a large stored-procedure-based legacy system?

## SQL Types, NULL, and Type Conversion

101. How do JDBC types map to Java types?
102. How should SQL NULL values be handled?
103. How does wasNull() work, and when is it required?
104. How should BigDecimal be used for monetary and decimal values?
105. How are date, time, timestamp, and time-zone values handled through JDBC?
106. How can database-specific types such as JSON, arrays, enums, and UUIDs be handled?
107. How should type conversion logic be centralized and tested?
108. What are the risks of implicit type conversion?
109. How can type mapping remain consistent across multiple database vendors?
110. How would you design a type-safe JDBC data access layer?

## Metadata and Database Introspection

111. How does DatabaseMetaData work?
112. How can JDBC discover tables, columns, indexes, constraints, and database capabilities?
113. How does ResultSetMetaData help with dynamic result processing?
114. What are the use cases for metadata-driven data access?
115. How should metadata access be cached or optimized?
116. How can metadata-driven applications avoid database-vendor coupling?
117. How should schema introspection be used in migration or reporting tools?
118. What are the risks of relying on runtime metadata for business logic?
119. How would you build a generic JDBC schema inspection tool?
120. How would you use metadata to support database migration or validation tooling?

## Resource Management and Error Handling

121. Which JDBC resources must be closed, and in what order?
122. How does try-with-resources manage JDBC resources?
123. What happens when multiple resources throw exceptions during closing?
124. How should SQLException be analyzed and handled?
125. What are SQLState and vendor error codes?
126. How should transient and non-transient database errors be distinguished?
127. How should JDBC exceptions be translated into domain or application exceptions?
128. How can resource leaks occur in JDBC code?
129. How would you establish a consistent JDBC error-handling policy?
130. How would you investigate a production incident involving leaked connections or statements?

## Security and SQL Injection Prevention

131. How does PreparedStatement prevent common SQL injection attacks?
132. What SQL injection risks remain when using PreparedStatement?
133. How should dynamic sorting, filtering, table names, and column names be validated?
134. How should database credentials be managed in Java applications?
135. How can database least-privilege access be enforced?
136. How should sensitive data be protected in SQL logs and application logs?
137. How should JDBC support TLS and database connection encryption?
138. How can JDBC code avoid exposing database errors and sensitive details to clients?
139. How should database access security be reviewed and tested?
140. How would you design secure JDBC access for a multi-tenant enterprise application?

## Performance, Fetching, and Streaming

141. What is fetch size, and how does it affect JDBC result processing?
142. How do fetch size and row buffering behavior vary across JDBC drivers?
143. How can large ResultSets be streamed or processed incrementally?
144. What are the trade-offs between cursor-based processing and materializing result data?
145. How can JDBC avoid excessive object creation during large queries?
146. How can prepared statement caching improve performance?
147. What are the risks of statement caching?
148. How can network round trips and database latency affect JDBC performance?
149. How should JDBC performance be benchmarked under realistic load?
150. How would you optimize a JDBC reporting operation that processes millions of rows?

## Driver Behavior and Database Portability

151. How can JDBC drivers differ in their implementation and behavior?
152. How should JDBC driver versions be managed?
153. How can driver-specific behavior affect batching, streaming, transactions, and type conversion?
154. How should a Java application handle vendor-specific SQL features?
155. What are the trade-offs between portability and database-specific optimization?
156. How can JDBC applications detect database capabilities?
157. How should database migrations and driver upgrades be tested?
158. How would you support PostgreSQL and SQL Server through the same JDBC application?
159. How can driver regressions be detected during application upgrades?
160. How would you establish a database portability strategy for an enterprise Java platform?

## JDBC Testing and Diagnostics

161. How should JDBC data access code be unit tested?
162. How do integration tests validate real JDBC behavior?
163. How can Testcontainers support JDBC testing?
164. How should transaction rollback and commit behavior be tested?
165. How can batch execution and failure scenarios be tested?
166. How should JDBC connection pool behavior be tested?
167. How can SQL logging be configured without exposing sensitive data?
168. How should database query metrics and traces be captured?
169. How would you diagnose a JDBC connection timeout, query timeout, or socket timeout?
170. How would you build a comprehensive JDBC testing and observability strategy?

## Architecture and Reusable Data Access Design

171. How should JDBC code be organized into repository, service, and transaction layers?
172. How can JDBC repositories avoid leaking database implementation details into domain logic?
173. How should reusable JDBC utility abstractions be designed?
174. What are the trade-offs between a generic repository and query-specific repositories?
175. How can row mapping, SQL execution, parameter binding, and transaction logic be separated?
176. How should JDBC code support modular monoliths and microservices?
177. How can JDBC coexist with JPA or Hibernate in the same application?
178. How should JDBC data access be versioned, documented, and governed?
179. How would you design a JDBC library for reuse across multiple enterprise applications?
180. How would you review a JDBC architecture for maintainability, performance, security, and operational readiness?

## Real-World Enterprise Scenarios

181. How would you investigate an application that exhausts its database connection pool?
182. How would you optimize a JDBC application that performs thousands of individual inserts?
183. How would you redesign a JDBC query that loads an excessive amount of data into memory?
184. How would you handle a database outage while preserving application stability?
185. How would you migrate legacy JDBC code that uses Statement and concatenated SQL?
186. How would you introduce connection pooling into a legacy Java application?
187. How would you migrate a SQL Server JDBC application to PostgreSQL?
188. How would you manage JDBC transactions for a payroll processing workflow?
189. How would you investigate slow database calls across multiple Java service layers?
190. How would you modernize a legacy JDBC codebase without changing business behavior?

## Practical JDBC Exercises and Architecture Reviews

191. Implement a reusable JDBC connection and resource-management pattern using try-with-resources.
192. Create a PreparedStatement-based CRUD implementation with safe parameter binding.
193. Implement a RowMapper abstraction for mapping ResultSet rows into domain objects.
194. Design a batch insert implementation with configurable batch size and transaction handling.
195. Implement a stored procedure call with IN and OUT parameters.
196. Design a transaction-safe transfer operation with rollback and exception handling.
197. Implement pagination and filtering with safe dynamic SQL construction.
198. Design a streaming JDBC report that processes large datasets without excessive memory consumption.
199. Review a JDBC implementation with connection leaks, unsafe SQL concatenation, and poor exception handling.
200. Design an enterprise JDBC architecture with pooling, observability, transactions, security, testing, and performance controls.
