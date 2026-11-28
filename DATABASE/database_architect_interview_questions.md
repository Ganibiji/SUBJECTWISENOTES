# Database – Senior / Architect-Level Interview Questions

**Target:** Senior Engineers, Technical Leads, Database Architects, Software Architects (15+ years)

**Questions only — no answers.**

## 1. Database Fundamentals & Architecture

1. What is a database, and what role does it play in an enterprise application architecture?
2. How do databases differ from database management systems?
3. What are the major database categories?
4. How do relational, document, key-value, graph, and columnar databases differ?
5. What are OLTP and OLAP workloads?
6. How do transactional and analytical databases differ?
7. What are the major components of a database engine?
8. What are the responsibilities of a database server?
9. What is the difference between logical and physical data architecture?
10. What are database instances, schemas, tables, views, and materialized views?
11. How do database architecture and application architecture interact?
12. What factors influence database technology selection?
13. How do you evaluate a database for an enterprise system?
14. What are the trade-offs of centralized and distributed databases?
15. How would you design a database architecture for a large enterprise application?

## 2. Relational Data Modeling & Design

1. What are entities, attributes, and relationships in relational modeling?
2. How do you identify entities from business requirements?
3. What are primary keys and foreign keys?
4. What are candidate keys, alternate keys, and composite keys?
5. What is a surrogate key, and when is it appropriate?
6. What is a natural key, and what are its risks?
7. How do you model one-to-one, one-to-many, and many-to-many relationships?
8. How do you model recursive relationships?
9. How do you model hierarchical data?
10. What is referential integrity?
11. How do database constraints enforce integrity?
12. What are weak entities and associative entities?
13. How do you model a many-to-many relationship with attributes?
14. How do you model historical data?
15. How do you design a database schema from a domain model?
16. How would you review a complex enterprise data model?

## 3. Normalization & Denormalization

1. What is database normalization?
2. Explain first normal form.
3. Explain second normal form.
4. Explain third normal form.
5. What is BCNF?
6. What are fourth and fifth normal forms?
7. What are functional dependencies?
8. How do functional dependencies influence schema design?
9. What are the advantages of normalization?
10. What are the trade-offs of normalization?
11. When should denormalization be considered?
12. What are common denormalization strategies?
13. How can denormalization affect data consistency?
14. How do you identify over-normalized or under-normalized schemas?
15. How would you balance normalization and performance in an enterprise database?

## 4. SQL Fundamentals & Query Design

1. What are the major SQL statement categories?
2. How do DDL, DML, DCL, and TCL differ?
3. How do SELECT, INSERT, UPDATE, and DELETE work?
4. What is the difference between WHERE and HAVING?
5. How do GROUP BY and aggregate functions work?
6. How do joins work?
7. How do INNER, LEFT, RIGHT, and FULL joins differ?
8. What are cross joins and self joins?
9. What is the difference between UNION and UNION ALL?
10. How do subqueries work?
11. What are correlated subqueries?
12. How do EXISTS and IN differ?
13. How do NULL values affect SQL expressions?
14. What is three-valued logic?
15. How do CASE expressions work?
16. How do you write maintainable and efficient SQL?

## 5. Advanced SQL, Window Functions & CTEs

1. What are common table expressions?
2. How do recursive CTEs work?
3. What are window functions?
4. How do ROW_NUMBER, RANK, and DENSE_RANK differ?
5. How do LEAD and LAG work?
6. How do window frames work?
7. How do partitioning and ordering influence window functions?
8. How do you calculate running totals?
9. How do you calculate moving averages?
10. How do you identify gaps and islands in SQL?
11. How do you query hierarchical data using recursive CTEs?
12. How do pivot and unpivot operations work?
13. How do lateral joins or APPLY-style operations work?
14. How do you rewrite complex SQL for clarity and performance?
15. How would you use advanced SQL to solve complex reporting requirements?

## 6. Indexing & Query Optimization

