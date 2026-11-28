# JPA / Jakarta Persistence – Senior / Architect-Level Interview Questions

**Target:** Senior Java Engineers, Technical Leads, Java Architects (15+ years)

**Questions only — no answers.**

## 1. JPA Fundamentals & Architecture

1. What is JPA, and what problem does it solve?
2. Is JPA an ORM implementation or a specification?
3. How does JPA relate to Hibernate?
4. What are the responsibilities of a JPA provider?
5. What are the major components of JPA architecture?
6. Explain the relationship between ORM, JPA, and Hibernate.
7. How does JPA abstract persistence implementation details?
8. What are the benefits and limitations of using JPA?
9. How does JPA differ from JDBC?
10. How does JPA differ from Spring Data JPA?
11. What are the major evolution areas of JPA and Jakarta Persistence?
12. What changed when Java EE APIs transitioned to Jakarta EE?
13. What is the javax.persistence versus jakarta.persistence migration impact?
14. What is a persistence provider?
15. What are the responsibilities of an application versus a persistence provider?
16. How would you select a JPA provider?
17. How would you introduce JPA into an existing JDBC-based system?

## 2. Persistence Units, Configuration & Bootstrap

1. What is a persistence unit?
2. What is the purpose of persistence.xml?
3. Is persistence.xml mandatory in all JPA applications?
4. How are persistence units configured in Java-based applications?
5. What is EntityManagerFactory?
6. How is EntityManagerFactory created and managed?
7. What are the costs associated with creating an EntityManagerFactory?
8. Why should EntityManagerFactory typically be a singleton application resource?
9. What are persistence unit properties?
10. How are provider-specific properties different from standard JPA properties?
11. How are entities discovered and registered?
12. What is the role of the persistence provider during bootstrap?
13. What are resource-local and JTA persistence units?
14. How do JPA bootstrap modes differ?
15. How would you configure JPA for dev, test, and production?
16. How would you troubleshoot persistence-unit bootstrap failures?

## 3. Entity Mapping & Metadata

1. What is an entity in JPA?
2. What are the requirements for an entity class?
3. What is the role of @Entity?
4. How do @Table and @Column affect mapping?
5. What is the role of @Basic?
6. What is the difference between field and property access?
7. How does JPA determine an entity access strategy?
8. What are implications of mixing field and property access?
9. What is the role of the default constructor?
10. Can an entity be final?
11. How do you map immutable entities?
12. How do you map database-generated columns?
13. How do @Transient and transient differ?
14. How do you map enums?
15. What are the trade-offs between EnumType.STRING and EnumType.ORDINAL?
16. How do you map UUIDs?
17. How do you map custom database types using standard JPA and provider extensions?
18. How do you map embedded objects?
19. How do @Embeddable and @Embedded work?
20. How do you map attribute overrides?

## 4. Entity Identity, Keys & Equality

1. What is the role of an entity identifier?
2. What are characteristics of a good primary key?
3. What are surrogate keys and natural keys?
4. What is a composite primary key?
5. How do @IdClass and @EmbeddedId differ?
6. What are requirements for a composite key class?
7. How do you map a composite key containing relationships?
8. What is a derived identity?
9. How does @MapsId work?
10. What is the difference between entity identity and Java object identity?
11. How should equals and hashCode be implemented for entities?
12. Why can generated identifiers complicate equals and hashCode?
13. What are risks of mutable fields in hashCode?
14. How do entities behave in HashSet before and after identifier generation?
15. What is a natural identifier, and how does JPA handle it?
16. How would you design identity mapping for complex key requirements?

## 5. Entity Lifecycle & Persistence Context

1. Explain transient, managed, detached, and removed states.
2. How does an entity transition between lifecycle states?
3. What is the persistence context?
4. What is the identity guarantee within a persistence context?
5. How does dirty checking work?
6. When are entity changes detected?
7. What is the difference between persist and merge?
8. What does merge return?
9. Why should the return value of merge be used?
10. What does remove do?
11. What does detach do?
12. What does clear do?
13. What does close do?
14. How does refresh work?
15. What is the difference between refresh and merge?
16. What is the difference between flush and commit?
17. When does JPA flush automatically?
18. What is FlushModeType.AUTO?
19. What is FlushModeType.COMMIT?
20. How would you manage entity lifecycle in a long-running process?

## 6. EntityManager & Transaction Management

