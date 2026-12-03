// Knowledge base: Java 17 – 21 modern concurrency, patterns, FFM
window.K = window.K || {};
Object.assign(K, {

vthreads: {
title: "Virtual threads (preview 19–20, permanent Java 21)",
en: [
["What it is", `Virtual threads (Project Loom, JEP 444) are lightweight «java.lang.Thread» instances managed by the JVM rather than the OS. You can create **millions** of them. They run Java code exactly like platform threads, so you keep the simple **thread-per-request, blocking** programming style while getting the scalability of asynchronous code.
APIs: «Thread.ofVirtual().start(r)», «Thread.startVirtualThread(r)», «Executors.newVirtualThreadPerTaskExecutor()». Spring Boot 3.2+: «spring.threads.virtual.enabled=true».`],
["The problem it solves", `A platform thread maps 1:1 to an OS thread (~1 MB stack reserved, expensive to create and context-switch). A typical server could run a few thousand, so under heavy I/O load threads sat **blocked waiting** for databases and HTTP calls while new requests queued — throughput was capped by thread count (Little's Law: concurrency = throughput × latency). The workaround, reactive/async programming (CompletableFuture chains, WebFlux), scales but is hard to write, debug, profile and read.`],
["How it works internally", `- Virtual threads are **mounted** on a small pool of **carrier** platform threads (a ForkJoinPool, size ≈ CPU cores).
- When a virtual thread performs a blocking operation (socket read, «Thread.sleep», «BlockingQueue.take», «Lock.lock»), the JDK **unmounts** it: its stack frames are copied to the heap as a continuation, and the carrier is free to run another virtual thread. When the I/O is ready, it's re-mounted (possibly on a different carrier).
- Stacks live on the heap and grow/shrink as needed — that's why they're cheap.
- **Pinning**: in Java 21, blocking inside a «synchronized» block or a native call pins the virtual thread to its carrier. **Java 24 (JEP 491) removed pinning for synchronized**; native/JNI frames can still pin.
- Thread dumps («jcmd Thread.dump_to_file -format=json») and JFR events (VirtualThreadPinned) support debugging.`],
["Architect's view", `- **Use for I/O-bound, high-concurrency workloads**: REST services calling DBs and other services, gateways, message consumers. They improve throughput, not the speed of a single request; CPU-bound work gains nothing.
- **Don't pool virtual threads** — create one per task. Pooling exists to limit expensive threads; virtual threads aren't expensive.
- **Limit the scarce resource, not the threads**: millions of virtual threads can overwhelm a database with 20 connections. Use connection pools sized correctly, «Semaphore»s, rate limiters and bulkheads.
- **ThreadLocal** works but millions of threads × big ThreadLocal caches = memory blow-up; prefer **ScopedValue** for context.
- Migration: often a config switch (Tomcat/Jetty executors, Spring Boot property). Check libraries for pinning (old JDBC drivers using synchronized with Java 21–23), and load-test.
- Reactive still fits for streaming/backpressure semantics; for request/response code, virtual threads usually give simpler code with similar scalability.`],
["Pitfalls & best practices", `- Long CPU loops on a virtual thread hog a carrier (there's no time-slicing preemption) — offload heavy CPU work to a bounded platform pool.
- Don't use «synchronized» around long blocking I/O on Java 21–23 (pinning); use ReentrantLock or upgrade to 24+.
- Virtual threads are always daemon threads; priority can't be changed.
- Monitor with JFR («jdk.VirtualThreadPinned», «jdk.VirtualThreadSubmitFailed»).`]
],
te: [
["ఇది ఏమిటి?", `Virtual threads (Java 21) అంటే OS కాకుండా JVM నిర్వహించే తేలికపాటి threads. **లక్షల సంఖ్యలో** తయారు చేయవచ్చు. సాధారణ **thread-per-request, blocking** శైలిలోనే కోడ్ రాస్తూ async కోడ్ లాంటి scalability పొందవచ్చు.
«Thread.ofVirtual().start(r)», «Executors.newVirtualThreadPerTaskExecutor()». Spring Boot లో «spring.threads.virtual.enabled=true».`],
["ఏ సమస్యను పరిష్కరిస్తుంది?", `Platform thread = ఒక OS thread (~1 MB stack, ఖరీదైనది). ఒక server లో కొన్ని వేల threads మాత్రమే. ఎక్కువ I/O ఉన్నప్పుడు threads DB, HTTP calls కోసం ఎదురుచూస్తూ ఆగిపోతాయి — కొత్త requests queue లో నిలుస్తాయి. దానికి పరిష్కారంగా వచ్చిన reactive programming scale అవుతుంది కానీ రాయడం, debug చేయడం చాలా కష్టం.`],
["లోపల ఎలా పనిచేస్తుంది?", `- Virtual threads కొద్ది **carrier** platform threads పై నడుస్తాయి (≈ CPU cores).
- Virtual thread blocking operation (socket read, sleep, lock) చేస్తే JVM దాన్ని **unmount** చేస్తుంది — దాని stack heap లోకి వెళ్తుంది, carrier మరో virtual thread ని నడుపుతుంది. I/O సిద్ధమైనప్పుడు మళ్ళీ mount అవుతుంది.
- **Pinning**: Java 21 లో «synchronized» లోపల block అయితే carrier కి అతుక్కుపోతుంది. **Java 24 లో ఈ సమస్య తొలగించారు.**`],
["ఆర్కిటెక్ట్ దృష్టిలో", `- **I/O-bound, ఎక్కువ concurrency** ఉన్న పనులకు: REST services, gateways, message consumers. ఒక request వేగం పెరగదు — throughput పెరుగుతుంది. CPU-bound పనికి లాభం లేదు.
- **Virtual threads ని pool చేయకండి** — ప్రతి task కి ఒకటి.
- **Threads ని కాదు, అరుదైన resources ని పరిమితం చేయండి**: లక్షల threads 20 DB connections ఉన్న database ని ముంచేస్తాయి — connection pools, Semaphore, rate limiters వాడండి.
- పెద్ద ThreadLocals × లక్షల threads = memory సమస్య; **ScopedValue** మేలు.
- Migration తరచుగా ఒక config మార్పు; load test తప్పనిసరి.`],
["జాగ్రత్తలు & బెస్ట్ ప్రాక్టీసులు", `- ఎక్కువ CPU loops carrier ని ఆక్రమిస్తాయి — CPU పనిని వేరే bounded pool కి పంపండి.
- Java 21–23 లో పొడవైన I/O చుట్టూ «synchronized» వద్దు — ReentrantLock వాడండి లేదా 24+ కి upgrade చేయండి.
- JFR తో pinning ని monitor చేయండి.`]
],
ex: [
["10,000 concurrent blocking tasks", `try (var executor = Executors.newVirtualThreadPerTaskExecutor()) {
    IntStream.range(0, 10_000).forEach(i ->
        executor.submit(() -> {
            Thread.sleep(Duration.ofSeconds(1));     // blocking, but only unmounts the VT
            return i;
        }));
}   // close() waits for all tasks: total ≈ 1 second, using only a few carrier threads
// With a fixed pool of 200 platform threads this would take ≈ 50 seconds.`, null],
["Protect the database: limit the resource, not the threads", `class InventoryClient {
    private final Semaphore dbPermits = new Semaphore(20);     // == connection pool size

    Stock check(String sku) throws InterruptedException {
        dbPermits.acquire();
        try { return repository.findStock(sku); }              // blocking JDBC call
        finally { dbPermits.release(); }
    }
}`, null],
["Creating virtual threads directly", `Thread vt = Thread.ofVirtual().name("order-", 0).start(() -> process(order));
vt.join();
System.out.println(vt.isVirtual());   // true

ThreadFactory factory = Thread.ofVirtual().name("worker-", 0).factory();
// application.properties (Spring Boot 3.2+):
// spring.threads.virtual.enabled=true`, null],
["Pinning (Java 21–23) and the fix", `// Pins the carrier on Java 21-23 while waiting for the HTTP call:
synchronized (this) { response = httpClient.send(request, ofString()); }

// Fix A: use a ReentrantLock
private final ReentrantLock lock = new ReentrantLock();
lock.lock();
try { response = httpClient.send(request, ofString()); } finally { lock.unlock(); }

// Fix B: upgrade to Java 24+ (JEP 491: synchronized no longer pins)
// Detect: -Djdk.tracePinnedThreads=full (21-23) or JFR event jdk.VirtualThreadPinned`, null]
],
qa: [
["What are virtual threads and how are they different from platform threads?", `Virtual threads are JVM-scheduled lightweight threads mounted on carrier threads; when they block on I/O they unmount, freeing the carrier. Platform threads are 1:1 wrappers of OS threads with large fixed stacks. Virtual threads are cheap to create (millions), have heap-allocated growable stacks, and are ideal for blocking I/O concurrency.`],
["Do virtual threads make code faster?", `They increase throughput (requests handled concurrently) for I/O-bound workloads, not per-request latency or CPU speed. CPU-bound tasks gain nothing and should run on a bounded pool sized to cores.`],
["Why shouldn't you pool virtual threads?", `Pools exist to reuse expensive resources and cap their number. Virtual threads are cheap; pooling adds overhead and ThreadLocal leakage between tasks. Create one per task and cap concurrency with semaphores on the real scarce resource.`],
["What is pinning and how was it addressed?", `A virtual thread is pinned when it can't unmount from its carrier while blocked — in Java 21–23 inside synchronized blocks/methods or native frames. Pinned blocking reduces scalability and can deadlock if all carriers are pinned. JEP 491 (Java 24) lets virtual threads unmount inside synchronized; native/JNI frames can still pin.`],
["Virtual threads vs reactive programming (WebFlux)?", `Both achieve high concurrency for I/O. Virtual threads keep imperative blocking code, normal stack traces, debuggers, ThreadLocal-based frameworks and simple error handling. Reactive offers rich stream operators and explicit backpressure but has a steep learning curve and "colored" APIs. For most request/response services, virtual threads are now the simpler choice.`],
["What do you need to watch when migrating a service to virtual threads?", `Downstream limits (DB pools, rate limits) — add semaphores/bulkheads; pinning (synchronized + blocking in libraries, JDBC drivers) on Java 21–23; large ThreadLocal usage; CPU-heavy work hogging carriers; metrics/thread-dump tooling support; then load-test comparing throughput, latency and memory.`],
["How many carrier threads are there?", `By default the scheduler's ForkJoinPool parallelism equals the number of available processors (configurable via «jdk.virtualThreadScheduler.parallelism» and «maxPoolSize»).`]
]
},

recordpatterns: {
title: "Record patterns (preview 19–20, permanent Java 21)",
en: [
["What it is", `JEP 440: patterns that **deconstruct** a record into its components: «if (obj instanceof Point(int x, int y))». They nest: «case Line(Point(var x1, var y1), Point p2) ->». Components can use «var» (inferred) and, since Java 22, the unnamed pattern «_» for components you don't need. Work in «instanceof» and «switch».`],
["The problem it solves", `After a type test you still had to call accessors one by one to get at nested data. Record patterns test the shape and extract data in one step, making code that processes structured data (events, ASTs, messages) declarative and safe.`],
["How it works internally", `Matching checks the type, then calls the record's **accessor methods** to get components and recursively matches nested patterns. Null components don't match nested type patterns (a nested record pattern requires a non-null value). Generic record patterns infer type arguments («Box(var s)» on «Box<String>»).`],
["Architect's view", `Record patterns complete **data-oriented programming**: model data as records (product types) and sealed interfaces (sum types), then write operations as exhaustive pattern switches. Excellent for: event handlers, protocol/message processing, rule engines, interpreters, transforming API payloads. Keep patterns shallow enough to read; deep nesting can hide business meaning — extract helper methods.`],
["Pitfalls & best practices", `- Deconstruction is positional — reordering record components breaks patterns (compile errors, which is good).
- Patterns call accessors; if you overrode an accessor with side effects, they run during matching.`]
],
te: [
["ఇది ఏమిటి?", `Record patterns ఒక record ని దాని components గా **విడదీస్తాయి**: «if (obj instanceof Point(int x, int y))». Nested గా కూడా: «case Line(Point(var x1, var y1), Point p2) ->». Java 22 నుంచి అవసరం లేని components కి «_».`],
["ఏ సమస్యను పరిష్కరిస్తుంది?", `Type test తర్వాత కూడా accessors ని ఒక్కొక్కటిగా పిలవాలి. Record patterns ఆకారాన్ని check చేసి data ని ఒకే step లో తీస్తాయి.`],
["లోపల ఎలా పనిచేస్తుంది?", `Type ని check చేసి, record యొక్క **accessor methods** పిలిచి components తీసుకుంటుంది, nested patterns ని recursive గా match చేస్తుంది. Null component nested record pattern కి match కాదు.`],
["ఆర్కిటెక్ట్ దృష్టిలో", `**Data-oriented programming** పూర్తి అవుతుంది: data ని records (product types), sealed interfaces (sum types) గా model చేసి, operations ని exhaustive pattern switches గా రాయడం. Event handlers, message processing, rule engines కి అద్భుతం. చాలా లోతైన nesting చదవడం కష్టం — helper methods గా విడదీయండి.`],
["జాగ్రత్తలు & బెస్ట్ ప్రాక్టీసులు", `- Components క్రమం మార్చితే patterns విరుగుతాయి (compile error — మంచిదే).`]
],
ex: [
["Nested deconstruction", `record Point(int x, int y) {}
record Line(Point start, Point end) {}

static double length(Object o) {
    if (o instanceof Line(Point(var x1, var y1), Point(var x2, var y2))) {
        return Math.hypot(x2 - x1, y2 - y1);
    }
    return 0;
}
System.out.println(length(new Line(new Point(0, 0), new Point(3, 4))));   // 5.0`, null],
["Expression evaluator — the classic ADT example", `sealed interface Expr permits Num, Add, Mul, Neg {}
record Num(int value) implements Expr {}
record Add(Expr left, Expr right) implements Expr {}
record Mul(Expr left, Expr right) implements Expr {}
record Neg(Expr e) implements Expr {}

static int eval(Expr e) {
    return switch (e) {
        case Num(var v)            -> v;
        case Add(var l, var r)     -> eval(l) + eval(r);
        case Mul(Num(var a), _) when a == 0 -> 0;          // Java 22 '_' ; short-circuit rule
        case Mul(var l, var r)     -> eval(l) * eval(r);
        case Neg(var inner)        -> -eval(inner);
    };
}
System.out.println(eval(new Add(new Num(2), new Mul(new Num(3), new Num(4)))));  // 14`, null],
["Event handling", `sealed interface OrderEvent permits Placed, Paid, Shipped {}
record Placed(String orderId, Money total) implements OrderEvent {}
record Paid(String orderId, String txnId) implements OrderEvent {}
record Shipped(String orderId, Address to) implements OrderEvent {}

void on(OrderEvent ev) {
    switch (ev) {
        case Placed(var id, var total) -> reserveStock(id, total);
        case Paid(var id, var txn)     -> confirm(id, txn);
        case Shipped(var id, Address(var city, _)) -> notifyCity(id, city);
    }
}`, null]
],
qa: [
["What is a record pattern?", `A pattern that matches a record type and binds its components to variables (possibly with nested patterns), usable in instanceof and switch since Java 21.`],
["How do record patterns support data-oriented programming?", `Together with sealed interfaces and records they let you define closed algebraic data types and write operations as exhaustive switches that deconstruct data — the compiler checks all cases are handled.`],
["Does a record pattern match null?", `No. A record pattern requires a non-null instance. A top-level switch can handle null via «case null»; nested null components fail nested record/type patterns (but match «var»/unnamed patterns, which are total).`]
]
},

patternswitch: {
title: "Pattern matching for switch (previews 17–20, permanent Java 21)",
en: [
["What it is", `JEP 441: «switch» accepts **any reference type** and **patterns** in case labels:
- **Type patterns**: «case String s ->»
- **Record patterns**: «case Point(var x, var y) ->»
- **Guards** with «when»: «case Order o when o.total() > 10_000 ->»
- «case null» (and «case null, default ->»)
- Qualified enum constants across a sealed hierarchy.
Switches over sealed types are checked for **exhaustiveness**; dominance rules prevent unreachable cases.`],
["The problem it solves", `Branching on type meant long «if/else instanceof» chains: verbose, error-prone, no exhaustiveness checking, and the compiler couldn't warn about unreachable or missing cases. Pattern switch provides a concise, safe, checked way to process heterogeneous data.`],
["How it works internally", `- Compiled using «invokedynamic» with «SwitchBootstraps.typeSwitch», which efficiently tests cases in order (and can cache by class).
- Cases are evaluated **top to bottom**; a case that is **dominated** by an earlier one (e.g. «case CharSequence» before «case String») is a compile error.
- Exhaustiveness is computed from sealed hierarchies, enums and record component coverage. Exhaustive switches without default get a synthetic default that throws «MatchException» if an unexpected subtype appears at runtime (separate compilation).
- Without «case null», a null selector still throws NPE (backward compatibility).`],
["Architect's view", `Pattern switch is the **operation side of algebraic data types**:
- Model domain alternatives as sealed interfaces + records; handle them with exhaustive switches. When a new variant is added, the compiler lists every place that must be updated — this is a huge maintainability win in large codebases.
- Avoid «default» on sealed switches you own — it silences exhaustiveness.
- Guards keep business rules readable, but complex rules belong in named methods.
- Choose polymorphism when variants are added by third parties; choose pattern switches when operations are added frequently or belong outside the data (mapping, rendering, persistence, rules).`],
["Pitfalls & best practices", `- Order matters: put specific cases (with guards) before general ones.
- Guards («when») don't count towards exhaustiveness — you still need an unguarded case for each type.
- Mixing old colon-style statements with patterns is possible but arrow style is clearer.`]
],
te: [
["ఇది ఏమిటి?", `Java 21 లో «switch» ఏ reference type పైనైనా, **patterns** తో పనిచేస్తుంది:
- «case String s ->» (type pattern)
- «case Point(var x, var y) ->» (record pattern)
- «case Order o when o.total() > 10_000 ->» (guard)
- «case null»
Sealed types పై switch లో అన్ని cases cover చేశామో compiler check చేస్తుంది (exhaustiveness).`],
["ఏ సమస్యను పరిష్కరిస్తుంది?", `Type ఆధారంగా branch చేయాలంటే పొడవైన «if/else instanceof» chains — తప్పులు సులభం, missing cases ని compiler పట్టుకోదు. Pattern switch చిన్నది, సురక్షితం, compiler-checked.`],
["లోపల ఎలా పనిచేస్తుంది?", `- invokedynamic «SwitchBootstraps.typeSwitch» తో compile అవుతుంది.
- Cases పై నుంచి కిందికి check అవుతాయి; ముందటి case వల్ల ఎప్పటికీ చేరలేని case ఉంటే compile error (dominance).
- Sealed hierarchy నుంచి exhaustiveness లెక్కిస్తుంది; runtime లో అనుకోని subtype వస్తే «MatchException».
- «case null» లేకపోతే null కి NPE.`],
["ఆర్కిటెక్ట్ దృష్టిలో", `- Domain alternatives ని sealed interfaces + records గా model చేసి exhaustive switches తో handle చేయండి. కొత్త variant జోడిస్తే మార్చాల్సిన ప్రతి చోటు compiler చూపిస్తుంది — పెద్ద codebases లో గొప్ప లాభం.
- మీ sealed switches పై «default» పెట్టకండి.
- క్లిష్టమైన rules ని పేరున్న methods లో పెట్టండి.
- Variants third parties జోడిస్తే polymorphism; operations తరచుగా జోడిస్తే pattern switch.`],
["జాగ్రత్తలు & బెస్ట్ ప్రాక్టీసులు", `- Specific cases (guards తో) ముందు, general cases తర్వాత.
- Guards exhaustiveness లో లెక్కకు రావు — ప్రతి type కి guard లేని case కావాలి.`]
],
ex: [
["Type patterns, guards and null", `static String describe(Object o) {
    return switch (o) {
        case null                        -> "null!";
        case Integer i when i > 1000     -> "big int " + i;
        case Integer i                   -> "int " + i;
        case String s when s.isBlank()   -> "blank string";
        case String s                    -> "string of length " + s.length();
        case int[] arr                   -> "int array of " + arr.length;
        default                          -> "other: " + o.getClass().getSimpleName();
    };
}`, null],
["Exhaustive switch over a sealed hierarchy", `sealed interface Shape permits Circle, Square, Rect {}
record Circle(double r) implements Shape {}
record Square(double side) implements Shape {}
record Rect(double w, double h) implements Shape {}

static double area(Shape s) {
    return switch (s) {                  // no default: compiler verifies all 3 are handled
        case Circle c   -> Math.PI * c.r() * c.r();
        case Square sq  -> sq.side() * sq.side();
        case Rect(double w, double h) -> w * h;
    };
}`, null],
["Dominance error", `switch (obj) {
    case CharSequence cs -> ...;
    case String s -> ...;      // compile error: dominated by CharSequence
}`, null],
["Replacing a visitor pattern", `// Before: Visitor interface + accept() in every node class + a visitor per operation.
// After: one function per operation over a sealed hierarchy.
String toJson(Node n) {
    return switch (n) {
        case TextNode(var text)          -> "\\"" + text + "\\"";
        case NumberNode(var value)       -> String.valueOf(value);
        case ArrayNode(var items)        -> items.stream().map(this::toJson).collect(joining(",", "[", "]"));
        case ObjectNode(var fields)      -> fields.entrySet().stream()
                .map(e -> "\\"" + e.getKey() + "\\":" + toJson(e.getValue())).collect(joining(",", "{", "}"));
    };
}`, null]
],
qa: [
["What does pattern matching for switch add?", `Switch over any reference type with type patterns, record patterns, guards («when»), «case null», exhaustiveness checking for sealed types, and dominance checking — finalized in Java 21.`],
["What is a guard?", `A boolean condition after «when» that refines a pattern case: «case Order o when o.isPriority() ->». The case matches only if both the pattern and the guard are true. Guarded cases don't contribute to exhaustiveness.`],
["What is dominance?", `A case label dominates a later one if every value matched by the later one is already matched by the earlier (e.g. CharSequence before String, or an unguarded pattern before a guarded one of the same type). Dominated cases are compile errors because they'd be unreachable.`],
["How does switch handle null now?", `By default a null selector throws NullPointerException. You can add «case null ->» or combine «case null, default ->» to handle it explicitly.`],
["How does pattern switch relate to the Visitor pattern?", `Visitor emulates double dispatch to add operations to a closed hierarchy without modifying it. With sealed types and exhaustive pattern switches, each operation can be a simple function with compiler-checked completeness, removing visitor boilerplate.`]
]
},

structured: {
title: "Structured concurrency (incubator 19–20, previews 21–26)",
en: [
["What it is", `Structured concurrency (JEP 428 → 453 → 462 → 480 → 499 → **505 in Java 25** → JEP 525 in 26) treats a group of related concurrent subtasks as **one unit of work** with a clear lifetime: subtasks are **forked** inside a scope, the parent **joins** them, and the scope's block structure guarantees they all finish (or are cancelled) before the scope exits. API: «StructuredTaskScope». Since Java 25 it's opened with «StructuredTaskScope.open()» and configured with **Joiners** (e.g. «Joiner.allSuccessfulOrThrow()», «anySuccessfulResultOrThrow()», «awaitAll()»). It's still a **preview** API — requires «--enable-preview».`],
["The problem it solves", `With unstructured concurrency (ExecutorService + Futures) subtasks can outlive the method that started them; if one fails, the others keep running and waste resources ("thread leaks"); cancellation must be wired manually; thread dumps don't show which task belongs to which request. Structured concurrency gives automatic **error propagation, cancellation and observability**, similar to how structured programming replaced goto.`],
["How it works internally", `- Each «fork» starts a subtask in a new (by default **virtual**) thread owned by the scope.
- The Joiner decides the policy: e.g. «allSuccessfulOrThrow» — if any subtask fails, the scope cancels the rest (interrupts them) and «join()» throws; «anySuccessfulResultOrThrow» — first success wins, others are cancelled.
- «close()» (try-with-resources) ensures all subtasks are completed before leaving the block.
- Scopes form a **tree** that mirrors the call tree; **ScopedValue** bindings are inherited by subtasks; thread dumps in JSON format show the task hierarchy.
- Timeouts can be configured on the scope («cf -> cf.withTimeout(Duration)»).`],
["Architect's view", `- Ideal for **fan-out/fan-in** request handling: aggregate data from several services, "first successful replica wins" (hedged requests), parallel validation.
- Gives the reliability properties of reactive/CompletableFuture designs with the readability of sequential code — and no leaked work after timeouts.
- Because it's still preview (the API changed significantly in Java 25), use it in production only with a deliberate preview policy; otherwise wrap the pattern behind your own small utility so the switch later is localized.
- Combine with **ScopedValue** for request context and with timeouts/bulkheads for resilience.`],
["Pitfalls & best practices", `- Must call «join()» before reading subtask results; results of failed/cancelled subtasks throw.
- Subtasks must respond to interruption to be cancelled promptly.
- Preview API: names and shapes changed across releases (e.g. ShutdownOnFailure → Joiner in 25).`]
],
te: [
["ఇది ఏమిటి?", `Structured concurrency ఒక పని కోసం మొదలైన subtasks ని **ఒకే యూనిట్** గా చూస్తుంది: scope లో «fork» చేసి, parent «join» చేస్తుంది; scope ముగిసే లోపు అన్ని subtasks పూర్తి కావడం లేదా cancel కావడం ఖాయం. Java 25 లో «StructuredTaskScope.open()» మరియు **Joiners** («allSuccessfulOrThrow()», «anySuccessfulResultOrThrow()»). ఇంకా **preview** — «--enable-preview» అవసరం.`],
["ఏ సమస్యను పరిష్కరిస్తుంది?", `ExecutorService + Futures తో subtasks method ముగిసిన తర్వాత కూడా నడుస్తూ ఉండొచ్చు; ఒకటి fail అయినా మిగతావి వనరులు వృధా చేస్తాయి; cancellation మనమే రాయాలి. Structured concurrency ఆటోమేటిక్ గా error propagation, cancellation, observability ఇస్తుంది.`],
["లోపల ఎలా పనిచేస్తుంది?", `- ప్రతి «fork» ఒక కొత్త (default గా **virtual**) thread లో subtask మొదలుపెడుతుంది.
- Joiner policy నిర్ణయిస్తుంది: ఒకటి fail అయితే మిగతావి cancel చేసి «join()» exception విసరడం, లేదా మొదటి success గెలవడం.
- try-with-resources «close()» అన్ని subtasks ముగిసేలా చూస్తుంది.
- Scopes call tree లాంటి tree; ScopedValue bindings subtasks కి వారసత్వంగా వస్తాయి.`],
["ఆర్కిటెక్ట్ దృష్టిలో", `- **Fan-out/fan-in** కి అద్భుతం: చాలా services నుంచి data సేకరించడం, "మొదట వచ్చిన replica గెలుస్తుంది" (hedged requests).
- Reactive లాంటి reliability, sequential కోడ్ లాంటి సరళత.
- ఇంకా preview (Java 25 లో API బాగా మారింది) — production లో ఆలోచించి వాడండి, లేదా మీ సొంత చిన్న utility వెనక దాచండి.`],
["జాగ్రత్తలు & బెస్ట్ ప్రాక్టీసులు", `- ఫలితాలు చదివే ముందు «join()» తప్పనిసరి.
- Subtasks interruption కి స్పందించాలి.
- Preview API — releases మధ్య పేర్లు మారాయి.`]
],
ex: [
["Fan-out with fail-fast (Java 25 preview API)", `// javac --release 25 --enable-preview ... ; java --enable-preview ...
Dashboard load(String userId) throws InterruptedException {
    try (var scope = StructuredTaskScope.open(StructuredTaskScope.Joiner.allSuccessfulOrThrow())) {
        Subtask<Profile> profile = scope.fork(() -> profileService.get(userId));
        Subtask<List<Order>> orders = scope.fork(() -> orderService.recent(userId));
        Subtask<Rewards> rewards = scope.fork(() -> rewardsService.get(userId));

        scope.join();          // waits; if any fails, others are cancelled and join throws
        return new Dashboard(profile.get(), orders.get(), rewards.get());
    }                          // no subtask can outlive this block
}`, null],
["First successful result wins (hedged request)", `Price fastestQuote(List<Supplier> suppliers) throws InterruptedException {
    try (var scope = StructuredTaskScope.open(
            StructuredTaskScope.Joiner.<Price>anySuccessfulResultOrThrow(),
            cf -> cf.withTimeout(Duration.ofSeconds(2)))) {
        suppliers.forEach(s -> scope.fork(() -> s.quote()));
        return scope.join();   // first success; the rest are cancelled
    }
}`, null],
["Compared with unstructured code", `// Unstructured: if 'orders' fails, 'profile' keeps running; nothing cancels it.
Future<Profile> f1 = executor.submit(() -> profileService.get(id));
Future<List<Order>> f2 = executor.submit(() -> orderService.recent(id));
Profile p = f1.get();           // blocks even if f2 already failed
List<Order> o = f2.get();`, null]
],
qa: [
["What is structured concurrency?", `A model where concurrent subtasks are scoped to a code block: they're forked within a scope, the parent waits for them, and they can't outlive the scope. Failures propagate and trigger cancellation of siblings; the task hierarchy is visible in thread dumps.`],
["What problems does it solve compared with ExecutorService?", `Thread leaks (orphaned subtasks), missing cancellation on failure, manual error propagation, and poor observability (no parent-child relation between tasks).`],
["What changed in Java 25's structured concurrency preview?", `JEP 505 replaced the subclass-based policies (ShutdownOnFailure/ShutdownOnSuccess) with «StructuredTaskScope.open(Joiner)»; joiners define completion policies and the result of join(); configuration (timeout, thread factory, name) is supplied via a function.`],
["Is structured concurrency production-ready?", `It is still a preview API through Java 26, so it requires --enable-preview and may change. Teams adopt it with an explicit preview policy or wait for finalization; the concept can be emulated with virtual threads and careful cancellation meanwhile.`]
]
},

scopedvalues: {
title: "Scoped values (incubator 20, previews 21–24, permanent Java 25)",
en: [
["What it is", `JEP 506 (final in Java 25): «ScopedValue<T>» shares an **immutable** value with all code called within a bounded scope — including child threads created by structured concurrency — without passing it as a parameter. «ScopedValue.where(KEY, value).run(() -> ...)» binds it; «KEY.get()» reads it anywhere down the call tree; «KEY.isBound()», «orElse».`],
["The problem it solves", `«ThreadLocal» is commonly used for request context (user, tenant, trace ID, transaction) but has problems: values are **mutable** (any code can «set»), lifetime is **unbounded** (forgetting «remove()» leaks data between pooled requests — a security risk), and «InheritableThreadLocal» copies values to child threads — expensive with millions of virtual threads.`],
["How it works internally", `A binding exists only for the dynamic extent of «run»/«call»; when the lambda returns, the binding disappears — no cleanup needed. Values are immutable from the callee's point of view (they can only be **rebound** for a nested scope). Lookups are optimised (cached per thread) and child subtasks forked in a «StructuredTaskScope» inherit bindings at no copying cost.`],
["Architect's view", `- Use scoped values for **cross-cutting, read-only context**: authenticated principal, tenant ID, locale, correlation/trace ID, feature-flag snapshot.
- Set them once at the **boundary** (filter, message listener), read them deep in the stack — no parameter threading through 10 layers, no leakage after the request.
- They pair with virtual threads and structured concurrency as the Loom trio.
- Frameworks (Spring Security, MDC logging) still use ThreadLocal today; migrating is gradual. Keep explicit parameters for core business inputs — scoped values are for ambient context, not hidden dependencies.`],
["Pitfalls & best practices", `- «get()» on an unbound value throws «NoSuchElementException» — check «isBound()» at entry points that may run outside a scope.
- Don't store mutable objects in them (that reintroduces shared mutable state).
- Declare keys as «private static final» and expose accessor methods.`]
],
te: [
["ఇది ఏమిటి?", `«ScopedValue» (Java 25 లో final) ఒక **మార్చలేని** విలువను ఒక పరిమిత scope లో పిలిచే అన్ని కోడ్ తో — structured concurrency child threads తో సహా — parameters లేకుండా పంచుకుంటుంది. «ScopedValue.where(KEY, value).run(...)» తో bind చేసి, ఎక్కడైనా «KEY.get()» తో చదవవచ్చు.`],
["ఏ సమస్యను పరిష్కరిస్తుంది?", `Request context (user, tenant, trace ID) కోసం «ThreadLocal» వాడతారు, కానీ: ఎవరైనా మార్చవచ్చు; «remove()» మర్చిపోతే pooled threads లో ఒక request data మరో request కి లీక్ అవుతుంది (security ప్రమాదం); child threads కి copy చేయడం లక్షల virtual threads తో ఖరీదు.`],
["లోపల ఎలా పనిచేస్తుంది?", `Binding «run» నడుస్తున్నంత సేపే ఉంటుంది; ముగిసిన వెంటనే మాయమవుతుంది — cleanup అవసరం లేదు. చదివే వాళ్ళు మార్చలేరు (nested scope కి మళ్ళీ bind మాత్రమే). StructuredTaskScope subtasks copy లేకుండా వారసత్వంగా పొందుతాయి.`],
["ఆర్కిటెక్ట్ దృష్టిలో", `- **Read-only context** కోసం: logged-in user, tenant ID, locale, trace ID.
- Boundary (filter, listener) లో ఒకసారి set చేసి, లోతైన layers లో చదవండి — 10 layers ద్వారా parameter పంపాల్సిన పని లేదు, request తర్వాత లీక్ ఉండదు.
- Virtual threads, structured concurrency తో కలిసి Loom trio.
- ముఖ్యమైన business inputs ని explicit parameters గానే ఉంచండి.`],
["జాగ్రత్తలు & బెస్ట్ ప్రాక్టీసులు", `- Bind కాని value పై «get()» exception — «isBound()» check చేయండి.
- Mutable objects దాచకండి.`]
],
ex: [
["Request context without ThreadLocal", `public final class RequestContext {
    public static final ScopedValue<String> TENANT = ScopedValue.newInstance();
    public static final ScopedValue<String> TRACE_ID = ScopedValue.newInstance();
}

// At the boundary (e.g. servlet filter / message listener)
void handle(HttpRequest req) {
    ScopedValue.where(RequestContext.TENANT, req.header("X-Tenant"))
               .where(RequestContext.TRACE_ID, UUID.randomUUID().toString())
               .run(() -> controller.process(req));
}   // bindings vanish here — nothing to clean up

// Deep in the call stack
class OrderRepository {
    List<Order> findAll() {
        String tenant = RequestContext.TENANT.get();      // read-only
        return jdbc.query("SELECT * FROM orders WHERE tenant_id = ?", mapper, tenant);
    }
}`, null],
["Rebinding for a nested scope", `ScopedValue.where(USER, "asha").run(() -> {
    System.out.println(USER.get());                       // asha
    ScopedValue.where(USER, "system").run(() ->
        System.out.println(USER.get()));                  // system (nested only)
    System.out.println(USER.get());                       // asha again
});`, null],
["ThreadLocal leak it prevents", `static final ThreadLocal<User> CURRENT = new ThreadLocal<>();
// request 1 on pooled thread T: CURRENT.set(alice)  ... forgot CURRENT.remove()
// request 2 on the same thread T: CURRENT.get() -> alice   (data leak!)`, null]
],
qa: [
["ScopedValue vs ThreadLocal?", `ScopedValue: immutable, bound for a bounded dynamic scope, automatically unbound, cheaply inherited by structured-concurrency subtasks. ThreadLocal: mutable, unbounded lifetime (must remove manually), copying for inheritance, risk of leaks in thread pools, memory cost with many virtual threads.`],
["When should you use scoped values?", `For implicit, read-only context that many layers need: security principal, tenant, locale, trace IDs, transaction context — set at a boundary and read deep in the call chain.`],
["How do scoped values work with structured concurrency?", `Subtasks forked inside a StructuredTaskScope automatically see the parent's scoped value bindings, because the scope guarantees the subtasks finish within the binding's lifetime.`]
]
},

sequenced: {
title: "Sequenced collections (Java 21)",
en: [
["What it is", `JEP 431 adds interfaces for collections with a **defined encounter order**:
- «SequencedCollection<E>»: «getFirst()», «getLast()», «addFirst()», «addLast()», «removeFirst()», «removeLast()», «reversed()».
- «SequencedSet<E>» and «SequencedMap<K,V>» («firstEntry()», «lastEntry()», «pollFirstEntry()», «putFirst()», «sequencedKeySet()», «reversed()»).
Retrofitted into «List», «Deque», «LinkedHashSet», «SortedSet», «LinkedHashMap», «SortedMap»; «Collections.unmodifiableSequencedCollection» etc. added.`],
["The problem it solves", `Accessing the first/last element was inconsistent: «list.get(0)» / «list.get(list.size()-1)», «deque.getFirst()», «sortedSet.first()», and for «LinkedHashSet» there was no way except iterating. Reversing required different APIs. Code couldn't express "an ordered collection" as a type.`],
["How it works internally", `New default methods in the interfaces, overridden with efficient implementations. «reversed()» returns a **view** (no copying) — modifications through the view affect the original when supported. Unordered collections («HashSet», «HashMap») don't implement these interfaces.`],
["Architect's view", `- Use «SequencedCollection»/«SequencedMap» as parameter types when order matters but the concrete type doesn't — a more precise contract than «Collection».
- Simplifies recency structures (LRU via «LinkedHashMap.putLast/pollFirstEntry»), timelines, leaderboards.
- Upgrade note: adding «reversed()»/«getFirst()» to List can clash with existing methods in your own List implementations or Kotlin extension functions — check during Java 21 migration.`],
["Pitfalls & best practices", `- «getFirst()» on an empty collection throws «NoSuchElementException».
- «addFirst» on an immutable list throws UnsupportedOperationException; on «SortedSet» it's unsupported (order is defined by the comparator).`]
],
te: [
["ఇది ఏమిటి?", `Java 21 లో క్రమం (encounter order) ఉన్న collections కి కొత్త interfaces:
- «SequencedCollection»: «getFirst()», «getLast()», «addFirst()», «removeLast()», «reversed()».
- «SequencedSet», «SequencedMap» («firstEntry()», «pollFirstEntry()», «putLast()»).
List, Deque, LinkedHashSet, LinkedHashMap, SortedMap అన్నింటిలో జోడించారు.`],
["ఏ సమస్యను పరిష్కరిస్తుంది?", `మొదటి/చివరి element తీయడం ఒక్కో collection లో ఒక్కోలా ఉండేది: «list.get(list.size()-1)», «sortedSet.first()»; LinkedHashSet లో చివరిది కావాలంటే మొత్తం iterate చేయాలి. ఇప్పుడు అన్నింటికీ ఒకే API.`],
["లోపల ఎలా పనిచేస్తుంది?", `Interfaces లో default methods, సమర్థవంతమైన overrides. «reversed()» ఒక **view** — copy కాదు. HashSet, HashMap వంటి క్రమం లేనివి implement చేయవు.`],
["ఆర్కిటెక్ట్ దృష్టిలో", `- క్రమం ముఖ్యమైనప్పుడు parameter type గా «SequencedCollection» వాడండి — «Collection» కంటే ఖచ్చితమైన contract.
- LRU caches, timelines, leaderboards సులభం.
- Java 21 migration లో మీ సొంత List implementations లో «reversed()»/«getFirst()» తో clash అవుతుందేమో check చేయండి.`],
["జాగ్రత్తలు & బెస్ట్ ప్రాక్టీసులు", `- ఖాళీ collection పై «getFirst()» exception.
- Immutable list పై «addFirst» exception.`]
],
ex: [
["Uniform first/last/reversed", `List<String> list = new ArrayList<>(List.of("a", "b", "c"));
Deque<String> deque = new ArrayDeque<>(list);
LinkedHashSet<String> set = new LinkedHashSet<>(list);

System.out.println(list.getFirst() + deque.getFirst() + set.getFirst()); // aaa
System.out.println(set.getLast());                                       // c  (was impossible before)
System.out.println(list.reversed());                                     // [c, b, a]  (view)
list.addFirst("z");                                                      // [z, a, b, c]`, null],
["SequencedMap for recency", `LinkedHashMap<String, Instant> recentlyViewed = new LinkedHashMap<>();
void view(String productId) {
    recentlyViewed.remove(productId);
    recentlyViewed.putLast(productId, Instant.now());    // most recent at the end
    if (recentlyViewed.size() > 10) recentlyViewed.pollFirstEntry();   // evict oldest
}
Map.Entry<String, Instant> latest = recentlyViewed.lastEntry();
recentlyViewed.reversed().keySet().forEach(System.out::println);       // newest first`, null],
["Precise parameter type", `// Before: Collection<Event> says nothing about order
// After: the signature documents that order matters
Event latest(SequencedCollection<Event> timeline) { return timeline.getLast(); }`, null]
],
qa: [
["What are sequenced collections?", `Java 21 interfaces (SequencedCollection, SequencedSet, SequencedMap) for collections with a defined encounter order, providing uniform first/last access, add/remove at both ends, and a reversed view.`],
["Does reversed() copy the collection?", `No, it returns a view backed by the original; changes through either are visible in both (where the collection supports modification).`],
["Which collections are not sequenced?", `Collections without a defined order, like HashSet and HashMap (and their keySet/values views).`]
]
},

stringtemplates: {
title: "String templates (preview 21–22, withdrawn in 23)",
en: [
["What it is", `JEP 430 (Java 21 preview) and JEP 459 (Java 22 second preview) proposed **template expressions**: «STR."Hello \\{name}"», with template processors such as «STR», «FMT» and user-defined processors (e.g. a safe SQL processor producing a «PreparedStatement»). In **Java 23 the feature was removed** — it did not become permanent, and a redesign is being explored.`],
["The problem it solves", `String interpolation is common in other languages; in Java, concatenation and «String.format» are verbose, and naive interpolation encourages injection bugs (SQL, HTML, JSON). The design goal was interpolation that is **safe by construction** via processors that validate/escape.`],
["How it works internally", `The proposal split a template into fragments and embedded values, passing them to a processor object that produced the result (not necessarily a String). Feedback showed the «STR.» processor syntax was awkward and the design could be simplified, so it was withdrawn (preview features exist precisely to allow this).`],
["Architect's view", `A textbook example of why **preview features must not leak into production code**: teams that adopted «STR."..."» had to rewrite when upgrading to 23. Today use «formatted()», «String.format», «MessageFormat», text blocks, or StringBuilder — and for SQL always bind parameters; for HTML use auto-escaping template engines.`],
["Pitfalls & best practices", `Code using string templates fails to compile on Java 23+. Search for «STR."» and «FMT."» before upgrading from 21/22 with previews enabled.`]
],
te: [
["ఇది ఏమిటి?", `Java 21, 22 లో preview గా వచ్చిన «STR."Hello \\{name}"» లాంటి **string templates**. **Java 23 లో తొలగించారు** — permanent కాలేదు; కొత్త design పై పని జరుగుతోంది.`],
["ఏ సమస్యను పరిష్కరిస్తుంది?", `ఇతర భాషల్లో string interpolation సాధారణం; Java లో concatenation, «String.format» పొడవు. సాధారణ interpolation SQL/HTML injection కి దారి తీస్తుంది — processors ద్వారా సురక్షిత interpolation లక్ష్యం.`],
["లోపల ఎలా పనిచేస్తుంది?", `Template ని fragments మరియు values గా విడగొట్టి processor కి ఇచ్చేది. «STR.» syntax ఇబ్బందిగా ఉందని feedback రావడంతో తొలగించారు — preview features ఉన్నదే అందుకు.`],
["ఆర్కిటెక్ట్ దృష్టిలో", `**Preview features ని production కోడ్ లో వాడకూడదు** అనడానికి ఇది ఉత్తమ ఉదాహరణ: «STR."..."» వాడిన టీమ్స్ Java 23 కి upgrade అయినప్పుడు మళ్ళీ రాయాల్సి వచ్చింది. ఇప్పుడు «formatted()», text blocks వాడండి; SQL కి bind parameters.`],
["జాగ్రత్తలు & బెస్ట్ ప్రాక్టీసులు", `Java 23+ లో string templates కోడ్ compile కాదు. Upgrade ముందు «STR."» కోసం వెతకండి.`]
],
ex: [
["What it looked like (Java 21/22 preview only) and what to use now", `// Java 21/22 with --enable-preview ONLY — does not compile on Java 23+:
// String msg = STR."Order \\{order.id()} total \\{order.total()}";

// Today:
String msg = "Order %s total %s".formatted(order.id(), order.total());

// SQL: never interpolate values
PreparedStatement ps = conn.prepareStatement("SELECT * FROM users WHERE email = ?");
ps.setString(1, email);`, null]
],
qa: [
["What happened to string templates?", `They were previewed in Java 21 (JEP 430) and 22 (JEP 459), then removed in Java 23 without becoming permanent, because the design needed rethinking. A future, different proposal may come.`],
["What lesson does this teach about preview features?", `Preview features are complete but not permanent — they can change or be removed. Don't depend on them in production or published libraries without a policy accepting rework at each upgrade.`]
]
},

ffm: {
title: "Foreign Function & Memory API (incubator 17, preview 19–21, permanent Java 22)",
en: [
["What it is", `JEP 454 (final in Java 22) provides a pure-Java, safe, efficient way to **call native libraries** and **access off-heap memory**, replacing most uses of JNI and «sun.misc.Unsafe»/«ByteBuffer» for native memory. Key types:
- «Arena» — controls the **lifetime** of memory (confined, shared, auto, global); closing it frees memory deterministically.
- «MemorySegment» — a bounded, lifetime-checked region of memory (on- or off-heap).
- «MemoryLayout», «ValueLayout», «StructLayout» — describe native data structures; «VarHandle»s access fields.
- «Linker», «SymbolLookup», «FunctionDescriptor» — find a native function and produce a «MethodHandle» to call it (downcall), or create native function pointers to Java code (upcall).
- The «jextract» tool generates Java bindings from C header files.`],
["The problem it solves", `JNI requires writing C glue code, compiling it per platform, and is brittle and unsafe (crashes, leaks). «ByteBuffer» is limited to 2 GB and freed only by GC; «Unsafe» is unsupported and dangerous. Performance-sensitive apps (ML runtimes, databases, compression, GPU, OS APIs) need native interop and large off-heap memory.`],
["How it works internally", `- Every memory access is **bounds-checked** and **lifetime-checked** (temporal safety: accessing a segment after its arena is closed throws, no use-after-free crash). The JIT optimises checks away in hot loops.
- Downcalls are compiled into efficient stubs following the platform ABI (System V, Windows x64, AArch64...).
- Restricted methods (those that could crash the JVM, e.g. «Linker.downcallHandle», «reinterpret») print warnings unless «--enable-native-access=module» is granted — part of the JDK's "integrity by default" policy.`],
["Architect's view", `- Use FFM when you must integrate native libraries (OpenSSL, SQLite, TensorFlow/ONNX, BLAS, OS APIs) or manage very large off-heap data (caches, memory-mapped indexes) with deterministic lifetimes.
- Encapsulate native interop in a small, well-tested module with a clean Java API; treat it as a trust boundary.
- Generate bindings with jextract; enable native access explicitly per module.
- It's the foundation for libraries like Netty, Lucene and database drivers moving off Unsafe.`],
["Pitfalls & best practices", `- Native code can still crash the JVM — FFM makes the Java side safe, not the C side.
- Choose arena types carefully: «ofConfined» (single thread, fastest), «ofShared» (multi-thread), «ofAuto» (GC-managed), «global» (never freed).
- Match layouts and calling conventions exactly (struct padding, sizes per platform).`]
],
te: [
["ఇది ఏమిటి?", `Java 22 లో final అయిన FFM API — **native libraries (C) ని పిలవడానికి** మరియు **heap బయటి memory** వాడటానికి సురక్షితమైన pure-Java మార్గం. JNI, «Unsafe» స్థానంలో వచ్చింది. ముఖ్యమైనవి:
- «Arena» — memory యొక్క **జీవితకాలం**; close చేస్తే వెంటనే free.
- «MemorySegment» — హద్దులు check చేసే memory భాగం.
- «Linker», «SymbolLookup» — native function ని కనుక్కొని «MethodHandle» గా పిలవడం.
- «jextract» — C headers నుంచి Java bindings తయారీ.`],
["ఏ సమస్యను పరిష్కరిస్తుంది?", `JNI కి C glue code రాసి, ప్రతి platform కి compile చేయాలి — పెళుసుగా, ప్రమాదకరంగా (crashes, leaks). ByteBuffer 2 GB పరిమితి, GC వచ్చినప్పుడే free. ML runtimes, databases, GPU లాంటి వాటికి native interop కావాలి.`],
["లోపల ఎలా పనిచేస్తుంది?", `- ప్రతి memory access కి **bounds check** మరియు **lifetime check** — arena close చేసిన తర్వాత access చేస్తే exception, crash కాదు. Hot loops లో JIT ఈ checks ని తీసేస్తుంది.
- Native calls platform ABI ప్రకారం సమర్థవంతమైన stubs.
- ప్రమాదకరమైన methods కి «--enable-native-access» అనుమతి కావాలి.`],
["ఆర్కిటెక్ట్ దృష్టిలో", `- Native libraries (OpenSSL, SQLite, ONNX, OS APIs) integrate చేయాల్సినప్పుడు లేదా పెద్ద off-heap data నిర్వహించాల్సినప్పుడు FFM వాడండి.
- Native interop ని ఒక చిన్న, బాగా test చేసిన module లో దాచి, శుభ్రమైన Java API ఇవ్వండి — అది trust boundary.
- Netty, Lucene లాంటి libraries Unsafe నుంచి FFM కి మారుతున్నాయి.`],
["జాగ్రత్తలు & బెస్ట్ ప్రాక్టీసులు", `- Native కోడ్ ఇంకా JVM ని crash చేయగలదు — FFM Java వైపు మాత్రమే సురక్షితం చేస్తుంది.
- Arena రకాన్ని జాగ్రత్తగా ఎంచుకోండి (confined, shared, auto, global).
- Struct layouts ని platform ప్రకారం ఖచ్చితంగా match చేయండి.`]
],
ex: [
["Calling C's strlen", `Linker linker = Linker.nativeLinker();
MethodHandle strlen = linker.downcallHandle(
        linker.defaultLookup().find("strlen").orElseThrow(),
        FunctionDescriptor.of(ValueLayout.JAVA_LONG, ValueLayout.ADDRESS));

try (Arena arena = Arena.ofConfined()) {
    MemorySegment cString = arena.allocateFrom("Hello FFM");   // UTF-8, NUL-terminated, off-heap
    long len = (long) strlen.invokeExact(cString);
    System.out.println(len);                                     // 9
}   // memory freed deterministically here
// run with: java --enable-native-access=ALL-UNNAMED Main`, null],
["Off-heap struct array", `// struct Point { int x; int y; }
StructLayout POINT = MemoryLayout.structLayout(
        ValueLayout.JAVA_INT.withName("x"), ValueLayout.JAVA_INT.withName("y"));
VarHandle X = POINT.varHandle(MemoryLayout.PathElement.groupElement("x"));
VarHandle Y = POINT.varHandle(MemoryLayout.PathElement.groupElement("y"));

try (Arena arena = Arena.ofConfined()) {
    MemorySegment points = arena.allocate(POINT, 1_000_000);       // ~8 MB off-heap
    for (long i = 0; i < 1_000_000; i++) {
        MemorySegment p = points.asSlice(i * POINT.byteSize(), POINT);
        X.set(p, 0L, (int) i);
        Y.set(p, 0L, (int) (i * 2));
    }
}
// points.get(...) after close -> IllegalStateException, not a JVM crash`, null],
["Generating bindings with jextract", `jextract --output src/main/java -t org.sqlite sqlite3.h
// then call generated static methods, e.g. sqlite3_open(...) from Java`, null]
],
qa: [
["What is the Foreign Function & Memory API?", `A Java 22 standard API for calling native functions and managing native memory safely from pure Java: Arenas for deterministic lifetime, MemorySegments with spatial/temporal safety, layouts for native structs, and a Linker producing MethodHandles for native functions.`],
["FFM vs JNI?", `JNI needs hand-written C glue compiled per platform, is verbose and error-prone. FFM needs only Java (bindings can be generated by jextract), offers bounds/lifetime safety for memory, and often performs as well or better. Both can still crash if the native code misbehaves.`],
["FFM MemorySegment vs ByteBuffer?", `Segments use 64-bit sizes (no 2 GB limit), have deterministic deallocation via Arenas (ByteBuffers rely on GC/Cleaner), support structured layouts and VarHandles, and provide temporal safety (no use-after-free).`],
["What is --enable-native-access?", `A flag granting a module permission to call restricted FFM methods (like creating downcall handles). Without it, the JVM warns (and in future may deny), keeping the platform's integrity guarantees explicit.`]
]
},

vectorapi: {
title: "Vector API (incubator since Java 16)",
en: [
["What it is", `The Vector API («jdk.incubator.vector», JEP 338 → … → JEP 529 eleventh incubator in Java 26) lets Java code express **SIMD** computations — operations on whole vectors of values (e.g. 8 floats at once) — that the JIT compiles to CPU vector instructions (SSE/AVX on x86, NEON/SVE on ARM), with a graceful fallback on unsupported hardware.`],
["The problem it solves", `Auto-vectorisation by the JIT only works for simple loops and is unpredictable. Numeric workloads (ML inference, image processing, cryptography, search engines, analytics) need reliable data-parallel performance without dropping to C/JNI.`],
["How it works internally", `«VectorSpecies» chooses the vector shape (e.g. «FloatVector.SPECIES_PREFERRED» = widest supported). Operations like «fromArray», «mul», «add», «reduceLanes» are **intrinsified** by C2 into vector instructions. Masks handle loop tails. It remains in incubation because it's waiting for **Project Valhalla** value classes, so vectors can become true value types.`],
["Architect's view", `Niche but high-impact: libraries (Lucene uses it for vector similarity search, ML/AI libraries, compression) benefit; typical business services don't need it. Since it's incubating (requires «--add-modules jdk.incubator.vector»), isolate usage behind an interface with a scalar fallback and benchmark with JMH on target hardware.`],
["Pitfalls & best practices", `- Without C2 intrinsics (e.g. interpreter, unsupported CPU) it can be slower than scalar code.
- Incubator APIs can change every release — pin versions and wrap usage.`]
],
te: [
["ఇది ఏమిటి?", `Vector API (Java 16 నుంచి incubator) — ఒకేసారి చాలా విలువలపై (ఉదా: 8 floats) పనిచేసే **SIMD** లెక్కలను Java లో రాయడానికి. JIT వాటిని CPU vector instructions (AVX, NEON) గా మారుస్తుంది.`],
["ఏ సమస్యను పరిష్కరిస్తుంది?", `JIT auto-vectorization సరళమైన loops కి మాత్రమే, నమ్మదగినది కాదు. ML, image processing, search, analytics కి C/JNI లేకుండా నమ్మదగిన వేగం కావాలి.`],
["లోపల ఎలా పనిచేస్తుంది?", `«VectorSpecies» vector పరిమాణాన్ని ఎంచుకుంటుంది; «mul», «add» లాంటి operations ని C2 vector instructions గా మారుస్తుంది. **Project Valhalla** value classes కోసం ఎదురుచూస్తూ ఇంకా incubator లో ఉంది.`],
["ఆర్కిటెక్ట్ దృష్టిలో", `ప్రత్యేక అవసరాలకే: Lucene (vector search), ML libraries. సాధారణ business services కి అవసరం లేదు. Incubator కాబట్టి interface వెనక దాచి, scalar fallback ఉంచి, JMH తో benchmark చేయండి.`],
["జాగ్రత్తలు & బెస్ట్ ప్రాక్టీసులు", `- C2 intrinsics లేకపోతే సాధారణ కోడ్ కంటే నెమ్మది కావచ్చు.
- ప్రతి release లో API మారవచ్చు.`]
],
ex: [
["Vectorised dot product", `// javac/java --add-modules jdk.incubator.vector
static final VectorSpecies<Float> S = FloatVector.SPECIES_PREFERRED;

static float dot(float[] a, float[] b) {
    var acc = FloatVector.zero(S);
    int i = 0, upper = S.loopBound(a.length);
    for (; i < upper; i += S.length()) {
        var va = FloatVector.fromArray(S, a, i);
        var vb = FloatVector.fromArray(S, b, i);
        acc = va.fma(vb, acc);                    // fused multiply-add on all lanes
    }
    float sum = acc.reduceLanes(VectorOperators.ADD);
    for (; i < a.length; i++) sum += a[i] * b[i]; // scalar tail
    return sum;
}`, `Typical use: cosine similarity for embeddings in vector search.`]
],
qa: [
["What is the Vector API?", `An incubating Java API to express SIMD vector computations that the JIT reliably compiles to hardware vector instructions, with fallbacks — for numeric, ML and data-processing kernels.`],
["Why is it still incubating?", `It's waiting for Project Valhalla's value classes so vector types can be proper value objects; until then the API stays in incubation to allow changes.`]
]
}

});
