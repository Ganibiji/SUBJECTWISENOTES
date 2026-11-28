# SOLID Principles – Senior / Architect Level Interview Questions

**Questions only | 260 questions | 11 topic sections | 15+ years experience**

## SOLID Foundations

1. What does SOLID stand for, and what design problems does it aim to address?
2. Why are SOLID principles important in object-oriented software design?
3. Are SOLID principles rules, guidelines, or heuristics, and how should architects apply them?
4. How do SOLID principles relate to cohesion, coupling, encapsulation, and abstraction?
5. How do SOLID principles improve maintainability and extensibility?
6. Can applying SOLID principles excessively create unnecessary complexity?
7. How do SOLID principles relate to clean code and clean architecture?
8. How do SOLID principles influence module boundaries?
9. How do SOLID principles affect dependency management?
10. How do SOLID principles apply to legacy systems?
11. How do SOLID principles differ from design patterns?
12. How do SOLID principles support testability?
13. How do SOLID principles help manage changing requirements?
14. How do you identify violations of SOLID principles in a code review?
15. How do SOLID principles apply to procedural code and functional programming?
16. How do SOLID principles support enterprise-scale application architecture?
17. How do you prioritize SOLID improvements in an existing codebase?
18. How do you explain SOLID tradeoffs to a team?
19. How do SOLID principles relate to technical debt?
20. How do you evaluate whether a design is sufficiently SOLID?

## Single Responsibility Principle (SRP)

1. What is the Single Responsibility Principle?
2. What does 'a class should have one reason to change' mean in practical terms?
3. How do you identify multiple responsibilities in a class?
4. How do you distinguish a responsibility from a single method or function?
5. How do responsibilities relate to actors or stakeholders?
6. How do you identify responsibility boundaries in a domain model?
7. How can a class with many methods still have one responsibility?
8. How can a class with only a few methods violate SRP?
9. How do you split a class that handles validation, persistence, and notifications?
10. How do you apply SRP to controllers, services, repositories, and DTOs?
11. How do you apply SRP to frontend components?
12. How do you apply SRP to React components and hooks?
13. How do you apply SRP to Angular components and services?
14. How do you apply SRP to Spring services?
15. How do you avoid creating too many small classes when applying SRP?
16. How does SRP relate to cohesion?
17. How do you identify responsibility boundaries in a legacy monolith?
18. How do you refactor a class that violates SRP without changing behavior?
19. How do you test whether a class has a cohesive responsibility?
20. How do you evaluate SRP at the module or package level?
21. How does SRP affect change impact and deployment risk?
22. How do you apply SRP to configuration and infrastructure code?
23. How do you apply SRP to domain services and application services?
24. How do you handle cross-cutting concerns without violating SRP?
25. How do you recognize SRP violations during an architecture review?

## Open/Closed Principle (OCP)

1. What is the Open/Closed Principle?
2. What does it mean for a software entity to be open for extension and closed for modification?
3. Why is OCP important when requirements change frequently?
4. How do interfaces and abstractions support OCP?
5. How do polymorphism and composition help implement OCP?
6. How do you extend behavior without modifying existing code?
7. How do you use strategy pattern to support OCP?
8. How do you use decorator pattern to support OCP?
9. How do you use factory patterns to support OCP?
10. How do you design a pricing engine that supports new pricing rules?
11. How do you design a payment processing system that supports new payment providers?
12. How do you design notification services that support multiple delivery channels?
13. How do you extend a report-generation system without modifying existing report logic?
14. How do you apply OCP to REST API integrations?
15. How do you apply OCP to UI components and feature extensions?
16. How do you avoid excessive abstraction when applying OCP?
17. Does OCP mean that existing code must never be modified?
18. How do you determine which variation points deserve abstraction?
19. How do you apply OCP when requirements are uncertain?
20. How do you refactor switch statements to support extension?
21. How do you handle plugin-based architecture using OCP?
22. How do you test extension points?
23. How does OCP interact with configuration-driven behavior?
24. How do you apply OCP to event handlers and middleware?
25. How do you identify OCP violations in a codebase?

## Liskov Substitution Principle (LSP)

1. What is the Liskov Substitution Principle?
2. What does substitutability mean in object-oriented design?
3. How do behavioral contracts define substitutability?
4. How do preconditions and postconditions affect LSP?
5. How do invariants affect LSP?
6. Why can inheritance violate LSP?
7. How does the classic rectangle-square example illustrate LSP problems?
8. How do you identify a subtype that violates its base type's contract?
9. How do exceptions and error behavior affect substitutability?
10. How do return-value guarantees affect LSP?
11. How do state and side effects affect LSP?
12. How do you design interfaces to improve substitutability?
13. How do you test LSP using contract tests?
14. How do you handle optional behavior in subtypes?
15. How do you avoid forcing subtypes to implement unsupported operations?
16. How do you apply LSP to repository abstractions?
17. How do you apply LSP to payment, storage, or notification providers?
18. How do you apply LSP to UI component hierarchies?
19. How do you replace inheritance with composition when LSP is violated?
20. How do you design abstract classes with stable contracts?
21. How do you handle subtype-specific constraints?
22. How does LSP relate to API compatibility?
23. How do you apply LSP in polymorphic collections?
24. How do you evaluate LSP in a legacy inheritance hierarchy?
25. How do you detect LSP violations during code review?

