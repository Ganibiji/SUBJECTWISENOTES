// Knowledge base: Java 22 – 27 features
window.K = window.K || {};
Object.assign(K, {

flexctor: {
title: "Flexible constructor bodies (preview 22–24, permanent Java 25)",
en: [
["What it is", `JEP 513 (final in Java 25; previewed as "statements before super()" in 22 and "flexible constructor bodies" in 23–24): a constructor may run statements **before** the explicit «super(...)» or «this(...)» call. This **prologue** can validate arguments, compute values to pass to the superclass, and **initialize the class's own fields** — but cannot use «this» (no instance method calls, no reading fields).`],
["The problem it solves", `Previously «super(...)» had to be the first statement. To validate or transform arguments you used awkward static helper methods or did the work *after* the superclass constructor ran — wasting work on invalid input, and allowing the superclass constructor to call an overridden method that sees **uninitialized subclass fields** (a classic bug).`],
["How it works internally", `The JVM had always allowed some code before «invokespecial <init>» as long as it doesn't touch the uninitialized «this»; the language rule was stricter. Now the compiler checks the prologue is in an **early construction context**: it may assign fields of the class being constructed, read parameters/locals, call static methods — but not read fields or call instance methods. Fields assigned in the prologue are visible to overridden methods called from the superclass constructor.`],
["Architect's view", `- **Fail fast**: validate before expensive superclass initialization (e.g. a superclass that opens a connection).
- **Safer inheritance**: initialize subclass fields before the superclass constructor calls overridable methods — removes a whole class of "null in overridden method" bugs.
- Makes records/value-like classes and frameworks' generated constructors cleaner; it's also groundwork for Project Valhalla's value classes, whose fields must be set before super().`],
["Pitfalls & best practices", `- Using «this» explicitly or implicitly (calling an instance method, reading a field) in the prologue is a compile error.
- Keep prologues short — complex logic still belongs in factory methods.`]
],
te: [
["ఇది ఏమిటి?", `Java 25 లో final: constructor లో «super(...)» లేదా «this(...)» కి **ముందు** statements రాయవచ్చు. ఈ **prologue** లో arguments ని validate చేయవచ్చు, superclass కి పంపే విలువలు లెక్కించవచ్చు, తన సొంత fields ని initialize చేయవచ్చు — కానీ «this» వాడకూడదు.`],
["ఏ సమస్యను పరిష్కరిస్తుంది?", `ముందు «super(...)» మొదటి statement గా ఉండాలి. Validation కోసం static helper methods లేదా super తర్వాత check — తప్పు input పై పని వృధా. Superclass constructor override అయిన method పిలిస్తే subclass fields ఇంకా null — పాత bug.`],
["లోపల ఎలా పనిచేస్తుంది?", `JVM ఎప్పుడో అనుమతించేది; భాష నియమమే కఠినం. ఇప్పుడు compiler prologue ని check చేస్తుంది: fields assign చేయవచ్చు, parameters చదవవచ్చు, static methods పిలవవచ్చు — fields చదవడం, instance methods పిలవడం కుదరదు.`],
["ఆర్కిటెక్ట్ దృష్టిలో", `- **Fail fast**: ఖరీదైన superclass initialization ముందే validate.
- **సురక్షిత inheritance**: superclass constructor override methods పిలిచే ముందే subclass fields సిద్ధం.
- Project Valhalla value classes కి పునాది.`],
["జాగ్రత్తలు & బెస్ట్ ప్రాక్టీసులు", `- Prologue లో «this» వాడితే compile error.
- పెద్ద logic factory methods లో ఉంచండి.`]
],
ex: [
["Validate before super()", `public class PositiveBigInteger extends BigInteger {
    public PositiveBigInteger(long value) {
        if (value <= 0) throw new IllegalArgumentException("non-positive: " + value); // before super!
        super(String.valueOf(value));
    }
}`, null],
["Initialize a field before the superclass calls an overridden method", `class Base {
    Base() { describe(); }                 // calls an overridable method (questionable, but common)
    void describe() {}
}
class Child extends Base {
    private final String name;
    Child(String name) {
        this.name = Objects.requireNonNull(name);   // allowed: assigning own field in prologue
        super();
    }
    @Override void describe() { System.out.println("Child " + name); }
}
new Child("A");   // Java 25: prints "Child A"  (before: "Child null")`, null],
["Preparing superclass arguments", `class Certificate extends Document {
    Certificate(byte[] pem) {
        var parsed = PemParser.parse(pem);          // static call, local variable
        if (parsed.expired()) throw new CertificateExpired(parsed.subject());
        super(parsed.subject(), parsed.body());
    }
}`, null]
],
qa: [
["What are flexible constructor bodies?", `A Java 25 feature allowing statements before an explicit super(...)/this(...) call, in an early construction context where the object can't be referenced but fields of the class can be assigned.`],
["What can and can't you do before super()?", `Can: validate/transform parameters, declare locals, call static methods, throw exceptions, assign the current class's fields. Can't: read fields, call instance methods, pass «this» anywhere, use «super.» member access.`],
["Why does it make inheritance safer?", `Subclass fields can be initialized before the superclass constructor runs, so overridden methods invoked from the superclass constructor no longer observe default (null/0) values.`]
]
},

gatherers: {
title: "Stream Gatherers (preview 22–23, permanent Java 24)",
en: [
["What it is", `JEP 485 (final in Java 24): «Stream.gather(Gatherer)» lets you add **custom intermediate operations** to streams, just as «collect(Collector)» allows custom terminal operations. Built-ins in «java.util.stream.Gatherers»:
- «windowFixed(n)» — non-overlapping batches: [1,2,3],[4,5,6]…
- «windowSliding(n)» — overlapping windows: [1,2,3],[2,3,4]…
- «fold(init, fn)» — stateful fold emitting one result.
- «scan(init, fn)» — running accumulation (prefix sums).
- «mapConcurrent(maxConcurrency, fn)» — map using **virtual threads** with bounded concurrency, preserving order.`],
["The problem it solves", `The fixed set of intermediate ops (map, filter, flatMap, distinct, sorted…) couldn't express batching, sliding windows, deduplication by key, running totals or bounded-concurrency mapping. Developers had to collect into lists and re-stream, write custom Spliterators, or abandon streams.`],
["How it works internally", `A Gatherer has four functions: **initializer** (create per-pipeline state), **integrator** (receive each element, update state, push 0..n results downstream, and can **short-circuit** by returning false), **combiner** (merge states for parallel streams), and **finisher** (emit remaining output at the end). «Gatherer.ofSequential(...)» for sequential-only logic. Gatherers compose with «andThen».`],
["Architect's view", `- Turns streams into a capable **in-memory data-flow tool**: batching records for bulk DB inserts/API calls («windowFixed(500)»), moving averages for metrics («windowSliding»), running balances («scan»), and **controlled fan-out I/O** («mapConcurrent(20, this::callService)») — a simple bulkhead with virtual threads.
- Package domain-specific gatherers («distinctBy», «rateLimited», «chunkByTime») in a shared library for consistent semantics.
- Still keep big data in databases/stream processors; gatherers are for in-process pipelines.`],
["Pitfalls & best practices", `- Stateful gatherers must create fresh state in the initializer — never share mutable state across pipelines.
- «mapConcurrent» is bounded, but downstream systems still need their own limits.
- Parallel support requires a correct combiner; otherwise use ofSequential.`]
],
te: [
["ఇది ఏమిటి?", `Java 24 లో final: «Stream.gather(Gatherer)» తో streams కి **మన సొంత intermediate operations** జోడించవచ్చు. Built-ins:
- «windowFixed(n)» — batches: [1,2,3],[4,5,6]
- «windowSliding(n)» — overlapping windows
- «fold», «scan» (running totals)
- «mapConcurrent(n, fn)» — **virtual threads** తో పరిమిత concurrency లో map, క్రమం కాపాడుతూ.`],
["ఏ సమస్యను పరిష్కరిస్తుంది?", `ముందు ఉన్న operations (map, filter...) తో batching, sliding windows, key ఆధారంగా distinct, running totals చేయలేం. List లోకి collect చేసి మళ్ళీ stream చేయాల్సి వచ్చేది.`],
["లోపల ఎలా పనిచేస్తుంది?", `Gatherer కి నాలుగు భాగాలు: **initializer** (state తయారీ), **integrator** (ప్రతి element ని తీసుకుని 0..n ఫలితాలు ముందుకు పంపడం, అవసరమైతే ఆపడం), **combiner** (parallel కోసం), **finisher** (చివర మిగిలినవి పంపడం).`],
["ఆర్కిటెక్ట్ దృష్టిలో", `- Bulk DB inserts కోసం batching («windowFixed(500)»), metrics కి moving averages, running balances («scan»), **నియంత్రిత I/O fan-out** («mapConcurrent(20, ...)») — virtual threads తో చిన్న bulkhead.
- Domain-specific gatherers ని shared library లో పెట్టండి.
- పెద్ద data కి ఇప్పటికీ databases/stream processors.`],
["జాగ్రత్తలు & బెస్ట్ ప్రాక్టీసులు", `- State ని initializer లో కొత్తగా తయారు చేయండి — pipelines మధ్య పంచుకోకండి.
- Parallel కావాలంటే సరైన combiner; లేకపోతే ofSequential.`]
],
ex: [
["Built-in gatherers", `List<List<Integer>> batches = IntStream.rangeClosed(1, 7).boxed()
    .gather(Gatherers.windowFixed(3)).toList();         // [[1,2,3],[4,5,6],[7]]

List<Double> movingAvg = Stream.of(10, 20, 30, 40)
    .gather(Gatherers.windowSliding(2))
    .map(w -> w.stream().mapToInt(i -> i).average().orElse(0))
    .toList();                                           // [15.0, 25.0, 35.0]

List<Integer> runningTotal = Stream.of(5, 10, 15)
    .gather(Gatherers.scan(() -> 0, Integer::sum)).toList();   // [5, 15, 30]`, null],
["Batch inserts and bounded concurrent calls", `orders.stream()
      .gather(Gatherers.windowFixed(500))
      .forEach(batch -> orderRepository.batchInsert(batch));   // 500 rows per round-trip

List<Enriched> enriched = customerIds.stream()
      .gather(Gatherers.mapConcurrent(20, id -> crmClient.fetch(id))) // max 20 in flight, virtual threads
      .toList();                                                      // order preserved`, null],
["A custom gatherer: distinctBy", `static <T, K> Gatherer<T, ?, T> distinctBy(Function<? super T, ? extends K> key) {
    return Gatherer.ofSequential(
        HashSet<K>::new,                                         // initializer: per-pipeline state
        Gatherer.Integrator.ofGreedy((seen, element, downstream) -> {
            if (seen.add(key.apply(element))) return downstream.push(element);
            return true;                                         // keep going
        }));
}
List<User> uniqueByEmail = users.stream().gather(distinctBy(User::email)).toList();`, null]
],
qa: [
["What are stream gatherers?", `A Java 24 API to define custom intermediate stream operations via «Stream.gather», composed of initializer, integrator, combiner and finisher functions, plus built-ins like windowFixed, windowSliding, fold, scan and mapConcurrent.`],
["Gatherer vs Collector?", `A Collector is a terminal operation that reduces the stream to a result. A Gatherer is an intermediate operation that transforms the stream (1:1, 1:n, n:1, n:m), can keep state, short-circuit, and continue the pipeline.`],
["What does mapConcurrent do?", `Maps elements concurrently using virtual threads with a maximum concurrency level, while preserving encounter order — useful for bounded parallel I/O calls inside a stream.`]
]
},

unnamed: {
title: "Unnamed variables and patterns «_» (preview 21, permanent Java 22)",
en: [
["What it is", `JEP 456 (final in Java 22): the underscore «_» declares a variable or pattern component that is **intentionally unused**:
- Unused locals, catch parameters, lambda parameters, for-loop variables, try-with-resources variables: «catch (NumberFormatException _)», «(k, _) -> k».
- **Unnamed pattern** in record patterns: «case Point(var x, _)».
- Multiple patterns in one case without bindings: «case Circle _, Square _ -> ...».`],
["The problem it solves", `Developers had to invent names like «ignored», «unused», «e» for values they never use — noise that also triggers linter warnings and misleads readers into thinking the variable matters. In record patterns, listing every component just to reach one is verbose.`],
["How it works internally", `«_» became a keyword-like token for this use (it was already illegal as an identifier since Java 9). The compiler doesn't create a usable binding; multiple «_» can appear in the same scope. In patterns, «_» matches anything (including null) without binding.`],
["Architect's view", `A readability feature that **communicates intent**: reviewers immediately see which values are deliberately ignored. Particularly useful with record patterns on wide records and with exhaustive switches where several cases share one handler. Keep in mind that ignoring exceptions with «catch (X _)» should still be a conscious, commented decision.`],
["Pitfalls & best practices", `- «_» can't be read — using it as an expression is an error.
- Don't use unnamed catch parameters to silently swallow exceptions that matter.`]
],
te: [
["ఇది ఏమిటి?", `Java 22 లో final: «_» తో **కావాలనే వాడని** variable లేదా pattern component ని సూచించవచ్చు: «catch (NumberFormatException _)», «(k, _) -> k», «case Point(var x, _)».`],
["ఏ సమస్యను పరిష్కరిస్తుంది?", `వాడని variables కి «ignored», «unused» లాంటి పేర్లు పెట్టాల్సి వచ్చేది — శబ్దం, linter warnings. Record patterns లో ఒక component కోసం అన్నీ రాయాల్సి వచ్చేది.`],
["లోపల ఎలా పనిచేస్తుంది?", `Compiler ఉపయోగించగలిగే variable తయారు చేయదు; ఒకే scope లో చాలా «_» ఉండవచ్చు. Patterns లో «_» ఏదైనా (null తో సహా) match చేస్తుంది.`],
["ఆర్కిటెక్ట్ దృష్టిలో", `ఉద్దేశ్యాన్ని స్పష్టం చేసే readability feature — reviewers కి ఏ విలువలు కావాలనే వదిలేశారో వెంటనే తెలుస్తుంది. Exceptions ని «_» తో వదిలేయడం ఆలోచించి, comment తో చేయాలి.`],
["జాగ్రత్తలు & బెస్ట్ ప్రాక్టీసులు", `- «_» ని చదవలేం.
- ముఖ్యమైన exceptions ని నిశ్శబ్దంగా మింగేయకండి.`]
],
ex: [
["Common uses", `// catch parameter
try { return Integer.parseInt(s); }
catch (NumberFormatException _) { return 0; }        // deliberately ignored

// lambda parameter
map.forEach((key, _) -> System.out.println(key));

// loop variable used only for counting
int count = 0;
for (Order _ : orders) count++;

// record pattern: only need x
if (obj instanceof Point(var x, _)) System.out.println(x);`, null],
["Grouping cases without bindings", `String category(Shape s) {
    return switch (s) {
        case Circle _, Ellipse _   -> "round";
        case Square _, Rect _      -> "angular";
    };
}`, null]
],
qa: [
["What does _ mean in Java 22+?", `An unnamed variable or pattern: a declaration that intentionally isn't used (catch params, lambda params, locals, loop vars) or a pattern component that matches anything without binding.`],
["Why allow multiple patterns in one case only when unnamed?", `Because bindings from different alternatives wouldn't be definitely assigned. With unnamed patterns, no bindings are introduced, so several patterns can safely share one case body.`]
]
},

classfile: {
title: "Class-File API (preview 22–23, permanent Java 24)",
en: [
["What it is", `JEP 484 (final in Java 24): «java.lang.classfile» — a standard API to **parse, generate and transform** Java class files. Class files are modelled as immutable trees of elements (ClassModel → FieldModel/MethodModel → CodeModel → instructions). Building uses builders with lambdas; transformation uses «ClassTransform»/«CodeTransform» that can drop, replace or add elements.`],
["The problem it solves", `The JDK and the ecosystem relied on third-party libraries (ASM, BCEL, Javassist, ByteBuddy) to manipulate bytecode. The class-file format changes every six months with each JDK release, so frameworks broke until their bytecode library was updated ("ASM doesn't support class file version 67"). The JDK itself embedded a copy of ASM. A standard API that always matches the running JDK fixes this lag.`],
["How it works internally", `Parsing is **lazy** — only inflated when accessed. Generation computes stack maps and constant pools automatically. Transformations stream elements through user functions, copying unchanged parts efficiently. It uses the Constants API («ClassDesc», «MethodTypeDesc») for symbolic references. Internally the JDK has migrated tools like «javap», jlink plugins and lambda generation to it.`],
["Architect's view", `Primarily for **framework, agent and tool authors**: instrumentation agents (APM, coverage), proxies/AOP, ORMs, mocking frameworks, build-time code generators, security scanners. Benefit for application teams: faster adoption of new JDK versions because frameworks no longer wait for ASM releases. If you write Java agents or code generators, prefer the Class-File API for new code.`],
["Pitfalls & best practices", `- It targets the class-file versions the current JDK supports; producing classes for older JDKs requires care with version and features.
- Higher-level tasks (simple proxies) are still easier with ByteBuddy, which is itself adopting the API.`]
],
te: [
["ఇది ఏమిటి?", `Java 24 లో final: «java.lang.classfile» — class files ని **parse, generate, transform** చేయడానికి standard API. Class file ని immutable elements tree గా చూపిస్తుంది; builders, transforms తో మార్చవచ్చు.`],
["ఏ సమస్యను పరిష్కరిస్తుంది?", `JDK మరియు frameworks bytecode కోసం ASM, ByteBuddy లాంటి third-party libraries పై ఆధారపడ్డాయి. ప్రతి 6 నెలలకు class-file format మారుతుంది — library update అయ్యే వరకు frameworks విరిగేవి. JDK తో ఎప్పుడూ సరిపోయే standard API ఈ ఆలస్యాన్ని తొలగిస్తుంది.`],
["లోపల ఎలా పనిచేస్తుంది?", `Parsing lazy గా; generation లో stack maps, constant pool ఆటోమేటిక్. Transformations మార్చని భాగాలను సమర్థవంతంగా copy చేస్తాయి. JDK లోని javap, jlink లాంటి tools ఇప్పుడు ఇదే వాడతాయి.`],
["ఆర్కిటెక్ట్ దృష్టిలో", `ముఖ్యంగా **framework, agent, tool authors** కోసం: APM agents, AOP proxies, ORMs, mocking, code generators. Application teams కి లాభం: కొత్త JDK versions ని త్వరగా అందుకోవచ్చు.`],
["జాగ్రత్తలు & బెస్ట్ ప్రాక్టీసులు", `- సాధారణ proxies కి ByteBuddy ఇంకా సులభం.`]
],
ex: [
["Generate a class", `byte[] bytes = ClassFile.of().build(ClassDesc.of("com.acme.Hello"), cb -> cb
    .withFlags(ClassFile.ACC_PUBLIC)
    .withMethod("greet", MethodTypeDesc.of(ConstantDescs.CD_String),
                ClassFile.ACC_PUBLIC | ClassFile.ACC_STATIC,
                mb -> mb.withCode(code -> code
                    .ldc("Hello from generated bytecode")
                    .areturn())));
Class<?> hello = MethodHandles.lookup().defineHiddenClass(bytes, true).lookupClass();`, null],
["Transform: remove debug methods", `ClassFile cf = ClassFile.of();
ClassModel model = cf.parse(Files.readAllBytes(Path.of("Service.class")));
byte[] stripped = cf.transformClass(model, ClassTransform.dropping(
        e -> e instanceof MethodModel m && m.methodName().stringValue().startsWith("debug")));`, null],
["Inspect a class (like javap)", `ClassModel cm = ClassFile.of().parse(bytes);
for (MethodModel m : cm.methods())
    System.out.println(m.methodName() + " " + m.methodType());`, null]
],
qa: [
["What is the Class-File API and why was it added?", `A standard JDK API (final in Java 24) to read, write and transform class files. It removes the ecosystem's dependence on third-party bytecode libraries that lag behind the six-month class-file format changes, and lets the JDK drop its internal ASM copy.`],
["Who should use the Class-File API?", `Authors of Java agents, instrumentation/APM tools, frameworks generating proxies or adapters, ORMs, mocking libraries, static analysers and build-time code generators.`]
]
},

moduleimport: {
title: "Module import declarations (preview 23–24, permanent Java 25)",
en: [
["What it is", `JEP 511 (final in Java 25): «import module M;» imports **all public top-level types of all packages exported by module M** (and modules it reads transitively via «requires transitive»). Example: «import module java.base;» brings «List», «Map», «Path», «Files», «Stream», «LocalDate»… in one line. It works in **any** source file, modular or not.`],
["The problem it solves", `Beginners and scripts needed many «import» lines; experienced developers often use wildcard package imports that still require knowing which package each type lives in. Module imports give coarse-grained, easy imports — especially useful with compact source files and teaching.`],
["How it works internally", `It's an on-demand import of every exported package. Ambiguities are resolved by normal rules: single-type imports shadow on-demand imports; if two imported modules export types with the same simple name («java.util.List» vs «java.awt.List» with «import module java.desktop»), you must add an explicit single-type import to disambiguate. Compact source files implicitly «import module java.base».`],
["Architect's view", `Great for scripts, prototypes, tests, teaching and JShell-like code. In large production codebases, explicit single-type imports remain clearer for code review and minimise ambiguity when dependencies change — define a team convention (e.g. allow module imports in tests/tools, explicit imports in main code). Note it doesn't change dependencies: the module must be readable/on the path already.`],
["Pitfalls & best practices", `- Name clashes (List, Date, Element) appear when importing several broad modules.
- Doesn't replace «requires» in module-info; it's only about name resolution.`]
],
te: [
["ఇది ఏమిటి?", `Java 25 లో final: «import module M;» — ఆ module export చేసే అన్ని packages లోని public types ని ఒకే line లో import చేస్తుంది. «import module java.base;» తో List, Map, Path, Stream, LocalDate అన్నీ వస్తాయి. ఏ source file లోనైనా వాడవచ్చు.`],
["ఏ సమస్యను పరిష్కరిస్తుంది?", `Beginners, scripts కి చాలా import lines కావాలి; ఏ type ఏ package లో ఉందో గుర్తుంచుకోవాలి. Module imports సులభం — compact source files, teaching కి ఉపయోగం.`],
["లోపల ఎలా పనిచేస్తుంది?", `ప్రతి exported package ని on-demand import చేసినట్టే. రెండు modules లో ఒకే పేరు గల types ఉంటే (java.util.List vs java.awt.List) స్పష్టమైన single-type import తో ఎంచుకోవాలి. Compact source files ఆటోమేటిక్ గా «java.base» ని import చేస్తాయి.`],
["ఆర్కిటెక్ట్ దృష్టిలో", `Scripts, prototypes, tests, teaching కి అద్భుతం. పెద్ద production codebases లో explicit imports code review కి స్పష్టం — టీమ్ convention నిర్ణయించండి. Dependencies మారవు — కేవలం పేర్ల resolution.`],
["జాగ్రత్తలు & బెస్ట్ ప్రాక్టీసులు", `- చాలా modules import చేస్తే పేర్ల clashes.
- module-info లోని «requires» కి ప్రత్యామ్నాయం కాదు.`]
],
ex: [
["One import for the core library", `import module java.base;          // List, Map, Files, Path, Stream, LocalDate, ...

public class Report {
    public static void main(String[] args) throws IOException {
        List<String> lines = Files.readAllLines(Path.of("sales.csv"));
        Map<String, Long> byRegion = lines.stream()
            .collect(Collectors.groupingBy(l -> l.split(",")[0], Collectors.counting()));
        System.out.println(LocalDate.now() + " " + byRegion);
    }
}`, null],
["Resolving an ambiguity", `import module java.base;      // exports java.util.List
import module java.desktop;   // exports java.awt.List
import java.util.List;        // single-type import wins: List means java.util.List`, null]
],
qa: [
["What does import module do?", `It imports, on demand, all public top-level types from every package exported by the named module (plus transitively required modules' exports), simplifying imports — final in Java 25.`],
["How are name conflicts handled?", `Single-type imports take precedence over on-demand (package or module) imports. If two module imports provide the same simple name and you use it, add an explicit single-type import to resolve the ambiguity.`]
]
},

primitivepatterns: {
title: "Primitive types in patterns, instanceof and switch (preview 23 → 27)",
en: [
["What it is", `JEP 455 (Java 23), 488 (24), 507 (25), 530 (26) and continued in 27 — still a **preview**: patterns, «instanceof» and «switch» work with **primitive types**:
- «switch» over «long», «float», «double», «boolean» values: «case 0L ->», «case true ->».
- Primitive type patterns: «case int i when i > 100 ->».
- «instanceof» with primitives tests **safe (exact) conversion**: «if (someLong instanceof int i)» is true only if the long value fits in an int without loss.
- Primitive components in record patterns convert consistently.`],
["The problem it solves", `Pattern matching was reference-only: you couldn't switch on «long»/«double»/«boolean», and narrowing conversions («(int) longValue») silently lose information. Checking "does this value fit?" required manual range checks. This makes pattern matching **uniform across all types** and adds safe-cast checks.`],
["How it works internally", `«x instanceof T t» for primitives asks: is the conversion from x's type to T **exact** for this value? E.g. «1000L instanceof byte» is false; «3.0 instanceof int» is true; «3.5 instanceof int» is false; «16_777_217 instanceof float» is false (precision lost). Exhaustiveness rules extend to primitive types (boolean switch with true/false is exhaustive).`],
["Architect's view", `Useful when processing **untyped/loosely typed data** — JSON numbers, configuration, binary protocols, sensor readings — where you must decide representation safely: «if (jsonNumber instanceof int i) ... else if (jsonNumber instanceof long l) ...». Because it's **still preview in Java 27**, don't use it in production code without a preview policy; plan to adopt when finalized.`],
["Pitfalls & best practices", `- Requires «--enable-preview» with the exact JDK version; semantics may still change between previews.
- Floating-point exactness surprises (e.g. -0.0, NaN) — read the JEP for edge cases.`]
],
te: [
["ఇది ఏమిటి?", `Java 23 నుంచి 27 వరకు ఇంకా **preview**: patterns, «instanceof», «switch» ఇప్పుడు **primitive types** తో పనిచేస్తాయి — «long», «double», «boolean» పై switch; «case int i when i > 100»; «if (someLong instanceof int i)» విలువ నష్టం లేకుండా int లో సరిపోతేనే true.`],
["ఏ సమస్యను పరిష్కరిస్తుంది?", `Pattern matching objects కి మాత్రమే ఉండేది. «(int) longValue» cast నిశ్శబ్దంగా data కోల్పోతుంది; "సరిపోతుందా?" అని మనమే range check రాయాలి. ఇప్పుడు అన్ని types కి ఒకే విధంగా, సురక్షిత conversion check తో.`],
["లోపల ఎలా పనిచేస్తుంది?", `Primitive «instanceof» అడిగేది: ఈ విలువను ఆ type కి **ఖచ్చితంగా** (నష్టం లేకుండా) మార్చవచ్చా? «1000L instanceof byte» false; «3.0 instanceof int» true; «3.5 instanceof int» false.`],
["ఆర్కిటెక్ట్ దృష్టిలో", `JSON numbers, configuration, binary protocols లాంటి **loosely typed data** ని సురక్షితంగా process చేయడానికి ఉపయోగం. **Java 27 లో కూడా ఇంకా preview** — preview policy లేకుండా production లో వాడకండి.`],
["జాగ్రత్తలు & బెస్ట్ ప్రాక్టీసులు", `- «--enable-preview» మరియు అదే JDK version అవసరం.
- Floating-point edge cases (NaN, -0.0) జాగ్రత్త.`]
],
ex: [
["Safe narrowing with instanceof (preview)", `// javac --release 27 --enable-preview ...
long fromJson = 42L;
if (fromJson instanceof int i) {
    useAsInt(i);                                  // only when it fits exactly
} else {
    useAsLong(fromJson);
}
System.out.println(300 instanceof byte);          // false (out of range)
System.out.println(3.0 instanceof int);           // true
System.out.println(3.5 instanceof int);           // false`, null],
["switch over primitives with guards (preview)", `String classify(double reading) {
    return switch (reading) {
        case 0.0 -> "zero";
        case double d when d < 0 -> "negative";
        case double d when d > 1000 -> "spike";
        case double d -> "normal";
    };
}

String flag(boolean b) {
    return switch (b) { case true -> "on"; case false -> "off"; };   // exhaustive
}`, null]
],
qa: [
["What do primitive patterns add?", `Pattern matching for primitive types: switch over any primitive, primitive type patterns with guards, and instanceof checks that test whether a primitive conversion is exact (no information loss).`],
["What does «longValue instanceof int i» check?", `Whether the long value can be converted to int without loss (it's within int range). If yes, it binds i; otherwise the test is false — a safe alternative to an unchecked cast.`],
["Is this feature permanent?", `No — it has been in preview from Java 23 through Java 27. It requires --enable-preview and may change before finalization.`]
]
},

compactsource: {
title: "Source-file launch, compact source files and instance main methods (Java 11 → 25)",
en: [
["What it is", `A series of features making Java easier to start with and to script:
- **Java 11 (JEP 330)**: run a single source file directly — «java Hello.java» (compiled in memory). Shebang scripts on Unix.
- **Java 22 (JEP 458)**: launch **multi-file** source programs — referenced classes in other source files are compiled on demand.
- **Java 21–24 previews → Java 25 (JEP 512) final**: **compact source files** — a file can contain top-level methods and fields without an explicit class; and **instance main methods** — «void main()» without «public static» or «String[] args».
- In compact source files, «java.base» is implicitly imported (module import) and a «java.lang.IO» class provides «IO.println», «IO.readln».`],
["The problem it solves", `"Hello World" required understanding classes, «public», «static», arrays and «System.out» before writing any logic — a steep on-ramp compared with Python/JS. Small utilities and scripts required a compile step and build files. These features let you grow a program gradually: start with a method, add classes later, move to a project when needed.`],
["How it works internally", `- Source launch mode compiles into memory and runs; no «.class» files are written.
- A compact source file is compiled as an **implicitly declared final class** (name derived from the file) whose members are the top-level declarations; it can't be referenced by name from other code.
- Launch protocol picks a main method: static «main(String[])» first, then other forms, including instance «main» (the launcher instantiates the class with its no-arg constructor).`],
["Architect's view", `- Excellent for **teaching, scripts, ops tooling, quick prototypes, reproducible bug reports** and replacing bash/Python glue with type-safe Java (now startup is decent, especially with AOT cache).
- A clear growth path: the same code becomes a normal class later — no throwaway rewrites.
- For anything with dependencies, tests and teams, use a regular project (Maven/Gradle); source launch has no dependency management beyond «--class-path».`],
["Pitfalls & best practices", `- Compact source files can't be referenced by other classes and must have a main method.
- Multi-file source launch compiles on demand — fine for small programs, not a build system.`]
],
te: [
["ఇది ఏమిటి?", `Java ని మొదలుపెట్టడం, scripts రాయడం సులభం చేసిన features:
- **Java 11**: «java Hello.java» — compile లేకుండా నేరుగా నడపడం.
- **Java 22**: చాలా source files ఉన్న program ని కూడా నేరుగా నడపడం.
- **Java 25 (final)**: **compact source files** — class లేకుండా top-level methods; **instance main** — «public static», «String[] args» లేకుండా «void main()». «IO.println» అందుబాటులో.`],
["ఏ సమస్యను పరిష్కరిస్తుంది?", `"Hello World" కోసమే class, public, static, arrays అర్థం చేసుకోవాల్సి వచ్చేది — Python తో పోలిస్తే కష్టం. చిన్న scripts కి compile, build files అవసరం. ఇప్పుడు ఒక method తో మొదలుపెట్టి, అవసరమైనప్పుడు classes, project గా పెంచుకోవచ్చు.`],
["లోపల ఎలా పనిచేస్తుంది?", `- Source mode memory లోనే compile చేసి నడుపుతుంది; .class files రావు.
- Compact source file ఒక **implicit final class** గా compile అవుతుంది — ఇతర కోడ్ దాన్ని పేరుతో వాడలేదు.
- Launcher ముందు static main(String[]) వెతుకుతుంది, తర్వాత instance «main()».`],
["ఆర్కిటెక్ట్ దృష్టిలో", `- **Teaching, scripts, ops tools, prototypes, bug reproductions** కి అద్భుతం; bash/Python glue బదులు type-safe Java.
- అదే కోడ్ తర్వాత సాధారణ class అవుతుంది — మళ్ళీ రాయాల్సిన పని లేదు.
- Dependencies, tests, టీమ్ పని ఉంటే Maven/Gradle project వాడండి.`],
["జాగ్రత్తలు & బెస్ట్ ప్రాక్టీసులు", `- Compact source files ని ఇతర classes reference చేయలేవు.
- Source launch build system కాదు.`]
],
ex: [
["Java 25 compact source file", `// File: Greet.java      run: java Greet.java
void main() {
    String name = IO.readln("Your name: ");
    IO.println("Hello, " + name + "! Today is " + LocalDate.now());   // java.base auto-imported
}`, null],
["Growing it: top-level helpers and fields", `// File: Stats.java
final List<Integer> scores = List.of(70, 85, 90, 60);

double average() { return scores.stream().mapToInt(i -> i).average().orElse(0); }

void main() {
    IO.println("Average = " + average());
}`, null],
["Java 11 single-file + shebang script", `#!/usr/bin/env -S java --source 21
// File: cleanup  (chmod +x cleanup ; ./cleanup /tmp/logs)
import java.nio.file.*;
public class Cleanup {
    public static void main(String[] args) throws Exception {
        try (var files = Files.list(Path.of(args[0]))) {
            files.filter(p -> p.toString().endsWith(".tmp")).forEach(p -> p.toFile().delete());
        }
    }
}`, null]
],
qa: [
["What are compact source files and instance main methods?", `Java 25 (JEP 512) lets a source file declare methods and fields without an enclosing class (an implicitly declared class) and allows main to be an instance method without parameters or public/static modifiers. java.base is imported automatically and IO provides simple console I/O.`],
["How does 'java Hello.java' work?", `The launcher compiles the source file(s) in memory with javac and runs the main class, without writing class files (Java 11 single file; Java 22 multi-file).`],
["Does this change how professional Java is written?", `Not for large applications — they still use classes, packages and build tools. It lowers the learning curve and makes Java viable for scripts and prototypes, with a smooth path to grow into normal code.`]
]
},

aot: {
title: "Ahead-of-Time cache: class loading & linking (Java 24), profiles (Java 25)",
en: [
["What it is", `Project **Leyden** features that shift work from startup to a training phase:
- **JEP 483 (Java 24)**: **AOT class loading & linking** — a training run records which classes are loaded and linked; an **AOT cache** stores them in already loaded+linked form so production starts faster.
- **JEP 514 (Java 25)**: simpler command line — «-XX:AOTCacheOutput=app.aot» creates the cache in one step.
- **JEP 515 (Java 25)**: **AOT method profiling** — the cache also stores method execution profiles so the JIT can optimise immediately, reducing **warm-up** time.
Later Leyden work continues to add more (e.g. AOT code compilation, any-GC support).`],
["The problem it solves", `JVM applications pay at every start: loading, verifying, linking thousands of classes, running static initialisers, and interpreting code until the JIT gathers profiles. For autoscaling microservices, serverless and CLIs this means slow startup and slow first requests — the main reason teams considered GraalVM native image with its closed-world restrictions.`],
["How it works internally", `Training run → the JVM observes classes loaded/linked (and profiles in 25) → writes the AOT cache (an extension of CDS). Production run with «-XX:AOTCache=app.aot» maps the cache: classes appear **instantly loaded and linked**, and the JIT starts with recorded profiles. The cache is valid only with the same JDK build, same JVM flags affecting layout, and a compatible class path; otherwise it's ignored safely. Unlike native image, the app keeps full dynamic Java (reflection, class loading) and normal JIT peak performance.`],
["Architect's view", `- Typical gains: startup roughly 40%+ faster (Spring Boot reported large improvements), plus faster warm-up with profiles — with **no code changes**.
- Bake the cache into your container image in CI: run a representative training workload (startup + a few typical requests), then ship the image with the cache.
- Ideal for Kubernetes autoscaling, blue/green deployments and scale-to-zero, where cold start matters.
- Compare with CRaC (checkpoint/restore, not in OpenJDK mainline) and GraalVM native image (fastest start, smallest memory, but closed-world constraints and longer builds).`],
["Pitfalls & best practices", `- Training must reflect production paths; a poor training run gives a weak cache.
- Regenerate the cache whenever the JDK, dependencies or relevant flags change; verify with «-Xlog:aot» / «-Xlog:cds».`]
],
te: [
["ఇది ఏమిటి?", `Project **Leyden** features — startup పనిని ముందే training phase లో చేయడం:
- **Java 24**: **AOT class loading & linking** — training run లో load/link అయిన classes ని **AOT cache** లో దాచి, production లో వేగంగా start.
- **Java 25**: ఒకే command తో cache («-XX:AOTCacheOutput»); **method profiles** కూడా cache లో — JIT వెంటనే optimize చేస్తుంది, warm-up తగ్గుతుంది.`],
["ఏ సమస్యను పరిష్కరిస్తుంది?", `ప్రతి start లో JVM వేల classes ని load, verify, link చేసి, JIT profiles సేకరించే వరకు interpret చేస్తుంది. Autoscaling microservices, serverless, CLIs కి నెమ్మదైన startup, నెమ్మదైన మొదటి requests. అందుకే చాలా మంది GraalVM native image ఆలోచించేవారు.`],
["లోపల ఎలా పనిచేస్తుంది?", `Training run లో JVM గమనించి AOT cache రాస్తుంది. Production లో «-XX:AOTCache=app.aot» తో classes వెంటనే loaded+linked గా కనిపిస్తాయి; JIT recorded profiles తో మొదలవుతుంది. JDK, flags, classpath మారితే cache సురక్షితంగా ignore అవుతుంది. Native image లా కాకుండా reflection, dynamic loading అన్నీ పనిచేస్తాయి.`],
["ఆర్కిటెక్ట్ దృష్టిలో", `- **కోడ్ మార్పు లేకుండా** startup ~40%+ వేగం, warm-up కూడా వేగం.
- CI లో container image build సమయంలో training run చేసి cache ని image లో పెట్టండి.
- Kubernetes autoscaling, scale-to-zero కి అద్భుతం.
- GraalVM native image తో పోల్చండి: అది ఇంకా వేగం కానీ closed-world పరిమితులు.`],
["జాగ్రత్తలు & బెస్ట్ ప్రాక్టీసులు", `- Training run production paths ని ప్రతిబింబించాలి.
- JDK, dependencies మారితే cache మళ్ళీ తయారు చేయండి.`]
],
ex: [
["Java 24: two-step workflow", `# 1. record a training run
java -XX:AOTMode=record -XX:AOTConfiguration=app.aotconf -jar app.jar
# 2. create the cache
java -XX:AOTMode=create -XX:AOTConfiguration=app.aotconf -XX:AOTCache=app.aot -jar app.jar
# 3. production
java -XX:AOTCache=app.aot -jar app.jar`, null],
["Java 25: one-step creation (JEP 514)", `java -XX:AOTCacheOutput=app.aot -jar app.jar     # training run writes the cache on exit
java -XX:AOTCache=app.aot -jar app.jar           # production`, null],
["Dockerfile sketch", `FROM eclipse-temurin:25-jdk AS build
COPY app.jar /app/app.jar
WORKDIR /app
# training: start the app, exercise it, exit (Spring Boot: -Dspring.context.exit=onRefresh)
RUN java -XX:AOTCacheOutput=app.aot -Dspring.context.exit=onRefresh -jar app.jar

FROM eclipse-temurin:25-jre
COPY --from=build /app /app
ENTRYPOINT ["java", "-XX:AOTCache=/app/app.aot", "-jar", "/app/app.jar"]`, null]
],
qa: [
["What is the AOT cache in Java 24/25?", `A Project Leyden feature: a training run records loaded/linked classes (and, in 25, method profiles) into a cache file; later runs map it so classes are immediately available and the JIT starts with profiles — improving startup and warm-up without code changes.`],
["AOT cache vs GraalVM native image?", `AOT cache keeps a normal HotSpot JVM — full dynamic features, JIT peak performance, same app — with a big startup gain. Native image compiles to a standalone binary with the fastest startup and lowest memory, but requires closed-world configuration (reflection, resources), longer builds and has different performance characteristics.`],
["What invalidates an AOT cache?", `A different JDK build, incompatible JVM options, or a changed/incompatible class path. The JVM then ignores the cache (optionally logs) and runs normally.`]
]
},

stablevalues: {
title: "Stable values (preview Java 25) → Lazy constants (preview Java 26)",
en: [
["What it is", `JEP 502 (Java 25 preview) introduced «StableValue<T>»: an object holding a value that can be **set at most once**, lazily, thread-safely — and that the JIT treats as a **true constant** once set (like a «static final» field). Java 26 (JEP 526) reshaped and renamed it to **«LazyConstant»** (second preview), focusing on lazy initialization via a supplier: «LazyConstant.of(() -> createLogger())». Still preview.`],
["The problem it solves", `«final» fields must be initialised eagerly (in constructors or static init), which slows startup when many components initialise everything up front. Lazy alternatives — double-checked locking, holder classes, «AtomicReference», «ConcurrentHashMap.computeIfAbsent» — are verbose or error-prone, and the JIT can't constant-fold them. Stable/lazy values give **lazy init + thread safety + constant-folding performance** in one API.`],
["How it works internally", `Internally relies on the JDK's «@Stable» annotation semantics: once a non-null value is written, the JIT may assume it never changes and inline it. Initialization is guaranteed to run at most once even under contention. Collections variants (lazy lists/maps of values computed on first access per index/key) are part of the API family.`],
["Architect's view", `Targets **startup time and footprint**: defer expensive initialisation (loggers, parsers, connection factories, large lookup tables) until first use, without sacrificing steady-state performance. It complements Leyden's AOT work. Because it's preview and the API was renamed between 25 and 26, wait for finalization for production; meanwhile the holder-class idiom remains the portable choice.`],
["Pitfalls & best practices", `- Preview: requires «--enable-preview» and the API may change again.
- Initializers should be idempotent and side-effect free where possible; failures will be retried on next access.`]
],
te: [
["ఇది ఏమిటి?", `Java 25 preview «StableValue»: ఒకసారి మాత్రమే, lazily, thread-safe గా set అయ్యే విలువ — set అయిన తర్వాత JIT దాన్ని **నిజమైన constant** గా చూస్తుంది (static final లాగ). Java 26 లో **«LazyConstant»** గా పేరు, రూపం మారింది (ఇంకా preview).`],
["ఏ సమస్యను పరిష్కరిస్తుంది?", `«final» fields ని వెంటనే initialize చేయాలి — అన్నీ ముందే తయారైతే startup నెమ్మది. Lazy కోసం double-checked locking, holder classes — పొడవు లేదా తప్పులు సులభం, JIT constant గా optimize చేయలేదు. ఇది lazy + thread-safe + constant వేగం ఒకేసారి ఇస్తుంది.`],
["లోపల ఎలా పనిచేస్తుంది?", `JDK లోని «@Stable» అర్థం: విలువ రాసిన తర్వాత JIT అది మారదని నమ్మి inline చేయవచ్చు. Contention ఉన్నా initialization ఒక్కసారే.`],
["ఆర్కిటెక్ట్ దృష్టిలో", `**Startup time, memory** మెరుగుదల: loggers, parsers, పెద్ద lookup tables ని మొదటి వాడకం వరకు వాయిదా. Preview, API పేరు మారింది — production కి final అయ్యే వరకు ఆగండి; అప్పటి వరకు holder-class idiom.`],
["జాగ్రత్తలు & బెస్ట్ ప్రాక్టీసులు", `- «--enable-preview» అవసరం; API మళ్ళీ మారవచ్చు.`]
],
ex: [
["Java 26 preview: LazyConstant (shape may change)", `// javac/java --release 26 --enable-preview
class OrderController {
    private final LazyConstant<Logger> logger =
            LazyConstant.of(() -> Logger.create(OrderController.class));   // created on first use

    void submit(Order o) {
        logger.get().info("order " + o.id());   // after init, JIT can treat it as constant
    }
}`, `Java 25 used «StableValue.supplier(...)» / «StableValue.of()» for the same idea.`],
["Portable alternative today: holder idiom", `final class Parsers {
    private static final class Holder {
        static final ExpensiveParser PARSER = new ExpensiveParser();   // lazy, thread-safe class init
    }
    static ExpensiveParser parser() { return Holder.PARSER; }
}`, null]
],
qa: [
["What problem do stable values / lazy constants solve?", `Deferred, at-most-once, thread-safe initialization of values that the JIT can then treat as constants — combining the startup benefits of laziness with the performance of final fields.`],
["Why not just use double-checked locking?", `It's verbose and easy to get wrong (needs volatile), and the JIT can't constant-fold a volatile field. Holder classes work only for static fields. Stable/lazy values provide a general, optimisable API.`]
]
},

preview: {
title: "JDK 27 and preview-feature discipline",
en: [
["What it is", `Java ships a feature release **every six months** (March and September); every **two years** one is an **LTS** release (17, 21, 25; next 29). Features mature through stages:
- **Incubator** modules («jdk.incubator.*») — APIs for early feedback; need «--add-modules».
- **Preview** language/VM/API features — fully specified and implemented, but not permanent; need «--enable-preview» at compile **and** run time with the exact release.
- **Final/permanent** — part of Java SE.
- **Experimental** VM features (flags like «-XX:+UnlockExperimentalVMOptions»).
Java 27 (September 2026) continues previews such as primitive types in patterns; always read the JDK 27 release notes for library, security, GC, tooling changes and **removals/deprecations**.`],
["The problem it solves", `The six-month cadence lets features arrive incrementally and get real-world feedback before being locked in forever (Java's compatibility promise means mistakes are permanent). Preview and incubator stages enable this — but only if teams treat them as experiments.`],
["How it works internally", `Class files compiled with preview features are marked with a special minor version and **only run on the exact same JDK release** with «--enable-preview». That's why preview usage forces lockstep upgrades. Features can change between previews (structured concurrency changed shape in Java 25) or be **withdrawn** (string templates in 23).`],
["Architect's view", `A practical upgrade and adoption policy:
- **Production baseline on LTS** (21 or 25 today); evaluate each feature release in CI (build + test on latest JDK) to catch issues early.
- **No preview/incubator features in production or published libraries** unless there's an explicit, owned decision accepting rework every six months. Isolate any usage behind interfaces.
- Track deprecations for removal («jdeprscan»), strong encapsulation changes, and security defaults (disabled algorithms, TLS).
- Keep dependencies current — frameworks gate JDK upgrades.
- Use the upgrade to remove workarounds (--add-opens flags, old GC tuning).`],
["Pitfalls & best practices", `- Forgetting «--enable-preview» at runtime → «UnsupportedClassVersionError» / "preview features not enabled".
- Mixing JDK versions between build and runtime breaks preview class files.
- Don't confuse "newest" with "supported by vendor" — check your vendor's support timeline.`]
],
te: [
["ఇది ఏమిటి?", `Java ప్రతి **6 నెలలకు** ఒక release (March, September); ప్రతి **2 సంవత్సరాలకు** ఒకటి **LTS** (17, 21, 25; తర్వాత 29). Features దశలు:
- **Incubator** — feedback కోసం APIs; «--add-modules» కావాలి.
- **Preview** — పూర్తిగా తయారైనవి కానీ permanent కాదు; «--enable-preview» compile మరియు run రెండింటిలో.
- **Final** — Java SE లో శాశ్వతం.
Java 27 (Sept 2026) primitive patterns లాంటి previews కొనసాగిస్తుంది; release notes తప్పకుండా చదవండి.`],
["ఏ సమస్యను పరిష్కరిస్తుంది?", `6 నెలల cadence వల్ల features క్రమంగా వచ్చి, శాశ్వతం అయ్యే ముందు నిజమైన feedback పొందుతాయి (Java compatibility వల్ల తప్పులు శాశ్వతం). Teams వాటిని ప్రయోగాలుగా చూస్తేనే ఇది పనిచేస్తుంది.`],
["లోపల ఎలా పనిచేస్తుంది?", `Preview features తో compile అయిన class files **అదే JDK release** పై «--enable-preview» తో మాత్రమే నడుస్తాయి. Previews మధ్య మారవచ్చు (structured concurrency Java 25 లో మారింది) లేదా **తొలగించబడవచ్చు** (string templates Java 23 లో).`],
["ఆర్కిటెక్ట్ దృష్టిలో", `ఆచరణాత్మక policy:
- **Production కి LTS** (21 లేదా 25); ప్రతి కొత్త release ని CI లో test చేయండి.
- **Preview/incubator features ని production, libraries లో వాడకండి** — స్పష్టమైన నిర్ణయం లేకపోతే.
- Deprecations («jdeprscan»), encapsulation, security defaults ని track చేయండి.
- Dependencies ని తాజాగా ఉంచండి.
- Upgrade సమయంలో పాత workarounds తీసేయండి.`],
["జాగ్రత్తలు & బెస్ట్ ప్రాక్టీసులు", `- Runtime లో «--enable-preview» మర్చిపోతే error.
- Build, runtime JDK versions వేరైతే preview classes విరుగుతాయి.
- మీ vendor support timeline check చేయండి.`]
],
ex: [
["Compiling and running preview code", `# compile and run with the SAME JDK release
javac --release 27 --enable-preview -Xlint:preview -d out src/Main.java
java --enable-preview -cp out Main

# Source launcher
java --enable-preview --source 27 Main.java

# Maven (maven-compiler-plugin)
# <release>27</release>
# <compilerArgs><arg>--enable-preview</arg></compilerArgs>
# and surefire: <argLine>--enable-preview</argLine>`, null],
["Upgrade checklist commands", `jdeps --jdk-internals -cp 'libs/*' app.jar          # internal API usage
jdeprscan --release 27 app.jar                        # deprecated / for-removal APIs
java -XX:+PrintFlagsFinal -version | grep -i gc       # check flag changes
# + run full test suite on the new JDK in CI, compare performance & GC logs`, null]
],
qa: [
["What is the difference between preview, incubator and experimental features?", `Preview: language/VM/API features fully designed and implemented but not yet permanent; enabled with --enable-preview, tied to the exact JDK release. Incubator: non-final APIs in jdk.incubator modules for feedback, enabled with --add-modules. Experimental: VM features (often GC/JIT) behind -XX:+UnlockExperimentalVMOptions. None should be relied on long-term without a policy.`],
["How do you decide which Java version to run in production?", `Use the latest LTS that your frameworks and vendor support (currently 21 or 25), keep CI builds on the latest feature release to detect breaking changes early, and plan regular upgrades (e.g. adopt each LTS within months). Consider vendor support timelines and security update policies.`],
["Why can't a class compiled with preview features run on a newer JDK?", `Preview class files carry a special minor version tied to the exact release; preview semantics may change, so the JVM refuses to run them on other releases. You must recompile for each new JDK.`],
["Give examples of preview features that changed or were dropped.", `String templates (previewed in 21–22, withdrawn in 23); structured concurrency (API redesigned in 25 with Joiners); stable values renamed to lazy constants in 26; "statements before super()" evolved into flexible constructor bodies; unnamed classes evolved into compact source files.`]
]
}

});
