// Knowledge base: Java 9 – 11 features
window.K = window.K || {};
Object.assign(K, {

streamevo: {
title: "Stream API evolution (Java 9 → 16)",
en: [
["What it is", `Additions after Java 8:
- **Java 9**: «takeWhile(pred)» (take elements while true, then stop), «dropWhile(pred)» (skip while true, emit the rest), «Stream.ofNullable(x)» (0 or 1 element), «Stream.iterate(seed, hasNext, next)» (a for-loop as a stream), «Optional.stream()», «Collectors.filtering/flatMapping».
- **Java 10**: «Collectors.toUnmodifiableList/Set/Map».
- **Java 12**: «Collectors.teeing» — feed one stream into two collectors and merge.
- **Java 16**: «Stream.toList()» and «mapMulti».`],
["The problem it solves", `Java 8 streams lacked ordered short-circuiting by predicate («takeWhile» needed hacks), a bounded iterate, and concise collection to an unmodifiable list. Teeing removes the need to traverse data twice for two aggregates (e.g. min and max together).`],
["How it works internally", `«takeWhile/dropWhile» are stateful on ordered streams — in parallel they must respect encounter order (costly). «iterate» with a predicate is lazily generated and terminates when the predicate fails. «toList()» can allocate an exactly-sized array when the size is known and wraps it in an unmodifiable list (allows nulls, unlike «toUnmodifiableList»). «mapMulti» pushes 0..n elements into a «Consumer» — avoids creating a Stream per element like flatMap.`],
["Architect's view", `These additions make streams practical for **sorted/time-ordered data processing** (e.g. «dropWhile(beforeStart).takeWhile(beforeEnd)» on sorted log entries) and reduce boilerplate. Prefer «toList()» for read-only results. Still keep heavy data processing in the database or a streaming engine.`],
["Pitfalls & best practices", `- «takeWhile» on an **unordered** source (HashSet) gives nondeterministic results.
- «toList()» returns unmodifiable — calling «add» later fails.
- «Collectors.toUnmodifiableList()» rejects nulls; «Stream.toList()» allows them.`]
],
te: [
["ఇది ఏమిటి?", `Java 8 తర్వాత streams కి జోడించినవి:
- **Java 9**: «takeWhile» (నిజమైనంత వరకు తీసుకో, తర్వాత ఆపు), «dropWhile» (నిజమైనంత వరకు వదిలేయ్), «ofNullable», predicate తో «iterate».
- **Java 12**: «Collectors.teeing» — ఒకే stream ని రెండు collectors కి పంపి కలపడం.
- **Java 16**: «toList()», «mapMulti».`],
["ఏ సమస్యను పరిష్కరిస్తుంది?", `Java 8 లో condition తో మధ్యలో ఆపడం కష్టం; for-loop లాంటి iterate లేదు. Teeing వల్ల min, max రెండూ ఒకే pass లో లెక్కించవచ్చు.`],
["లోపల ఎలా పనిచేస్తుంది?", `«takeWhile/dropWhile» ordered streams లో క్రమాన్ని పాటిస్తాయి — parallel లో ఖరీదు. «toList()» size తెలిస్తే సరిగ్గా అంత array తయారుచేసి unmodifiable list ఇస్తుంది. «mapMulti» flatMap లా కాకుండా ప్రతి element కి కొత్త stream తయారు చేయదు.`],
["ఆర్కిటెక్ట్ దృష్టిలో", `Sorted / time-ordered data (logs, events) process చేయడానికి ఇవి చాలా ఉపయోగం: «dropWhile(beforeStart).takeWhile(beforeEnd)». Read-only ఫలితాలకు «toList()» వాడండి.`],
["జాగ్రత్తలు & బెస్ట్ ప్రాక్టీసులు", `- HashSet లాంటి unordered source పై «takeWhile» నమ్మదగిన ఫలితం ఇవ్వదు.
- «toList()» ఫలితం లో add చేయలేం.`]
],
ex: [
["takeWhile / dropWhile on sorted data", `List<Integer> sortedLatencies = List.of(12, 18, 25, 40, 95, 120, 300);
List<Integer> fast = sortedLatencies.stream().takeWhile(ms -> ms < 50).toList(); // [12, 18, 25, 40]
List<Integer> slow = sortedLatencies.stream().dropWhile(ms -> ms < 100).toList(); // [120, 300]`, null],
["iterate with a condition, ofNullable", `Stream.iterate(1, i -> i <= 1000, i -> i * 2).forEach(System.out::println); // 1 2 4 ... 512

String header = request.getHeader("X-Tenant");           // may be null
List<String> tenants = Stream.ofNullable(header).toList(); // [] or [value]`, null],
["teeing — two aggregates in one pass", `record Range(int min, int max) {}
Range r = Stream.of(7, 2, 9, 4).collect(Collectors.teeing(
    Collectors.minBy(Integer::compare),
    Collectors.maxBy(Integer::compare),
    (min, max) -> new Range(min.orElseThrow(), max.orElseThrow())));
System.out.println(r);   // Range[min=2, max=9]`, null],
["mapMulti (Java 16)", `List<Object> mixed = List.of(1, List.of(2, 3), 4);
List<Integer> flat = mixed.stream().<Integer>mapMulti((e, sink) -> {
    if (e instanceof Integer i) sink.accept(i);
    else if (e instanceof List<?> l) l.forEach(x -> sink.accept((Integer) x));
}).toList();                                             // [1, 2, 3, 4]`, null]
],
qa: [
["filter vs takeWhile?", `filter checks every element and keeps all matches. takeWhile stops at the first element that fails the predicate (short-circuit) — useful on sorted/ordered streams and infinite streams.`],
["Stream.toList() vs Collectors.toList() vs Collectors.toUnmodifiableList()?", `toList(): unmodifiable, allows nulls, concise (16+). Collectors.toList(): no guarantees, in practice mutable ArrayList. toUnmodifiableList(): unmodifiable and throws NPE on nulls (10+).`],
["What does Collectors.teeing do?", `Sends each element to two downstream collectors and combines their results with a merger function — computing two aggregates in a single traversal (e.g. count and sum to get an average, or min and max).`],
["When is mapMulti better than flatMap?", `When each element maps to a small number (often 0 or 1) of results, or when producing results imperatively is easier — it avoids creating an intermediate Stream per element.`]
]
},

processapi: {
title: "Process API updates (Java 9)",
en: [
["What it is", `Java 9 added «ProcessHandle» and «ProcessHandle.Info» to inspect and control OS processes: current PID («ProcessHandle.current().pid()»), parent/children/descendants, command line, start time, CPU time, user, «destroy()», and «onExit()» returning a «CompletableFuture<ProcessHandle>». «ProcessBuilder.startPipeline» (9) chains processes like shell pipes.`],
["The problem it solves", `Before Java 9 getting your own PID needed hacks (parsing «ManagementFactory.getRuntimeMXBean().getName()»), and managing child process trees or reacting to termination required platform-specific code.`],
["How it works internally", `ProcessHandle wraps native OS process APIs (procfs on Linux, Win32 APIs on Windows). Info fields are Optional because the OS may not expose them (permissions). «onExit» uses an internal reaper thread to complete the future when the process terminates.`],
["Architect's view", `Useful for tooling, build systems, launchers, supervisors and ops utilities (writing PID files, graceful shutdown of child processes, monitoring spawned workers). In cloud-native systems, process supervision is usually delegated to the container runtime/Kubernetes, so keep in-JVM process management minimal and always consume child stdout/stderr to avoid blocking.`],
["Pitfalls & best practices", `- Not reading a child's output streams can fill the OS pipe buffer and deadlock the child — use «redirectOutput», «inheritIO» or read asynchronously.
- Never build commands from untrusted input via a shell (command injection); pass arguments as a list.
- «destroy()» may be ignored; use «destroyForcibly()» after a timeout.`]
],
te: [
["ఇది ఏమిటి?", `Java 9 లో «ProcessHandle» వచ్చింది — OS processes ని చూడటానికి, నియంత్రించడానికి: ప్రస్తుత PID, parent/children, command, start time, CPU time, «destroy()», మరియు process ముగిసినప్పుడు పూర్తయ్యే «onExit()» CompletableFuture.`],
["ఏ సమస్యను పరిష్కరిస్తుంది?", `Java 9 ముందు సొంత PID తెలుసుకోవడానికే hacks అవసరం. Child processes ని నిర్వహించడానికి platform-specific కోడ్ రాయాల్సి వచ్చేది.`],
["లోపల ఎలా పనిచేస్తుంది?", `OS యొక్క native APIs ని wrap చేస్తుంది. Permissions లేకపోతే కొన్ని వివరాలు దొరకవు — అందుకే Optional గా వస్తాయి.`],
["ఆర్కిటెక్ట్ దృష్టిలో", `Build tools, launchers, ops utilities కి ఉపయోగం. Cloud-native systems లో process supervision Kubernetes చూసుకుంటుంది — JVM లో తక్కువగా ఉంచండి.`],
["జాగ్రత్తలు & బెస్ట్ ప్రాక్టీసులు", `- Child process output చదవకపోతే pipe నిండి ఆగిపోతుంది.
- Untrusted input తో shell commands తయారు చేయకండి (command injection).
- «destroy()» పనిచేయకపోతే timeout తర్వాత «destroyForcibly()».`]
],
ex: [
["Inspect the current process", `ProcessHandle self = ProcessHandle.current();
System.out.println("PID: " + self.pid());
self.info().command().ifPresent(c -> System.out.println("cmd: " + c));
self.info().startInstant().ifPresent(t -> System.out.println("started: " + t));`, null],
["Run a child safely and react to exit", `Process p = new ProcessBuilder("git", "rev-parse", "HEAD")   // args as list: no shell injection
        .redirectErrorStream(true)
        .start();
String out = new String(p.getInputStream().readAllBytes()).strip();
p.onExit().thenAccept(ph -> System.out.println("exit, pid " + ph.pid()));
if (!p.waitFor(5, TimeUnit.SECONDS)) p.destroyForcibly();
System.out.println("commit = " + out);`, null]
],
qa: [
["How do you get the current process ID in Java 9+?", `«ProcessHandle.current().pid()».`],
["Why can a child process hang when started from Java?", `Its stdout/stderr pipes have limited OS buffers; if the Java side never reads them, the child blocks writing. Redirect to files/inheritIO, merge streams and read them, or consume asynchronously.`],
["What does ProcessHandle.onExit() return?", `A CompletableFuture<ProcessHandle> completed when the process terminates — enabling non-blocking reaction to process exit.`]
]
},

var: {
title: "Local variable type inference — var (Java 10)",
en: [
["What it is", `«var» lets the compiler infer the static type of a **local variable** from its initializer: «var orders = new ArrayList<Order>();». It's a reserved type name, not a keyword — still statically typed; the type is fixed at compile time. Allowed for locals with initializers, for-loop variables, try-with-resources, and (Java 11) lambda parameters («(var x, var y) -> ...», useful for annotations).`],
["The problem it solves", `Redundant type declarations in long generic types: «Map<String, List<CustomerOrder>> ordersByCustomer = new HashMap<String, List<CustomerOrder>>();». var reduces noise so variable names carry the meaning.`],
["How it works internally", `Pure compile-time feature — bytecode is identical to writing the explicit type. The inferred type is the initializer's static type (which may be a non-denotable type such as an anonymous class or intersection type). Not allowed for fields, method parameters, return types, without initializer, with «null» initializer, or for array initializers without «new».`],
["Architect's view", `var is a readability tool; the team guideline matters:
- Use when the type is obvious from the right side («new», factory methods with clear names) or when the variable name explains it.
- Avoid when the type is not obvious («var result = service.process(x);») — readers then need an IDE to understand the code (code reviews in a browser suffer).
- Good names become more important: «var customers» not «var list».
- It doesn't make Java dynamically typed and doesn't affect performance.`],
["Pitfalls & best practices", `- «var list = new ArrayList<>();» infers «ArrayList<Object>» — specify the type argument.
- «var x = 1;» is «int»; «var big = 10_000_000_000L;» needs the L.
- Programming to interfaces: «var list = new ArrayList<String>()» types it as ArrayList, not List — fine for locals, but be aware.`]
],
te: [
["ఇది ఏమిటి?", `«var» తో local variable type ని compiler initializer నుంచి ఊహిస్తుంది: «var orders = new ArrayList<Order>();». Java ఇప్పటికీ statically typed — compile సమయంలోనే type స్థిరం. Local variables, for loops, try-with-resources, (Java 11) lambda parameters లో మాత్రమే.`],
["ఏ సమస్యను పరిష్కరిస్తుంది?", `పొడవైన generic types ని రెండుసార్లు రాయాల్సిన శబ్దం తగ్గుతుంది; variable పేరే అర్థాన్ని చెబుతుంది.`],
["లోపల ఎలా పనిచేస్తుంది?", `కేవలం compile-time feature — bytecode స్పష్టమైన type రాసినట్టే ఉంటుంది. Fields, parameters, return types లో వాడలేం; initializer లేకుండా లేదా null తో వాడలేం.`],
["ఆర్కిటెక్ట్ దృష్టిలో", `- Type కుడివైపు స్పష్టంగా కనిపిస్తే వాడండి («new ...»).
- «var result = service.process(x);» లాంటి చోట type తెలియదు — వాడకండి; browser లో code review కష్టం.
- మంచి పేర్లు మరింత ముఖ్యం.
- Performance పై ప్రభావం లేదు.`],
["జాగ్రత్తలు & బెస్ట్ ప్రాక్టీసులు", `- «var list = new ArrayList<>();» → «ArrayList<Object>» అవుతుంది.
- «var» తో type interface కాదు, concrete class (ArrayList) అవుతుంది.`]
],
ex: [
["Good and bad uses", `// Good: type is obvious
var ordersByCustomer = new HashMap<String, List<Order>>();
for (var entry : ordersByCustomer.entrySet()) { ... }
try (var in = Files.newBufferedReader(path)) { ... }

// Bad: reader can't tell the type
var x = repository.load(id);      // Order? Optional<Order>? OrderDto?

// Trap: diamond with var
var list = new ArrayList<>();     // ArrayList<Object>`, null],
["var in lambdas for annotations (Java 11)", `BiFunction<String, String, String> join = (@NonNull var a, @NonNull var b) -> a + b;`, null]
],
qa: [
["Does var make Java dynamically typed?", `No. The type is inferred once at compile time and can't change; the bytecode is the same as with an explicit type.`],
["Where can't you use var?", `Fields, method parameters, return types, catch parameters, variables without initializer, null initializers, array initializers without «new» («var a = {1,2}»), and lambdas without a target type («var f = () -> 1»).`],
["What are your team guidelines for var?", `Use it when the type is evident from the initializer or the name, to reduce noise with long generic types; avoid it when it hides important type information, with literals that could be ambiguous, or in public examples/docs. Keep variable names descriptive.`]
]
},

cds: {
title: "Class-Data Sharing (AppCDS, Java 10/13)",
en: [
["What it is", `**CDS** stores pre-parsed class metadata in an archive file that the JVM memory-maps at startup instead of loading, parsing and verifying those classes again. JDK classes have had a default CDS archive since JDK 12. **AppCDS** (Java 10, open-sourced) extends it to application classes; **Dynamic CDS** (Java 13) creates the archive automatically at app exit with «-XX:ArchiveClassesAtExit». Java 19 added «-XX:+AutoCreateSharedArchive». It evolved into the **AOT cache** (Java 24+, Project Leyden).`],
["The problem it solves", `JVM startup spends significant time loading and verifying thousands of classes (Spring Boot apps load 10–20k). Serverless functions, autoscaling microservices and CLI tools suffer. Sharing the archive across multiple JVMs on the same host also reduces total memory footprint (read-only pages are shared).`],
["How it works internally", `Training run → JVM records loaded classes → dumps their parsed metadata into a «.jsa» archive → production runs map it with «-XX:SharedArchiveFile». Archived classes skip parsing and much verification. The archive is valid only for the same JDK build and a compatible classpath (must be a prefix match).`],
["Architect's view", `A cheap, low-risk startup optimisation (typically 20–40% faster startup). Bake the archive into your container image at build time (Spring Boot 3.3+ supports CDS training runs: «-Dspring.context.exit=onRefresh»). For bigger gains move to the Java 24/25 AOT cache; for the extreme, GraalVM native image (with its closed-world trade-offs).`],
["Pitfalls & best practices", `- Archive mismatch (different JDK or classpath) silently disables it — verify with «-Xlog:cds» / «-Xshare:on» to fail fast.
- Rebuild the archive whenever dependencies or the JDK change (do it in CI).`]
],
te: [
["ఇది ఏమిటి?", `**CDS** అంటే classes యొక్క parse చేసిన వివరాలను ఒక archive file లో దాచి, startup లో మళ్ళీ load/parse చేయకుండా నేరుగా memory లోకి map చేయడం. Java 10 లో AppCDS (application classes కి), Java 13 లో Dynamic CDS (exit సమయంలో archive ఆటోమేటిక్). Java 24 నుంచి ఇది **AOT cache** గా ఎదిగింది.`],
["ఏ సమస్యను పరిష్కరిస్తుంది?", `Spring Boot apps వేల classes load చేస్తాయి — startup నెమ్మది. Serverless, autoscaling services కి ఇది సమస్య. Archive ని ఒకే host లోని JVMs పంచుకుంటే memory కూడా తగ్గుతుంది.`],
["లోపల ఎలా పనిచేస్తుంది?", `ఒక training run లో load అయిన classes ని «.jsa» archive లో dump చేస్తారు; production లో «-XX:SharedArchiveFile» తో map చేస్తారు. JDK build, classpath మారితే archive పనికిరాదు.`],
["ఆర్కిటెక్ట్ దృష్టిలో", `తక్కువ risk తో 20–40% వేగమైన startup. Container image build సమయంలోనే archive తయారుచేయండి. ఇంకా ఎక్కువ కావాలంటే Java 24/25 AOT cache లేదా GraalVM native image.`],
["జాగ్రత్తలు & బెస్ట్ ప్రాక్టీసులు", `- JDK/classpath మారితే archive నిశ్శబ్దంగా disable అవుతుంది — «-Xlog:cds» తో check చేయండి.
- Dependencies మారిన ప్రతిసారీ CI లో archive మళ్ళీ తయారు చేయండి.`]
],
ex: [
["Dynamic AppCDS in two steps", `# 1) training run: archive classes loaded during a representative run
java -XX:ArchiveClassesAtExit=app.jsa -jar app.jar   # exercise startup, then stop

# 2) production runs
java -XX:SharedArchiveFile=app.jsa -Xlog:cds=info -jar app.jar

# Java 19+: create automatically if missing/stale
java -XX:+AutoCreateSharedArchive -XX:SharedArchiveFile=app.jsa -jar app.jar`, null],
["Spring Boot 3.3+ in a Dockerfile", `RUN java -XX:ArchiveClassesAtExit=app.jsa -Dspring.context.exit=onRefresh -jar app.jar
ENTRYPOINT ["java", "-XX:SharedArchiveFile=app.jsa", "-jar", "app.jar"]`, null]
],
qa: [
["What is Class-Data Sharing?", `A JVM feature that archives parsed class metadata to a file and memory-maps it at startup, skipping class loading/parsing/verification work and allowing read-only sharing among JVMs on the same host — faster startup, lower footprint.`],
["CDS vs AOT cache vs GraalVM native image?", `CDS archives class metadata only. The AOT cache (Java 24+) also stores loaded+linked state and (Java 25+) method profiles, giving bigger startup/warm-up gains while remaining a normal JVM. Native image compiles the whole app ahead of time into a standalone binary — fastest startup and smallest memory, but closed-world assumptions (reflection config), longer builds and usually lower peak throughput without PGO.`]
]
},

gc: {
title: "Garbage collector evolution (G1 parallel full GC → Generational ZGC)",
en: [
["What it is", `Key milestones:
- **Java 9**: G1 becomes the default collector.
- **Java 10 (JEP 307)**: G1's fallback **full GC is parallel** instead of single-threaded.
- **Java 11**: ZGC (experimental) and Epsilon (no-op GC for testing); **Java 12**: Shenandoah; G1 returns unused memory to the OS promptly.
- **Java 15**: ZGC and Shenandoah production-ready.
- **Java 21 (JEP 439)**: **Generational ZGC**; **Java 23**: generational mode is ZGC's default; **Java 24**: non-generational ZGC removed.
- Java 22+: G1 region pinning for JNI critical regions (no more GC lock stalls).`],
["The problem it solves", `Applications want both high throughput and low, predictable pause times on ever larger heaps. Single-threaded full GCs in G1 caused multi-second pauses in worst cases. Non-generational ZGC had low pauses but had to scan the whole heap each cycle, needing more CPU and headroom; adding generations exploits the weak generational hypothesis (most objects die young).`],
["How it works internally", `- **G1** divides the heap into equal regions (1–32 MB), tracks liveness per region and collects the regions with most garbage first, aiming for «MaxGCPauseMillis». Young evacuation is stop-the-world; marking is concurrent. A full GC happens only when evacuation fails — since Java 10 it uses all parallel GC threads.
- **ZGC** does marking, relocation and reference updating **concurrently** with application threads using **coloured pointers** and **load barriers**; pauses are < 1 ms regardless of heap size (up to 16 TB). Generational ZGC keeps separate young/old generations, collecting the young one more often → lower CPU, less memory headroom, fewer allocation stalls.`],
["Architect's view", `Choose by SLO and measure:
- **G1** (default): balanced, fine for most services with heaps up to tens of GB and p99 targets around 100–200 ms.
- **Generational ZGC**: latency-sensitive APIs, trading, large heaps, tight p99.9 — enable with «-XX:+UseZGC».
- **Parallel GC**: batch/ETL where throughput matters and pauses don't.
- **Serial**: tiny containers (< 2 CPUs / small heaps) — the JVM auto-selects it.
Give the JVM enough CPU — concurrent collectors need spare cores; a 1-vCPU container with ZGC is a poor fit. Always enable GC logging and watch allocation rate, pause percentiles and GC CPU share.`],
["Pitfalls & best practices", `- Tuning flags without measuring often makes things worse; start with defaults + heap size + pause goal.
- Frequent full GCs usually mean heap too small, a leak, or humongous allocations — fix the cause.
- Compare collectors under production-like load with realistic allocation patterns.`]
],
te: [
["ఇది ఏమిటి?", `ముఖ్య మైలురాళ్లు:
- **Java 9**: G1 default collector అయింది.
- **Java 10**: G1 యొక్క full GC **parallel** అయింది (ముందు ఒకే thread).
- **Java 11–15**: ZGC, Shenandoah వచ్చాయి, production-ready అయ్యాయి.
- **Java 21**: **Generational ZGC**; Java 23 లో అదే default; Java 24 లో పాత non-generational ZGC తొలగించారు.`],
["ఏ సమస్యను పరిష్కరిస్తుంది?", `పెద్ద heaps పై ఎక్కువ throughput మరియు తక్కువ pauses రెండూ కావాలి. G1 single-threaded full GC కొన్ని సెకన్ల pause ఇచ్చేది. పాత ZGC ప్రతిసారి మొత్తం heap ని scan చేసేది; generations జోడించడంతో CPU, memory తక్కువ అవసరం.`],
["లోపల ఎలా పనిచేస్తుంది?", `- **G1** heap ని regions గా విభజించి, ఎక్కువ garbage ఉన్న regions ని ముందు collect చేస్తుంది; «MaxGCPauseMillis» లక్ష్యం.
- **ZGC** marking, relocation అన్నీ application threads తో పాటు ఒకేసారి (concurrent) చేస్తుంది — **coloured pointers**, **load barriers** వాడుతుంది. Pauses 1 ms కంటే తక్కువ, heap ఎంత పెద్దదైనా.`],
["ఆర్కిటెక్ట్ దృష్టిలో", `SLO ఆధారంగా ఎంచుకుని కొలవండి:
- **G1** — చాలా services కి సరిపోతుంది.
- **Generational ZGC** — తక్కువ latency కావాల్సిన APIs, పెద్ద heaps.
- **Parallel** — batch jobs.
Concurrent collectors కి అదనపు CPU కావాలి — 1 vCPU container లో ZGC సరికాదు. GC logs ఎప్పుడూ on లో ఉంచండి.`],
["జాగ్రత్తలు & బెస్ట్ ప్రాక్టీసులు", `- కొలవకుండా flags మార్చకండి.
- తరచుగా full GC అంటే heap చిన్నది, leak, లేదా humongous objects — కారణాన్ని సరిచేయండి.`]
],
ex: [
["Selecting and observing collectors", `# Default (G1) with a pause goal
java -XX:MaxGCPauseMillis=150 -Xlog:gc:file=gc.log -jar app.jar

# Generational ZGC (generational is the only mode from JDK 24)
java -XX:+UseZGC -Xmx16g -Xlog:gc*:file=gc.log -jar app.jar

# Throughput batch job
java -XX:+UseParallelGC -jar etl.jar

# Check which GC is active
java -XX:+PrintCommandLineFlags -version`, null],
["Reading a G1 log line", `[12.345s][info][gc] GC(42) Pause Young (Normal) (G1 Evacuation Pause) 512M->128M(1024M) 18.532ms
#               young pause #42   heap before -> after (committed)   pause time`, `Track pause time percentiles and how much the heap drops: if "after" keeps rising across GCs, suspect a leak.`]
],
qa: [
["What changed in G1 in Java 10?", `JEP 307 made G1's full GC parallel (mark-sweep-compact using multiple threads), dramatically reducing worst-case pause times when concurrent collection can't keep up. The goal is still to avoid full GCs entirely.`],
["How does ZGC achieve sub-millisecond pauses?", `It does almost all work concurrently — marking, relocating objects and fixing references — using coloured pointers (metadata bits in references) and load barriers that heal stale references when the application loads them. Stop-the-world phases only handle roots and are independent of heap size.`],
["What does generational ZGC improve?", `It separates young and old objects and collects the young generation frequently. Since most objects die young, it reclaims memory with less work: lower CPU overhead, less heap headroom required, fewer allocation stalls, while keeping sub-ms pauses.`],
["How do you choose a garbage collector for a service?", `Start from SLOs: throughput-only batch → Parallel; general services → G1 with an appropriate pause goal; strict tail-latency or very large heaps → Generational ZGC. Ensure enough CPU, enable GC logs/JFR, load-test with realistic traffic, compare p99 latency, throughput and memory, then tune minimal flags.`]
]
},

httpclient: {
title: "Standard HTTP Client (Java 11) and HTTP/3 (Java 26)",
en: [
["What it is", `«java.net.http.HttpClient» (incubated in 9, standard in 11) is a modern HTTP client supporting **HTTP/1.1 and HTTP/2**, synchronous («send») and asynchronous («sendAsync» → CompletableFuture) requests, WebSocket, redirects, proxies, authentication, and reactive-streams-based body handlers/publishers. **Java 26 (JEP 517)** adds **HTTP/3** (over QUIC/UDP) as an opt-in version.`],
["The problem it solves", `The old «HttpURLConnection» was blocking, awkward, HTTP/1.1-only and hard to use correctly; teams pulled in Apache HttpClient or OkHttp. A standard, immutable, thread-safe client with HTTP/2 multiplexing removes a dependency and fits async/reactive designs.`],
["How it works internally", `- A client owns a connection pool and a selector thread; HTTP/2 multiplexes many concurrent requests over one TCP connection (streams, header compression via HPACK).
- «HttpRequest» is immutable (built with a builder); «BodyHandlers» decide how to consume the response (String, bytes, file, lines stream, discarding) and «BodyPublishers» how to send.
- Async calls complete on the client's executor (configurable).
- HTTP/3 uses QUIC (UDP-based, TLS 1.3 built-in, no head-of-line blocking at transport level); the client can discover HTTP/3 via Alt-Svc or be told to try it directly.`],
["Architect's view", `- **Create one HttpClient per target/config and reuse it** — it's thread-safe and pooling is the point; creating one per request wastes connections and threads.
- Always set **connect timeout** (client) and **request timeout** (per request).
- Pair with virtual threads (Java 21): simple blocking «send» scales to thousands of concurrent calls.
- Resilience (retries with backoff, circuit breakers, bulkheads) still comes from a library like Resilience4j or a service mesh.
- In Spring apps you'd typically use «RestClient»/«WebClient», which can run on top of the JDK client.
- HTTP/3 helps on lossy/mobile networks and high-latency links; inside a datacenter the benefit is smaller, and UDP may be blocked by firewalls — keep fallback to HTTP/2.`],
["Pitfalls & best practices", `- No default request timeout → threads can hang forever.
- «BodyHandlers.ofString()» for huge responses loads everything into memory — stream to a file or use «ofInputStream/ofLines».
- Check status codes yourself — the client doesn't throw on 4xx/5xx.`]
],
te: [
["ఇది ఏమిటి?", `Java 11 లో standard అయిన «java.net.http.HttpClient» — HTTP/1.1, **HTTP/2**, sync («send») మరియు async («sendAsync») requests, WebSocket సపోర్ట్ చేస్తుంది. **Java 26** లో **HTTP/3** (QUIC/UDP పై) కూడా జోడించారు.`],
["ఏ సమస్యను పరిష్కరిస్తుంది?", `పాత «HttpURLConnection» కష్టంగా, blocking గా, HTTP/1.1 మాత్రమే. అందుకే Apache HttpClient, OkHttp వాడేవారు. ఇప్పుడు JDK లోనే modern client ఉంది.`],
["లోపల ఎలా పనిచేస్తుంది?", `- Client ఒక connection pool ఉంచుతుంది; HTTP/2 లో ఒకే TCP connection పై చాలా requests ఒకేసారి (multiplexing).
- «HttpRequest» immutable; «BodyHandlers» response ని ఎలా చదవాలో నిర్ణయిస్తాయి.
- HTTP/3 QUIC (UDP) వాడుతుంది — packet loss ఉన్నప్పుడు మెరుగ్గా పనిచేస్తుంది.`],
["ఆర్కిటెక్ట్ దృష్టిలో", `- **ఒక HttpClient ని తయారుచేసి reuse చేయండి** — ప్రతి request కి కొత్తది వద్దు.
- Connect timeout, request timeout తప్పనిసరి.
- Virtual threads తో సాధారణ blocking «send» కూడా వేల calls కి scale అవుతుంది.
- Retries, circuit breakers కోసం Resilience4j లాంటి library వాడండి.
- HTTP/3 mobile/నెమ్మది networks లో లాభం; firewalls UDP ని block చేయవచ్చు — HTTP/2 fallback ఉంచండి.`],
["జాగ్రత్తలు & బెస్ట్ ప్రాక్టీసులు", `- Timeout లేకపోతే threads శాశ్వతంగా ఆగిపోవచ్చు.
- పెద్ద responses ని «ofString()» తో చదవకండి — file కి stream చేయండి.
- 4xx/5xx కి exception రాదు — status code మీరే check చేయాలి.`]
],
ex: [
["Reusable client, sync call with timeouts", `private static final HttpClient CLIENT = HttpClient.newBuilder()
        .version(HttpClient.Version.HTTP_2)
        .connectTimeout(Duration.ofSeconds(2))
        .followRedirects(HttpClient.Redirect.NORMAL)
        .build();

HttpRequest req = HttpRequest.newBuilder(URI.create("https://api.example.com/orders/42"))
        .timeout(Duration.ofSeconds(3))
        .header("Accept", "application/json")
        .GET().build();

HttpResponse<String> res = CLIENT.send(req, HttpResponse.BodyHandlers.ofString());
if (res.statusCode() >= 400) throw new RemoteCallFailed(res.statusCode(), res.body());`, null],
["Async fan-out", `List<URI> uris = List.of(URI.create("https://a.example/x"), URI.create("https://b.example/y"));
List<CompletableFuture<String>> calls = uris.stream()
    .map(u -> CLIENT.sendAsync(HttpRequest.newBuilder(u).timeout(Duration.ofSeconds(2)).build(),
                               HttpResponse.BodyHandlers.ofString())
                    .thenApply(HttpResponse::body))
    .toList();
CompletableFuture.allOf(calls.toArray(CompletableFuture[]::new)).join();`, null],
["POST JSON and stream a download", `HttpRequest post = HttpRequest.newBuilder(URI.create("https://api.example.com/orders"))
    .header("Content-Type", "application/json")
    .POST(HttpRequest.BodyPublishers.ofString("""
        {"sku": "A-1", "qty": 2}
        """))
    .build();
CLIENT.send(post, HttpResponse.BodyHandlers.discarding());

CLIENT.send(HttpRequest.newBuilder(URI.create("https://cdn.example.com/big.zip")).build(),
            HttpResponse.BodyHandlers.ofFile(Path.of("big.zip")));   // constant memory`, null],
["Opting into HTTP/3 (Java 26)", `HttpClient h3 = HttpClient.newBuilder()
        .version(HttpClient.Version.HTTP_3)     // prefer HTTP/3, falls back if unavailable
        .build();`, `Check the JDK 26 docs for discovery options; servers must support QUIC.`]
],
qa: [
["What are the advantages of java.net.http.HttpClient over HttpURLConnection?", `Fluent immutable builders, HTTP/2 (and HTTP/3 in 26), async API with CompletableFuture, WebSocket support, reactive-stream body handling, connection pooling, thread safety, cleaner timeout and redirect configuration.`],
["Should you create a new HttpClient per request?", `No. HttpClient is thread-safe and holds connection pools and executor/selector threads. Create one per configuration (or per downstream service) and reuse it; per-request clients waste resources and lose HTTP/2 multiplexing.`],
["How does HTTP/2 improve performance?", `Multiplexing many concurrent streams over one connection (no head-of-line blocking at HTTP level), header compression (HPACK), binary framing, and fewer TCP/TLS handshakes.`],
["What does HTTP/3 change compared with HTTP/2?", `It runs over QUIC on UDP instead of TCP: streams are independent at transport level (a lost packet doesn't stall others), faster connection setup (TLS 1.3 integrated, 0-RTT possible), and connection migration across networks. Benefits are largest on lossy/mobile networks.`],
["How do you make outbound HTTP calls resilient?", `Timeouts on connect and request, bounded concurrency (bulkhead), retries with exponential backoff and jitter only for idempotent requests, circuit breakers, fallbacks, idempotency keys for POSTs, and observability (metrics, traces).`]
]
},

stringevo: {
title: "String API additions (Java 11 & 12)",
en: [
["What it is", `- **Java 11**: «isBlank()», «lines()» (Stream of lines), «strip()», «stripLeading()», «stripTrailing()» (Unicode-aware whitespace), «repeat(n)».
- **Java 12**: «indent(n)» (add/remove leading spaces per line, normalise line endings), «transform(Function)» (apply a function to the string, fluent).
- **Java 15**: «formatted(args)», «stripIndent()», «translateEscapes()» (companions to text blocks).`],
["The problem it solves", `Common text tasks previously required Apache Commons Lang or hand-written loops: checking blank input, splitting lines across OS line endings, repeating separators, Unicode-correct trimming.`],
["How it works internally", `«strip()» uses «Character.isWhitespace» (Unicode), while «trim()» removes only chars ≤ U+0020 — so «trim» misses non-breaking/ideographic spaces from copy-pasted text. «lines()» is lazy and splits on \\n, \\r and \\r\\n, more efficient than «split("\\\\R")». «repeat» pre-computes the exact array size.`],
["Architect's view", `Small but valuable: fewer utility dependencies, more correct input validation. Use «isBlank()» in validators, «lines()» for parsing text payloads without creating arrays, «transform» to build readable fluent pipelines with your own functions.`],
["Pitfalls & best practices", `- «isEmpty()» ≠ «isBlank()» — "   " is not empty but is blank.
- «indent» also normalises line terminators to \\n and adds a trailing newline.`]
],
te: [
["ఇది ఏమిటి?", `- **Java 11**: «isBlank()», «lines()», «strip()», «stripLeading/Trailing()», «repeat(n)».
- **Java 12**: «indent(n)», «transform(Function)».
- **Java 15**: «formatted()», «stripIndent()».`],
["ఏ సమస్యను పరిష్కరిస్తుంది?", `ఖాళీ input check, lines గా విడగొట్టడం, Unicode spaces తీసేయడం — ఇవన్నీ ముందు Apache Commons లేదా loops తో చేసేవాళ్ళం.`],
["లోపల ఎలా పనిచేస్తుంది?", `«strip()» Unicode whitespace అన్నీ తీసేస్తుంది; «trim()» సాధారణ spaces మాత్రమే — copy-paste చేసిన non-breaking spaces మిగిలిపోతాయి. «lines()» lazy stream.`],
["ఆర్కిటెక్ట్ దృష్టిలో", `చిన్నవే కానీ ఉపయోగకరం: తక్కువ dependencies, సరైన validation. Validators లో «isBlank()», text parsing కి «lines()» వాడండి.`],
["జాగ్రత్తలు & బెస్ట్ ప్రాక్టీసులు", `- "   " ఖాళీ (empty) కాదు కానీ blank.
- «indent» line endings ని \\n కి మారుస్తుంది.`]
],
ex: [
["Java 11 helpers", `String input = "\\u2003 Asha \\u2003";              // em-spaces from a copy-paste
System.out.println("[" + input.trim() + "]");    // [ Asha ]  em-space kept
System.out.println("[" + input.strip() + "]");   // [Asha]
System.out.println("   ".isBlank());             // true
System.out.println("-".repeat(20));
long nonEmpty = "a\\n\\nb\\r\\nc".lines().filter(l -> !l.isBlank()).count(); // 3`, null],
["Java 12 indent / transform, Java 15 formatted", `String sql = "SELECT *\\nFROM orders".indent(4);   // each line indented by 4
String slug = "  Core Java Hub  "
        .transform(String::strip)
        .transform(s -> s.toLowerCase().replace(' ', '-'));   // core-java-hub
String msg = "Order %s total %.2f".formatted("A-1", 99.5);`, null]
],
qa: [
["strip() vs trim()?", `trim removes characters with code point ≤ U+0020 (ASCII control + space). strip removes all Unicode whitespace per Character.isWhitespace, so it handles non-ASCII spaces (e.g. U+2003). Prefer strip for user input.`],
["isEmpty vs isBlank?", `isEmpty: length == 0. isBlank (Java 11): empty or only whitespace.`],
["What does String.lines() return and why use it?", `A lazy Stream<String> split on any line terminator (\\n, \\r, \\r\\n). It avoids building an array like split and handles mixed line endings correctly.`]
]
},

nestmates: {
title: "Nest-based access control (Java 11)",
en: [
["What it is", `JEP 181 introduced **nests**: a top-level class and its nested classes form a nest, and the JVM now natively allows nest members to access each other's **private** members. Class files carry «NestHost»/«NestMembers» attributes; reflection exposes «getNestHost()», «getNestMembers()», «isNestmateOf()».`],
["The problem it solves", `The Java language always let inner and outer classes access each other's privates, but the JVM didn't — so javac generated hidden **synthetic bridge accessor methods** («access$000»). These widened access at the bytecode level, bloated classes, confused reflection («getDeclaredMethod» on a private member from an inner class failed) and created a mismatch between language and VM rules.`],
["How it works internally", `The compiler records the nest in class-file attributes. When a private member is accessed, the JVM's access check accepts it if both classes have the same nest host. No synthetic accessors are generated anymore, and private methods can be invoked with «invokevirtual»/«invokeinterface».`],
["Architect's view", `Mostly invisible for application developers, but it matters for frameworks, bytecode tools and security: smaller classes, consistent reflection behaviour, and a foundation for later features (hidden classes, sealed classes, records with nested types). It's a good example of the JDK aligning VM semantics with language semantics.`],
["Pitfalls & best practices", `Bytecode manipulation libraries must preserve NestHost/NestMembers attributes when transforming classes, or private access between nestmates will fail with IllegalAccessError.`]
],
te: [
["ఇది ఏమిటి?", `Java 11 లో **nests** వచ్చాయి: ఒక top-level class మరియు దానిలోని nested classes ఒక nest. JVM ఇప్పుడు వాళ్లు ఒకరి **private** members ని మరొకరు నేరుగా వాడుకోవడానికి అనుమతిస్తుంది.`],
["ఏ సమస్యను పరిష్కరిస్తుంది?", `Java భాష inner/outer classes కి private access ఇచ్చింది, కానీ JVM ఇవ్వలేదు — అందుకే compiler దాగిన «access$000» bridge methods తయారు చేసేది. అవి bytecode ని పెంచాయి, reflection ని గందరగోళం చేశాయి.`],
["లోపల ఎలా పనిచేస్తుంది?", `Class file లో «NestHost/NestMembers» attributes ఉంటాయి. రెండు classes ఒకే nest host కలిగి ఉంటే JVM private access ని అనుమతిస్తుంది. Synthetic methods అవసరం లేదు.`],
["ఆర్కిటెక్ట్ దృష్టిలో", `Application developers కి దాదాపు కనిపించదు, కానీ frameworks, bytecode tools, security కి ముఖ్యం. JVM నియమాలను భాష నియమాలతో సమానం చేసిన మంచి ఉదాహరణ.`],
["జాగ్రత్తలు & బెస్ట్ ప్రాక్టీసులు", `Bytecode మార్చే tools NestHost attributes ని కాపాడాలి — లేకపోతే IllegalAccessError.`]
],
ex: [
["Nestmates and reflection", `public class Outer {
    private int secret = 42;
    class Inner {
        int peek() { return secret; }   // no synthetic access$000 since Java 11
    }
}
System.out.println(Outer.Inner.class.getNestHost());              // class Outer
System.out.println(Outer.class.isNestmateOf(Outer.Inner.class));  // true
// javap -v Outer.class  -> shows NestMembers: Outer$Inner`, null]
],
qa: [
["What are nestmates?", `Classes that belong to the same nest (a top-level class and its nested classes). Since Java 11 the JVM lets nestmates access each other's private members directly, matching the language rules without synthetic accessor methods.`],
["Why did javac generate access$000 methods before Java 11?", `The JVM treated inner classes as separate top-level classes without private access to each other, so javac generated package-private synthetic bridge methods to implement the language's private access rules.`]
]
},

jfr: {
title: "Java Flight Recorder (open-sourced in Java 11)",
en: [
["What it is", `JFR is a low-overhead (typically < 1–2%) event recorder built into the JVM. It continuously captures events: GC pauses, allocations (sampled), method CPU samples, lock contention, thread park/sleep, I/O, exceptions, class loading, JIT compilation, container metrics, and your own **custom events**. Recordings are analysed in **JDK Mission Control (JMC)** or with the «jfr» CLI. Java 14 added **JFR Event Streaming** («RecordingStream») for consuming events live in-process; Java 17+ added configuration wizards; later releases added CPU-time profiling (Java 25, Linux) and method timing/tracing.`],
["The problem it solves", `Production issues (latency spikes, memory growth, contention) are hard to reproduce. Traditional profilers are too heavy for prod or need agents. JFR is always available in the JDK, safe to keep **always on** in production, and records exactly what the JVM was doing when the problem happened.`],
["How it works internally", `Events are written to thread-local buffers, then to global buffers and periodically to disk chunks in a ring buffer («maxage»/«maxsize»). Method profiling uses sampling (not instrumentation), avoiding safepoint bias. Recording settings («default» ≈ 1% overhead, «profile» ≈ 2%) select which events and thresholds are captured.`],
["Architect's view", `- Run JFR **continuously** in production with a rolling window (e.g. last 6 h); dump on demand («jcmd JFR.dump») or automatically on incidents — a "flight data recorder" for your services.
- Emit **custom business events** (e.g. «OrderPlaced» with duration) to correlate business latency with GC/locks in the same timeline.
- Stream events (JFR streaming) into metrics/observability pipelines; tools like Datadog, Grafana Pyroscope and OpenTelemetry integrations can consume JFR.
- It complements, not replaces, distributed tracing and metrics.`],
["Pitfalls & best practices", `- The «profile» settings with high allocation sampling may raise overhead — test.
- Recordings may contain sensitive data (system properties, env vars, exception messages) — treat dumps as confidential.
- Make sure the dump path is on a persistent volume in containers.`]
],
te: [
["ఇది ఏమిటి?", `JFR అనేది JVM లోనే నిర్మించిన, చాలా తక్కువ overhead (~1%) తో నడిచే event recorder. GC pauses, allocations, CPU samples, lock contention, I/O, exceptions, మీ సొంత **custom events** — అన్నీ రికార్డు చేస్తుంది. JDK Mission Control (JMC) లో విశ్లేషిస్తారు. Java 14 లో live event streaming వచ్చింది.`],
["ఏ సమస్యను పరిష్కరిస్తుంది?", `Production సమస్యలు (latency spikes, memory పెరగడం) మళ్ళీ reproduce చేయడం కష్టం. సాధారణ profilers production కి బరువు. JFR ఎప్పుడూ on లో ఉంచవచ్చు — సమస్య వచ్చినప్పుడు JVM ఏం చేస్తోందో ఖచ్చితంగా చూపిస్తుంది.`],
["లోపల ఎలా పనిచేస్తుంది?", `Events thread-local buffers లో రాసి, తర్వాత disk పై ring buffer గా దాచుతుంది. Method profiling sampling ద్వారా — instrumentation కాదు, అందుకే తేలిక.`],
["ఆర్కిటెక్ట్ దృష్టిలో", `- Production లో JFR ని ఎప్పుడూ నడపండి (ఉదా: చివరి 6 గంటలు); incident వచ్చినప్పుడు dump చేయండి — విమానంలోని "black box" లాగా.
- «OrderPlaced» లాంటి business events రికార్డు చేస్తే GC/locks తో పాటు ఒకే timeline లో చూడవచ్చు.
- Distributed tracing, metrics తో కలిపి వాడండి.`],
["జాగ్రత్తలు & బెస్ట్ ప్రాక్టీసులు", `- Recordings లో sensitive data ఉండొచ్చు — జాగ్రత్తగా ఉంచండి.
- Containers లో dump path persistent volume పై ఉండాలి.`]
],
ex: [
["Always-on recording and on-demand dump", `java -XX:StartFlightRecording=name=prod,settings=default,disk=true,maxage=6h,dumponexit=true,filename=/dumps/exit.jfr -jar app.jar

jcmd <pid> JFR.dump name=prod filename=/dumps/incident.jfr
jfr print --events jdk.GarbageCollection /dumps/incident.jfr | head
jfr summary /dumps/incident.jfr`, null],
["Custom business event", `@Name("com.acme.OrderPlaced")
@Label("Order Placed")
@Category({"Business", "Orders"})
class OrderPlacedEvent extends jdk.jfr.Event {
    @Label("Order Id") String orderId;
    @Label("Amount") double amount;
}

void placeOrder(Order o) {
    var evt = new OrderPlacedEvent();
    evt.begin();
    try { process(o); }
    finally {
        evt.orderId = o.id(); evt.amount = o.total().doubleValue();
        evt.commit();                    // cheap no-op if the event is disabled
    }
}`, null],
["Live streaming (Java 14+)", `try (var rs = new RecordingStream()) {
    rs.enable("jdk.CPULoad").withPeriod(Duration.ofSeconds(5));
    rs.enable("jdk.GarbageCollection");
    rs.onEvent("jdk.CPULoad", e -> metrics.gauge("jvm.cpu", e.getFloat("machineTotal")));
    rs.onEvent("jdk.GarbageCollection", e -> metrics.timer("gc.pause", e.getDuration()));
    rs.startAsync();
}`, null]
],
qa: [
["What is Java Flight Recorder and why is it safe in production?", `A built-in JVM event recorder with ~1% overhead using thread-local buffers, sampling-based profiling and configurable thresholds. It requires no agent, is always available in the JDK, and can run continuously with a bounded ring buffer.`],
["How do you investigate a production latency spike with JFR?", `Keep a continuous recording; dump the window around the spike with jcmd; open in JMC; check GC pauses, safepoints, lock contention (Java Monitor Blocked), thread states, socket/file I/O latency, CPU samples (hot methods) and allocation pressure; correlate with custom business events and trace IDs.`],
["What is JFR event streaming?", `Java 14 (JEP 349) API to consume JFR events continuously, in-process («RecordingStream») or from a repository, enabling live monitoring/alerting without dumping files.`]
]
}

});