1. What is EntityManager?
2. What are the responsibilities of EntityManager?
3. Is EntityManager thread-safe?
4. Why should EntityManager not be shared across threads?
5. How does EntityManager interact with the persistence context?
6. How does JPA transaction management work?
7. What is EntityTransaction?
8. What are resource-local transactions?
9. What are JTA transactions?
10. How does JPA integrate with transaction managers?
11. What happens to managed entities after transaction rollback?
12. How do transaction boundaries affect flushing?
13. How do transaction boundaries affect lazy loading?
14. How does transaction propagation in Spring affect JPA?
15. How would you design transaction boundaries for a business service?
16. How should transaction management be handled in batch processing?
17. How would you troubleshoot transaction-related persistence issues?

## 7. Relationship Mapping

1. How do you map one-to-one relationships?
2. How do you map one-to-many relationships?
3. How do you map many-to-one relationships?
4. How do you map many-to-many relationships?
5. What are unidirectional and bidirectional relationships?
6. What is the owning side of a relationship?
7. What is the inverse side of a relationship?
8. How does mappedBy work?
9. How do join columns work?
10. How do join tables work?
11. How do you maintain consistency in bidirectional associations?
12. What happens when the owning side is not updated?
13. What are risks of direct many-to-many mapping?
14. When should a many-to-many relationship be modeled using an association entity?
15. How do optional associations affect mapping?
16. How do you map relationships with composite foreign keys?
17. How do you model aggregate boundaries using JPA relationships?
18. How would you map a domain with large or deeply nested relationships?

## 8. Cascade Operations & Orphan Removal

1. What are cascade operations in JPA?
2. What cascade types does JPA provide?
3. What is CascadeType.ALL?
4. What is the difference between cascading and database cascading?
5. When should cascade persist be used?
6. When should cascade merge be used?
7. When should cascade remove be used?
8. What are risks of cascading remove?
9. What is orphanRemoval?
10. How does orphanRemoval differ from cascade remove?
11. How does orphan removal behave when an element is removed from a collection?
12. How does orphanRemoval work for one-to-one relationships?
13. What are common cascade configuration mistakes?
14. How do cascades interact with detached entities?
15. How would you design cascade behavior around aggregate ownership?
16. How would you test cascade and orphan-removal behavior?

## 9. Fetching, Lazy Loading & Entity Graphs

1. What is lazy loading in JPA?
2. What is eager loading?
3. What are default fetch types for common association mappings?
4. What are trade-offs between lazy and eager loading?
5. How does a JPA provider implement lazy loading?
6. What is a proxy?
7. What is a LazyInitializationException in Hibernate-based JPA applications?
8. Why can lazy loading fail outside a persistence context?
9. What is the N+1 query problem?
10. How do you detect N+1 query behavior?
11. How do you prevent N+1 queries?
12. What is a fetch join?
13. How does a fetch join differ from a regular join?
14. What is an entity graph?
15. How do @NamedEntityGraph and @NamedAttributeNode work?
16. What is the difference between fetch joins and entity graphs?
17. What are batch fetching and subselect fetching, and are they standard JPA features?
18. How do pagination and collection fetch joins interact?
19. How would you define fetch plans for an API use case?
20. Why should eager fetching be used cautiously?

## 10. JPQL & Query Language

1. What is JPQL?
2. How does JPQL differ from SQL?
3. How does JPQL differ from HQL?
4. How does JPQL query entity models rather than tables?
5. What is a JPQL entity name?
6. How do named queries work?
7. How do @NamedQuery and @NamedQueries work?
8. How do native queries work?
9. How do positional and named parameters differ?
10. Why should parameter binding be used?
11. How do joins work in JPQL?
12. How do join fetch queries work?
13. How do subqueries work in JPQL?
14. How do aggregate functions work in JPQL?
15. How do group by and having work?
16. How do constructor expressions work?
17. How do projections work?
18. How do bulk update and delete queries work?
19. How do query hints work?
20. How would you organize JPQL query definitions in an enterprise application?

## 11. Criteria API & Dynamic Querying