## Interface Segregation Principle (ISP)

1. What is the Interface Segregation Principle?
2. Why should clients not depend on methods they do not use?
3. How do you identify oversized or fat interfaces?
4. How do you split a large interface into smaller role-based interfaces?
5. How do you balance interface granularity and maintainability?
6. How does ISP affect dependency injection?
7. How does ISP affect mockability and test design?
8. How do you apply ISP to repository interfaces?
9. How do you apply ISP to service interfaces?
10. How do you apply ISP to REST API contracts?
11. How do you apply ISP to frontend component props?
12. How do you design role-specific interfaces for a complex domain?
13. How do you handle optional capabilities in interfaces?
14. How do you avoid interface proliferation?
15. How does ISP relate to cohesion?
16. How do you apply ISP in a plugin architecture?
17. How do you split interfaces without breaking existing clients?
18. How do you apply ISP to cloud SDK abstractions?
19. How do you design interfaces for read and write operations separately?
20. How do you test interface implementations?
21. How do you identify ISP violations in legacy code?
22. How do you handle interfaces with many default methods?
23. How does ISP apply to microservice contracts?
24. How do you evaluate interface boundaries in an architecture review?
25. How do you refactor a fat interface incrementally?

## Dependency Inversion Principle (DIP)

1. What is the Dependency Inversion Principle?
2. What does it mean for high-level and low-level modules to depend on abstractions?
3. How do abstractions differ from implementation details?
4. How do you design abstractions that are stable?
5. How does DIP differ from dependency injection?
6. How does dependency injection implement DIP?
7. How do constructor injection, setter injection, and field injection differ?
8. How do you apply DIP to a database access layer?
9. How do you apply DIP to external API integrations?
10. How do you apply DIP to messaging systems?
11. How do you apply DIP to file storage and cloud services?
12. How do you apply DIP to logging and telemetry?
13. How do you design ports and adapters using DIP?
14. How does DIP support hexagonal architecture?
15. How does DIP support clean architecture?
16. How do you avoid leaking infrastructure concerns into domain code?
17. How do you choose between interface abstractions and concrete dependencies?
18. How do you apply DIP in Java and Spring?
19. How do you apply DIP in React and TypeScript?
20. How do you manage dependency injection in large applications?
21. How do you test high-level modules independently?
22. How do you avoid creating abstractions that merely mirror implementations?
23. How do you refactor direct dependencies into abstractions?
24. How do you handle dependency cycles?
25. How do you evaluate DIP compliance in an architecture review?

## SOLID in Java & Spring

1. How do you apply SRP to Java classes and Spring services?
2. How do you design interfaces and implementations using OCP in Spring?
3. How do you enforce LSP across Java implementations?
4. How do you apply ISP to Java service and repository interfaces?
5. How do you apply DIP using Spring dependency injection?
6. How do Spring beans and IoC support SOLID principles?
7. How do you use constructor injection to improve design?
8. How do you avoid god services in Spring Boot?
9. How do you design extensible Spring strategies?
10. How do you use qualifiers and bean selection for extension points?
11. How do you avoid tight coupling to JPA or JDBC implementation details?
12. How do you apply SOLID to exception handling in Spring?
13. How do you apply SOLID to controllers and application services?
14. How do you apply SOLID to domain entities and domain services?
15. How do you design testable Java components using SOLID?
16. How do SOLID principles affect package structure?
17. How do you apply SOLID to Spring Security customizations?
18. How do you apply SOLID to batch processing components?
19. How do you apply SOLID to scheduled jobs?
20. How do you refactor a large Spring service into cohesive components?
21. How do you apply SOLID to integration adapters?
22. How do you evaluate SOLID compliance in a Spring Boot application?
23. How do SOLID principles influence Java library API design?
24. How do you avoid overengineering Spring abstractions?
25. How do you explain SOLID design decisions in a Java architecture review?

## SOLID in React, Angular & TypeScript