1. What is a database index?
2. How do B-tree and hash indexes differ?
3. What are clustered and nonclustered indexes?
4. How do composite indexes work?
5. Why does column order matter in composite indexes?
6. What is the leftmost-prefix principle?
7. What are covering indexes?
8. What are partial, filtered, expression, and function-based indexes?
9. How do unique indexes differ from unique constraints?
10. How do indexes affect INSERT, UPDATE, and DELETE operations?
11. How do you identify missing or redundant indexes?
12. What is index selectivity?
13. How do statistics influence query optimization?
14. What is a query execution plan?
15. How do you interpret an execution plan?
16. What are table scans, index scans, and index seeks?
17. What is parameter sniffing or plan sensitivity?
18. How do you optimize slow SQL queries?
19. How do you diagnose join performance issues?
20. How would you establish indexing standards for an enterprise database?

## 7. Transactions & ACID

1. What is a database transaction?
2. Explain ACID properties.
3. How does atomicity work?
4. How does consistency work?
5. How does isolation work?
6. How does durability work?
7. What are transaction boundaries?
8. How do autocommit and explicit transactions differ?
9. What happens when a transaction is rolled back?
10. What are savepoints?
11. How do nested transaction concepts differ from database savepoints?
12. What are long-running transactions, and why are they risky?
13. How do transactions affect locks and resource usage?
14. How do you design transactional workflows?
15. How would you manage transactions in a high-throughput application?

## 8. Isolation Levels, Locking & Concurrency

1. What are database isolation levels?
2. Explain READ UNCOMMITTED.
3. Explain READ COMMITTED.
4. Explain REPEATABLE READ.
5. Explain SERIALIZABLE.
6. What are dirty reads, non-repeatable reads, and phantom reads?
7. What is a lost update?
8. What is write skew?
9. How do optimistic and pessimistic locking differ?
10. How do row-level and table-level locks differ?
11. What are shared and exclusive locks?
12. What is lock escalation?
13. What are deadlocks?
14. How does a database detect and resolve deadlocks?
15. How do you prevent and troubleshoot deadlocks?
16. How do isolation levels differ across database engines?
17. What are MVCC and snapshot-based concurrency control?
18. How do lock timeouts and transaction timeouts work?
19. How would you design concurrency control for critical business data?

## 9. Constraints, Data Integrity & Validation

1. What are primary key, foreign key, unique, check, and not-null constraints?
2. How do constraints differ from application validation?
3. Why should critical integrity rules be enforced in the database?
4. What is cascading referential action?
5. How do ON DELETE and ON UPDATE actions work?
6. What are deferred constraints?
7. How do constraints affect bulk data operations?
8. How do you implement conditional integrity rules?
9. How do you handle integrity violations in an application?
10. What are the risks of disabling constraints?
11. How do you validate legacy data before enforcing constraints?
12. How do you safely introduce new constraints into a large table?
13. How do database constraints support concurrent applications?
14. How do you design data integrity across multiple tables?
15. How would you enforce business-critical data consistency?

## 10. Stored Procedures, Functions, Triggers & Views

1. What are stored procedures?
2. How do stored procedures and functions differ?
3. What are the advantages and disadvantages of database-side logic?
4. What are triggers?
5. What are before, after, and instead-of triggers?
6. What are the risks of trigger-based business logic?
7. How do triggers affect performance and observability?
8. What are views?
9. What are materialized views?
10. How do views and materialized views differ?
11. How do you refresh materialized views?
12. How do stored procedures support transaction control?
13. How do you version database routines?
14. How do you test stored procedures and triggers?
15. How would you decide whether logic belongs in the application or database?

## 11. Database Security & Access Control

1. What are database authentication and authorization?
2. How do database users, roles, and privileges work?
3. What is the principle of least privilege?
4. How do you separate application, migration, reporting, and administrator accounts?
5. Why should application accounts not own the database?
6. How do you secure database connections?
7. How does TLS protect database traffic?
8. How do you manage database credentials and secrets?
9. How do you implement column-level and row-level security?
10. How do you protect sensitive and personally identifiable data?
11. How do encryption at rest and encryption in transit differ?
12. How do audit logs support database security?
13. How do you prevent SQL injection?
14. How do parameterized queries help prevent injection?
15. How do you secure stored procedures and dynamic SQL?
16. How would you design database access control for a multi-tenant enterprise application?