1. What is the JPA Criteria API?
2. When should Criteria API be used instead of JPQL?
3. What are CriteriaBuilder, CriteriaQuery, Root, Join, and Predicate?
4. How do you create dynamic predicates?
5. How do you compose optional filters?
6. How do Criteria joins work?
7. How do you implement dynamic sorting?
8. How do you implement pagination using Criteria API?
9. How do projections work with Criteria API?
10. How do aggregate queries work with Criteria API?
11. How do subqueries work with Criteria API?
12. What are advantages and disadvantages of Criteria API?
13. How can Criteria queries become difficult to maintain?
14. How would you design a reusable dynamic-query framework?
15. How would you test dynamic query generation?
16. How would you implement advanced search with numerous optional conditions?

## 12. Native SQL, Stored Procedures & Database Integration

1. When should native SQL be used instead of JPQL?
2. What is the difference between native SQL and JPQL?
3. How does @NamedNativeQuery work?
4. How do native query result mappings work?
5. What is @SqlResultSetMapping?
6. How do stored procedures integrate with JPA?
7. What is @NamedStoredProcedureQuery?
8. How do IN, OUT, and INOUT parameters work?
9. How do database-specific functions integrate with JPA?
10. What are portability risks of native queries?
11. How do you map native query results to entities?
12. How do you map native query results to DTOs?
13. How do you handle vendor-specific SQL?
14. How would you manage stored procedures in a JPA application?
15. How would you balance portability and database-specific optimization?

## 13. Performance, Batching & Optimization

1. What are common JPA performance bottlenecks?
2. How do you identify excessive database round trips?
3. How do you reduce persistence-layer overhead?
4. What is JDBC batching, and how do JPA providers support it?
5. How does batch size affect inserts and updates?
6. What are limitations of batching with identity generation?
7. How do flush and clear help with large data processing?
8. How do you prevent persistence-context memory growth?
9. What is the difference between JDBC fetch size and ORM batch fetching?
10. How do projections improve performance?
11. When should DTO queries be used?
12. How do read-only transactions affect persistence performance?
13. How does bulk update improve performance?
14. What are risks of bulk update and delete?
15. How would you tune JPA for high-volume writes?
16. How would you tune JPA for read-heavy workloads?
17. How do you measure persistence-layer performance?
18. How would you benchmark JPA against JDBC or other persistence technologies?
19. How do query plans and indexes influence JPA performance?
20. How would you establish ORM performance guardrails?

## 14. Caching

1. What is the first-level cache in JPA?
2. Is first-level caching mandatory for JPA providers?
3. What is the second-level cache?
4. What is the shared cache?
5. What is the difference between first-level and second-level caching?
6. How does @Cacheable influence entity caching?
7. How does shared-cache configuration work?
8. What are cacheable entities?
9. What are cache concurrency strategies, and are they standardized by JPA?
10. What is the query cache, and is it standard JPA?
11. How do cache invalidation strategies work?
12. What are risks of stale cached data?
13. How does caching behave when data is modified outside the ORM?
14. How do cache regions work in provider-specific implementations?
15. How do cache statistics help with performance analysis?
16. How would you design caching for a read-heavy application?
17. How would you handle caching in a multi-tenant system?

## 15. Locking & Concurrency

1. What is optimistic locking in JPA?
2. How does @Version work?
3. What types can be used for version attributes?
4. What happens when an optimistic locking conflict occurs?
5. How do you handle OptimisticLockException?
6. What is pessimistic locking?
7. What are the pessimistic lock modes defined by JPA?
8. How do PESSIMISTIC_READ and PESSIMISTIC_WRITE differ?
9. What is PESSIMISTIC_FORCE_INCREMENT?
10. When should optimistic locking be preferred?
11. When is pessimistic locking appropriate?
12. How do lock timeout hints work?
13. How does JPA locking interact with database isolation levels?
14. How do lost updates occur?
15. How does version-based locking prevent lost updates?
16. How do concurrent updates to relationships behave?
17. How would you design concurrency control for a high-contention entity?

## 16. Inheritance & Advanced Mapping

1. What inheritance mapping strategies are supported by JPA?
2. How does single-table inheritance work?
3. What are advantages and drawbacks of single-table inheritance?
4. How does joined inheritance work?
5. What are performance implications of joined inheritance?
6. How does table-per-class inheritance work?
7. What are limitations of table-per-class inheritance?
8. What is a discriminator column?
9. How do discriminator values work?
10. How do polymorphic queries work?
11. How do relationships involving inheritance behave?
12. How do embeddable inheritance and attribute overrides work?
13. How do you map entity hierarchies with complex domain requirements?
14. How do inheritance strategies affect indexing and query performance?
15. How would you migrate an inheritance strategy in a production database?