1. How do you apply SRP to React components?
2. How do you identify a React component with too many responsibilities?
3. How do you split UI, state management, data fetching, and presentation concerns?
4. How do you apply OCP to reusable React components?
5. How do you use composition instead of large conditional component logic?
6. How do you apply LSP to component variants and polymorphic props?
7. How do you avoid components that require unsupported or contradictory props?
8. How do you apply ISP to TypeScript interfaces and component props?
9. How do you avoid oversized props interfaces?
10. How do you apply DIP to frontend services and API clients?
11. How do you abstract external dependencies in React applications?
12. How do you apply SOLID to React hooks?
13. How do you apply SOLID to Angular components and services?
14. How do Angular dependency injection and SOLID interact?
15. How do you design extensible UI component libraries?
16. How do you apply SOLID to design-system components?
17. How do you apply SOLID to form components?
18. How do you apply SOLID to route guards and interceptors?
19. How do you apply SOLID to state-management architecture?
20. How do you avoid abstraction overuse in frontend code?
21. How do SOLID principles influence feature-based frontend architecture?
22. How do you test SOLID-compliant UI components?
23. How do you refactor a large frontend component incrementally?
24. How do you evaluate SOLID in a TypeScript code review?
25. How do you apply SOLID to frontend architecture at enterprise scale?

## SOLID, Design Patterns & Architecture

1. How do SOLID principles relate to the Strategy pattern?
2. How do SOLID principles relate to the Factory pattern?
3. How do SOLID principles relate to the Abstract Factory pattern?
4. How do SOLID principles relate to the Decorator pattern?
5. How do SOLID principles relate to the Adapter pattern?
6. How do SOLID principles relate to the Observer pattern?
7. How do SOLID principles relate to the Command pattern?
8. How do SOLID principles relate to the Template Method pattern?
9. How do SOLID principles relate to the Facade pattern?
10. How do SOLID principles relate to the Proxy pattern?
11. How do SOLID principles support layered architecture?
12. How do SOLID principles support modular monoliths?
13. How do SOLID principles support microservices?
14. How do SOLID principles relate to hexagonal architecture?
15. How do SOLID principles relate to clean architecture?
16. How do SOLID principles relate to domain-driven design?
17. How do SOLID principles relate to CQRS?
18. How do SOLID principles relate to event-driven architecture?
19. How do SOLID principles influence bounded contexts and module boundaries?
20. How do SOLID principles help manage cross-cutting concerns?
21. How do SOLID principles support plugin-based systems?
22. How do SOLID principles support API evolution?
23. How do SOLID principles affect dependency graphs?
24. How do SOLID principles support system testability?
25. How do you combine SOLID principles with architecture patterns without overengineering?

## SOLID Refactoring & Code Review

1. How do you identify a class that violates multiple SOLID principles?
2. How do you refactor a god class safely?
3. How do you refactor a long switch statement into polymorphic behavior?
4. How do you refactor a large interface with many unrelated methods?
5. How do you refactor an inheritance hierarchy that violates LSP?
6. How do you refactor direct infrastructure dependencies using DIP?
7. How do you use characterization tests during SOLID refactoring?
8. How do you avoid changing business behavior during refactoring?
9. How do you refactor incrementally instead of rewriting a module?
10. How do you prioritize SOLID refactoring based on change frequency?
11. How do you identify coupling and cohesion problems?
12. How do you review SOLID-related pull requests?
13. How do you measure the benefits of SOLID refactoring?
14. How do you recognize overengineering caused by SOLID misapplication?
15. How do you balance SOLID with performance requirements?
16. How do you balance SOLID with delivery deadlines?
17. How do you handle disagreement over responsibility boundaries?
18. How do you improve SOLID compliance in a team?
19. How do you document architectural refactoring decisions?
20. How do you establish SOLID guidelines for an enterprise codebase?

## Architect-Level SOLID Scenarios

1. How would you redesign a payroll service that calculates salaries, persists records, sends emails, and generates reports?
2. How would you design a payment system that supports multiple providers and future provider additions?
3. How would you redesign a notification service supporting email, SMS, push, and messaging channels?
4. How would you refactor a legacy application with hundreds of conditional business rules?
5. How would you design a pricing engine supporting changing product and customer-specific rules?
6. How would you design a reporting engine with extensible report formats and data sources?
7. How would you design a storage abstraction supporting local, cloud, and network storage?
8. How would you design an authentication system supporting multiple identity providers?
9. How would you design an enterprise UI component library using SOLID principles?
10. How would you redesign a large React component responsible for rendering, fetching, validation, and navigation?
11. How would you design an extensible workflow engine?
12. How would you design a plug-in system for business rules?
13. How would you design an audit framework without coupling business services to audit infrastructure?
14. How would you redesign a service with many dependencies and constructor parameters?
15. How would you handle SOLID violations in a monolith without splitting it into microservices?
16. How would you apply SOLID principles during legacy .NET-to-Java modernization?
17. How would you review a design where every class has an interface but no clear architectural benefit?
18. How would you decide whether a new abstraction is justified?
19. How would you enforce SOLID principles through architecture tests or static analysis?
20. How would you explain SOLID tradeoffs to engineering leadership?