## 12. Database Backup, Recovery & Disaster Recovery

1. What are database backups?
2. How do full, differential, and incremental backups differ?
3. What are transaction log backups?
4. What is point-in-time recovery?
5. What are RPO and RTO?
6. How do backup retention policies work?
7. How do you validate backup integrity?
8. Why are backup restore tests essential?
9. What is a recovery strategy?
10. How do crash recovery and media recovery differ?
11. How do database logs support recovery?
12. How do you recover from accidental data deletion?
13. How do you plan disaster recovery across regions?
14. How do backup strategies differ for large databases?
15. How would you design an enterprise database backup and disaster recovery plan?

## 13. Replication, High Availability & Failover

1. What is database replication?
2. How do synchronous and asynchronous replication differ?
3. What are primary-replica architectures?
4. What are multi-primary architectures?
5. What is replication lag?
6. How does replication lag affect application behavior?
7. How do read replicas support scalability?
8. What are the risks of reading from replicas?
9. What is database failover?
10. How do automatic and manual failover differ?
11. What is a quorum?
12. How do availability and consistency trade-offs influence replication?
13. What are common split-brain scenarios?
14. How do you test database failover?
15. How would you design a highly available database architecture?

## 14. Partitioning, Sharding & Distributed Databases

1. What is table partitioning?
2. How do range, list, hash, and composite partitioning differ?
3. What are partition pruning and partition elimination?
4. How does partitioning affect indexes and query plans?
5. What is sharding?
6. How does partitioning differ from sharding?
7. What are shard keys?
8. How do you select a shard key?
9. What are shard hotspots?
10. How do cross-shard queries work?
11. How do cross-shard transactions work?
12. How do data rebalancing and shard migration work?
13. What is distributed query processing?
14. What are the trade-offs of distributed databases?
15. How would you design a database for horizontal scale?

## 15. Database Performance, Capacity & Resource Management

1. What are common database performance bottlenecks?
2. How do CPU, memory, disk I/O, and network affect database performance?
3. How do buffer caches work?
4. How does database memory management affect query performance?
5. How do connection pools affect database capacity?
6. How do you calculate database connection capacity?
7. What causes connection pool exhaustion?
8. How do you monitor database throughput and latency?
9. How do you identify resource contention?
10. How do you perform capacity planning?
11. How do workload patterns influence sizing?
12. How do you optimize high-volume insert workloads?
13. How do you optimize read-heavy workloads?
14. How do you manage database growth?
15. How would you create a database performance tuning strategy?

## 16. Data Warehousing, Analytics & Reporting

1. What is a data warehouse?
2. How do OLTP and OLAP differ?
3. What is a star schema?
4. What is a snowflake schema?
5. What are fact and dimension tables?
6. What are measures and attributes?
7. What are slowly changing dimensions?
8. How do Type 1, Type 2, and Type 3 dimensions differ?
9. What is a data mart?
10. How do ETL and ELT differ?
11. How do batch and streaming ingestion differ?
12. What is a staging area?
13. How do data warehouse partitioning and indexing differ from OLTP practices?
14. How do you design reporting queries without impacting transactional workloads?
15. How would you design an enterprise reporting and analytics database?

## 17. Database Migration & Schema Evolution

1. What is database schema migration?
2. Why should database changes be version-controlled?
3. How do migration tools such as Flyway and Liquibase work?
4. How do forward-only migrations differ from rollback-oriented migrations?
5. How do you design backward-compatible schema changes?
6. What is the expand-and-contract migration pattern?
7. How do you add a column to a large production table safely?
8. How do you migrate data while maintaining application availability?
9. How do you manage schema changes across multiple application versions?
10. How do you handle database migrations in CI/CD?
11. How do you manage migration failure and recovery?
12. How do you migrate databases between engines?
13. How do you validate data during migration?
14. How do you plan zero-downtime migrations?
15. How would you govern database schema changes across teams?