## 17. Collections, Embeddables & Advanced Attributes

1. How are List, Set, Map, and collection attributes mapped in JPA?
2. How do collection semantics affect persistence?
3. How does @OrderBy work?
4. How does @OrderColumn work?
5. How do element collections work?
6. What are limitations of element collections?
7. How do @CollectionTable and @AttributeOverride work?
8. How do embeddable objects work?
9. How do nested embeddables work?
10. How do collection-valued associations differ from element collections?
11. How do Map-valued entity relationships work?
12. How do Map-valued basic collections work?
13. How do collection changes affect persistence operations?
14. How do you model large collections that should not be loaded all at once?
15. How would you map complex value objects using JPA?

## 18. Validation, Auditing & Lifecycle Callbacks

1. How does JPA integrate with Bean Validation?
2. What is the difference between application validation and database constraints?
3. What entity lifecycle callbacks are supported?
4. How do @PrePersist and @PostPersist work?
5. How do @PreUpdate and @PostUpdate work?
6. How do @PreRemove and @PostRemove work?
7. How does @PostLoad work?
8. What are entity listeners?
9. How do lifecycle callbacks differ from entity listeners?
10. What are limitations of lifecycle callbacks?
11. How do callbacks interact with transaction processing?
12. How do you implement auditing with JPA?
13. Is auditing standardized in JPA?
14. How do provider extensions such as Hibernate Envers differ from standard JPA?
15. How would you implement enterprise audit requirements?
16. How would you test lifecycle callbacks and validation?

## 19. Spring Data JPA & Application Architecture

1. How does Spring Data JPA relate to JPA?
2. How does Spring Data JPA relate to Hibernate?
3. What responsibilities belong in repositories?
4. What responsibilities belong in service layers?
5. What is the difference between JpaRepository and EntityManager?
6. How do derived query methods work?
7. How do @Query methods work?
8. How do repository projections work?
9. How do specifications work?
10. How do custom repositories work?
11. How does @Transactional integrate with JPA?
12. What are common transaction proxying pitfalls?
13. How does lazy loading interact with Spring service transactions?
14. How do repository methods affect persistence-context behavior?
15. Why should entities not generally be exposed directly from REST APIs?
16. How do DTOs and entity models differ?
17. How would you structure JPA persistence code in a modular monolith?
18. How would you design a persistence layer with clear architectural boundaries?

## 20. Security, Multi-Tenancy & Data Integrity

1. How does JPA help and not help prevent SQL injection?
2. Why is parameter binding important?
3. What are security risks of native SQL?
4. How should database credentials be managed?
5. How can JPA applications support multi-tenancy?
6. What multi-tenancy approaches exist at database and application levels?
7. How does schema-per-tenant differ from database-per-tenant?
8. How can discriminator-based tenant separation be implemented?
9. How do tenant-specific persistence units affect architecture?
10. How do tenant identifiers propagate through application layers?
11. How do you prevent cross-tenant data access?
12. Are JPA filters standard, or provider-specific?
13. How do soft-delete approaches work with JPA?
14. How do you prevent soft-deleted records from leaking into queries?
15. How do database constraints complement JPA validation?
16. How would you design secure persistence boundaries in a multi-tenant application?

## 21. Testing, Migration & Production Operations

1. How do you unit test JPA-based application code?
2. Why are persistence integration tests important?
3. How do Testcontainers improve JPA testing?
4. How do you test mappings against a real database?
5. How do you test transaction rollback behavior?
6. How do you test optimistic locking?
7. How do you test lazy-loading behavior?
8. How do you test query performance?
9. How do you test native query portability and correctness?
10. How do you validate mappings against an existing production schema?
11. How do you manage schema migration independently of ORM schema generation?
12. How would you migrate a JDBC application incrementally to JPA?
13. How would you migrate javax.persistence applications to jakarta.persistence?
14. How do JPA provider upgrades affect compatibility?
15. How would you troubleshoot connection pool exhaustion?
16. How would you monitor persistence operations in production?
17. How do you diagnose slow SQL generated by a JPA provider?
18. How would you handle deadlocks and database lock contention?
19. How do you build an operational checklist for a JPA application?
20. How would you decide between JPA, JDBC, jOOQ, and MyBatis for an enterprise system?

---

**Total Questions: 365**