## 18. Data Types, Sequences & Advanced Data Features

1. How do integer, decimal, floating-point, and numeric data types differ?
2. How do precision and scale work for decimal types?
3. How do date, time, timestamp, and timezone-aware types differ?
4. How should timezone data be stored?
5. How do text and binary data types differ?
6. How do JSON and JSONB-style data types differ across engines?
7. When should JSON columns be used instead of relational tables?
8. What are database sequences?
9. How do sequences differ from identity columns?
10. What are generated columns?
11. What are arrays and database-specific composite types?
12. How do database-specific data types affect portability?
13. How do spatial data types and spatial indexes work?
14. How do full-text indexes work?
15. How would you select and standardize data types across an enterprise schema?

## 19. Database Monitoring, Diagnostics & Observability

1. What database metrics should be monitored?
2. How do you monitor query latency and throughput?
3. How do you monitor connection pools?
4. How do you identify blocking sessions?
5. How do you identify deadlocks?
6. How do you monitor lock waits?
7. How do you identify slow queries?
8. How do database query logs help diagnostics?
9. How do execution-plan monitoring and query statistics help?
10. How do you monitor replication lag?
11. How do you monitor database storage growth?
12. How do you monitor backup and recovery status?
13. How do you detect database performance regressions?
14. How do you correlate application traces with database queries?
15. How would you design database observability and alerting for production?

## 20. NoSQL & Alternative Database Architectures

1. What is NoSQL?
2. What are key-value, document, wide-column, and graph databases?
3. How do relational and NoSQL databases differ?
4. What is the CAP theorem?
5. What is eventual consistency?
6. What are consistency models in distributed databases?
7. How do document databases model relationships?
8. How do graph databases represent relationships?
9. When should a graph database be considered?
10. How do wide-column databases support large-scale workloads?
11. What are the trade-offs of denormalized NoSQL data models?
12. How do NoSQL databases handle transactions?
13. How do you choose between relational and NoSQL technologies?
14. What is polyglot persistence?
15. How would you architect a system using multiple database technologies?

## 21. Multi-Tenancy, Data Lifecycle & Governance

1. What are database multi-tenancy patterns?
2. How do database-per-tenant, schema-per-tenant, and shared-schema approaches differ?
3. What are the advantages and drawbacks of each multi-tenancy strategy?
4. How do tenant isolation and access control interact?
5. How do you prevent cross-tenant data leakage?
6. How do you manage tenant-specific migrations?
7. How do you manage data retention policies?
8. What is data archival?
9. How do online and offline archival strategies differ?
10. How do you implement data deletion and privacy requirements?
11. How do audit and lineage requirements affect database design?
12. How do data classification and ownership work?
13. How do you govern data quality?
14. How do you manage database naming and modeling standards?
15. How would you establish enterprise data governance and lifecycle policies?

## 22. Enterprise Database Architecture & Scenario Questions

1. How would you design a database architecture for a payroll system?
2. How would you design a database for high-volume financial transactions?
3. How would you design a database for a multi-tenant SaaS platform?
4. How would you architect a system with transactional and reporting workloads?
5. How would you scale a database that has reached its capacity limits?
6. How would you investigate a production database experiencing slow queries?
7. How would you handle a database with frequent deadlocks?
8. How would you migrate a legacy database with minimal downtime?
9. How would you design database failover across availability zones?
10. How would you recover from a corrupted database or accidental deletion?
11. How would you design data consistency across multiple services?
12. How would you handle a large table requiring schema changes?
13. How would you design database security for sensitive financial data?
14. How would you choose between PostgreSQL, MySQL, SQL Server, Oracle, and NoSQL technologies?
15. How would you review a database architecture for scalability, security, availability, performance, and maintainability?

---

**Total Questions: 342**
