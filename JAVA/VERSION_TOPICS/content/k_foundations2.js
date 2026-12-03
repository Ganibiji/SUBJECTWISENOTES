// Knowledge base: core foundations (part 2)
window.K = window.K || {};
Object.assign(K, {

lambdas: {
title: "Functional interfaces and lambdas (Java 8)",
en: [
["What it is", `A **functional interface** has exactly one abstract method (SAM); «@FunctionalInterface» makes the compiler enforce it. A **lambda** is a concise implementation of that single method: «(a, b) -> a + b». The «java.util.function» package provides the standard shapes:
- «Supplier<T>» () → T, «Consumer<T>» T → void, «Function<T,R>» T → R, «Predicate<T>» T → boolean
- «BiFunction», «UnaryOperator», «BinaryOperator», plus primitive specialisations («IntPredicate», «ToLongFunction») that avoid boxing.`],
["The problem it solves", `Before Java 8, passing behaviour required verbose anonymous classes. Lambdas make behaviour a first-class value, enabling the Stream API, callbacks, strategy objects, «Comparator.comparing», «CompletableFuture» pipelines and fluent configuration — with far less boilerplate.`],
["How it works internally", `- Lambdas are **not** anonymous classes. «javac» compiles the body into a private synthetic method and emits an «invokedynamic» call site. On first execution, «LambdaMetafactory» spins up a hidden class implementing the interface; later calls reuse it.
- **Non-capturing** lambdas become singletons (no allocation per evaluation). **Capturing** lambdas copy the captured values into the instance.
- Captured locals must be **effectively final** — the value is copied, so allowing mutation would create confusing divergence (and data races).
- «this» inside a lambda refers to the enclosing instance (unlike anonymous classes, where it means the anonymous object).
- Functional interfaces can have default methods for composition: «predicate.and(...)», «function.andThen(...)», «comparator.thenComparing(...)».`],
["Architect's view", `Lambdas enable a functional style in an OO language:
- Replace Strategy/Command class explosions with functional parameters («Map<String, Function<Order, Price>> pricingRules»).
- Keep lambdas short — more than ~3 lines → extract a named method and use a method reference (readable stack traces, testable).
- Define **domain-named** functional interfaces («DiscountPolicy») for public APIs instead of raw «Function<Order, BigDecimal>» when meaning matters.
- Checked exceptions don't flow through standard functional interfaces — wrap at the edge or design APIs that return result objects.
- Avoid capturing large objects or «this» in long-lived lambdas (listeners, caches) — memory leaks.`],
["Pitfalls & best practices", `- Mutating captured state via arrays/AtomicInteger "to get around" effectively-final usually signals the wrong abstraction.
- Overloads that differ only by functional interface type («submit(Runnable)» vs «submit(Callable)») can be ambiguous with lambdas.
- Prefer primitive specialisations in hot paths to avoid boxing.
- Debugging: stack traces show «lambda$main$0» — named methods help.`]
],
te: [
["ఇది ఏమిటి?", `**Functional interface** అంటే ఒకే ఒక abstract method ఉన్న interface. **Lambda** అంటే ఆ method కి చిన్న implementation: «(a, b) -> a + b». Java ఇచ్చే ముఖ్యమైనవి: «Supplier» (ఇన్‌పుట్ లేదు, ఫలితం ఇస్తుంది), «Consumer» (తీసుకుంటుంది, ఏమీ ఇవ్వదు), «Function» (T → R), «Predicate» (T → true/false).`],
["ఏ సమస్యను పరిష్కరిస్తుంది?", `Java 8 ముందు behaviour ని pass చేయాలంటే పెద్ద anonymous classes రాయాలి. Lambdas వల్ల behaviour ని ఒక విలువలా pass చేయవచ్చు — Streams, Comparators, callbacks, CompletableFuture అన్నీ దీని మీదే ఆధారపడ్డాయి.`],
["లోపల ఎలా పనిచేస్తుంది?", `- Lambda అనేది anonymous class కాదు. Compiler body ని ఒక private method గా మార్చి «invokedynamic» పెడుతుంది. మొదటిసారి నడిచినప్పుడు JVM ఒక hidden class తయారుచేస్తుంది.
- బయటి variables ని వాడని lambda ఒకే object గా reuse అవుతుంది.
- బయటి local variables **effectively final** గా ఉండాలి — విలువ copy అవుతుంది కాబట్టి.
- Lambda లో «this» అంటే బయటి class object.`],
["ఆర్కిటెక్ట్ దృష్టిలో", `- చాలా Strategy classes బదులు functions map వాడవచ్చు.
- Lambda 3 lines కంటే పెద్దదైతే పేరున్న method గా తీసి method reference వాడండి.
- Public APIs లో అర్థవంతమైన పేరుతో సొంత functional interface («DiscountPolicy») మేలు.
- Checked exceptions lambdas లో సరిగా పనిచేయవు — edge లో wrap చేయండి.
- ఎక్కువకాలం ఉండే lambdas పెద్ద objects ని capture చేస్తే memory leak.`],
["జాగ్రత్తలు & బెస్ట్ ప్రాక్టీసులు", `- Effectively final ని తప్పించుకోవడానికి array/AtomicInteger hack వాడటం తప్పు design కి సంకేతం.
- Hot code లో «IntPredicate» లాంటి primitive versions వాడితే boxing తప్పుతుంది.`]
],
ex: [
["Anonymous class vs lambda vs method reference", `List<String> names = new ArrayList<>(List.of("Ravi", "asha", "Anu"));

// Java 7
Collections.sort(names, new Comparator<String>() {
    @Override public int compare(String a, String b) { return a.compareToIgnoreCase(b); }
});
// Java 8 lambda
names.sort((a, b) -> a.compareToIgnoreCase(b));
// Method reference + comparator combinators
names.sort(Comparator.comparing(String::length).thenComparing(String.CASE_INSENSITIVE_ORDER));`, null],
["Composing functions", `Predicate<String> notBlank = s -> !s.isBlank();
Predicate<String> shortWord = s -> s.length() <= 5;
Predicate<String> valid = notBlank.and(shortWord.negate());

Function<String, String> trim = String::strip;
Function<String, Integer> lengthAfterTrim = trim.andThen(String::length);

System.out.println(valid.test("Architecture")); // true
System.out.println(lengthAfterTrim.apply("  hi  ")); // 2`, null],
["Strategy pattern without classes", `enum Tier { GOLD, SILVER, NORMAL }
Map<Tier, UnaryOperator<BigDecimal>> discount = Map.of(
    Tier.GOLD,   p -> p.multiply(new BigDecimal("0.80")),
    Tier.SILVER, p -> p.multiply(new BigDecimal("0.90")),
    Tier.NORMAL, UnaryOperator.identity());

BigDecimal price = discount.get(Tier.GOLD).apply(new BigDecimal("1000"));
System.out.println(price); // 800.00`, `Adding a tier = one map entry. For complex rules, keep named classes.`],
["Effectively final", `int base = 10;
Function<Integer, Integer> addBase = x -> x + base;   // captures value 10
// base = 20;     // compile error: base must be effectively final
System.out.println(addBase.apply(5));                // 15`, null]
],
qa: [
["What is a functional interface? Can it have other methods?", `An interface with exactly one abstract method. It may have any number of default and static methods, and may redeclare public Object methods (like «equals») without counting them. «@FunctionalInterface» is optional but makes the compiler enforce the rule.`],
["How are lambdas implemented — are they anonymous inner classes?", `No. The body becomes a private synthetic method; the call site uses invokedynamic bootstrapped by LambdaMetafactory, which generates a (hidden) class at runtime once. Non-capturing lambdas are cached singletons. This avoids a .class file per lambda and allows the JVM to optimise the strategy.`],
["Why must captured variables be effectively final?", `Lambdas capture values, not variables (locals live on a stack frame that may be gone when the lambda runs, possibly on another thread). Allowing modification would make the lambda's copy diverge from the original and invite data races. Fields can be modified because they're accessed through the object reference.`],
["Lambda vs anonymous class differences?", `«this» refers to the enclosing instance in a lambda; to the anonymous object in an anonymous class. Anonymous classes can have state, multiple methods and implement abstract classes; lambdas only implement functional interfaces. Lambdas can't shadow enclosing local variables. Lambdas are generally cheaper (no class file, possible singleton).`],
["Name the four core functional interfaces and a real use of each.", `Supplier — lazy default values «orElseGet(() -> loadDefault())». Consumer — «list.forEach(log::info)». Function — «stream.map(Order::total)». Predicate — «stream.filter(Order::isPaid)» or validation rules.`],
["How do you handle checked exceptions inside lambdas?", `Options: catch inside and wrap in an unchecked exception (preserving cause); write a custom functional interface that declares «throws Exception» plus an adapter («unchecked(ThrowingFunction)»); or return a result/Either type. Avoid sneaky-throw tricks in shared code.`]
]
},

streams: {
title: "Stream API (Java 8 → 24)",
en: [
["What it is", `A Stream is a **lazy pipeline** describing a computation over a sequence of elements: a **source** (collection, array, «Files.lines», «IntStream.range», generator) → zero or more **intermediate operations** («filter», «map», «flatMap», «sorted», «distinct», «limit») → one **terminal operation** («collect», «toList», «reduce», «count», «forEach», «anyMatch»). Streams don't store data and can be consumed only once.`],
["The problem it solves", `Imperative loops mix *what* you want with *how* to iterate, accumulate and branch. Streams express intent declaratively ("paid orders → customer → distinct → sorted"), compose cleanly, and can be parallelised by changing one call.`],
["How it works internally", `- Nothing runs until the terminal operation. The pipeline is a linked chain of stages; at execution each element is pushed through all stages **one at a time** (loop fusion), not stage by stage.
- **Short-circuiting** ops («findFirst», «anyMatch», «limit») stop early — even on infinite streams.
- **Stateless** ops (filter, map) process elements independently; **stateful** ops (sorted, distinct) must see all input first, which matters for parallel streams and memory.
- Parallel streams split the source with a «Spliterator» and run on the **common ForkJoinPool**; ArrayList/arrays split well, LinkedList and «Stream.iterate» split badly.
- Collectors are mutable reduction recipes: supplier, accumulator, combiner, finisher («groupingBy», «partitioningBy», «toMap», «joining», «teeing»).
- Primitive streams («IntStream», «LongStream», «DoubleStream») avoid boxing and add «sum», «average», «summaryStatistics».`],
["Architect's view", `- Streams excel at **in-memory transformation** of collections. For large data use the database (push filtering to SQL) or a real data-processing engine.
- Parallel streams share the JVM-wide common pool — in a web server, one request's parallel stream competes with every other request. Use them only for CPU-heavy work on large, easily splittable data, after measuring. Never for blocking I/O.
- Keep pipelines side-effect free; collect results instead of mutating external lists.
- Readability beats cleverness: a 15-step pipeline with nested collectors is harder to review than a loop. Extract steps into well-named methods.
- Evolution: Java 9 «takeWhile/dropWhile/ofNullable», Java 16 «toList()», Java 22–24 **Gatherers** for custom intermediate ops.`],
["Pitfalls & best practices", `- Reusing a stream → «IllegalStateException».
- «Collectors.toMap» throws on duplicate keys — supply a merge function.
- «peek» is for debugging only; it may not run (e.g. with «count()» when size is known).
- «toList()» (Java 16) is unmodifiable; «Collectors.toList()» currently returns a mutable ArrayList (not guaranteed).
- Avoid «Optional.get()» on results — use «orElse», «orElseThrow».
- «sorted()» on huge streams buffers everything in memory.`]
],
te: [
["ఇది ఏమిటి?", `Stream అంటే data మీద చేయాల్సిన పనుల **lazy pipeline**: **source** (list, array, file lines) → **intermediate operations** («filter», «map», «sorted») → ఒక **terminal operation** («collect», «toList», «count»). Stream data ని దాచుకోదు, ఒక్కసారే వాడగలం.`],
["ఏ సమస్యను పరిష్కరిస్తుంది?", `సాధారణ loops లో "ఏం కావాలి" మరియు "ఎలా తిరగాలి" కలిసిపోతాయి. Streams లో ఉద్దేశ్యం స్పష్టంగా ఉంటుంది ("paid orders → customer → distinct → sorted"). ఒకే మార్పుతో parallel గా కూడా నడపవచ్చు.`],
["లోపల ఎలా పనిచేస్తుంది?", `- Terminal operation పిలిచే వరకు ఏమీ నడవదు (lazy).
- ప్రతి element ఒక్కొక్కటిగా మొత్తం pipeline గుండా వెళ్తుంది — stage తర్వాత stage కాదు.
- «findFirst», «anyMatch», «limit» ముందే ఆగిపోతాయి (short-circuit).
- «sorted», «distinct» అన్ని elements చూడాలి (stateful) — memory ఎక్కువ.
- Parallel streams common ForkJoinPool లో నడుస్తాయి.
- «IntStream» లాంటి primitive streams boxing ని తప్పిస్తాయి.`],
["ఆర్కిటెక్ట్ దృష్టిలో", `- Memory లో ఉన్న collections మార్చడానికి streams అద్భుతం. పెద్ద data అయితే filtering ని database (SQL) కి పంపండి.
- Web server లో parallel streams అన్ని requests పంచుకునే ఒకే pool వాడతాయి — కొలవకుండా వాడకండి, I/O కోసం అసలు వాడకండి.
- Pipeline లో side effects వద్దు.
- పెద్ద, క్లిష్టమైన pipelines కంటే సరళమైన loop చదవడం సులభం కావచ్చు.`],
["జాగ్రత్తలు & బెస్ట్ ప్రాక్టీసులు", `- ఒకే stream ని రెండుసార్లు వాడితే «IllegalStateException».
- «toMap» లో duplicate keys వస్తే exception — merge function ఇవ్వండి.
- «peek» debug కోసం మాత్రమే.
- «toList()» ఫలితం మార్చలేనిది.`]
],
ex: [
["Business pipeline", `record Order(String customer, String city, BigDecimal amount, boolean paid) {}
List<Order> orders = List.of(
    new Order("Asha", "Hyd", new BigDecimal("1200"), true),
    new Order("Ravi", "Blr", new BigDecimal("300"),  false),
    new Order("Anu",  "Hyd", new BigDecimal("900"),  true));

List<String> topHydCustomers = orders.stream()
    .filter(Order::paid)
    .filter(o -> o.city().equals("Hyd"))
    .sorted(Comparator.comparing(Order::amount).reversed())
    .map(Order::customer)
    .toList();                                   // [Asha, Anu]

Map<String, BigDecimal> revenueByCity = orders.stream()
    .filter(Order::paid)
    .collect(Collectors.groupingBy(Order::city,
             Collectors.reducing(BigDecimal.ZERO, Order::amount, BigDecimal::add)));
// {Hyd=2100}`, null],
["Laziness and per-element flow", `Stream.of("a", "bb", "ccc")
    .filter(s -> { System.out.println("filter " + s); return s.length() > 1; })
    .map(s -> { System.out.println("map " + s); return s.toUpperCase(); })
    .findFirst();
// filter a
// filter bb
// map bb      <- stops here; "ccc" is never touched`, `Shows loop fusion + short-circuiting. Without the terminal op, nothing prints.`],
["flatMap, toMap with merge, partitioning", `List<List<String>> tags = List.of(List.of("java", "jvm"), List.of("java", "spring"));
Set<String> unique = tags.stream().flatMap(List::stream).collect(Collectors.toSet());

Map<String, Integer> lengths = Stream.of("java", "java", "go")
    .collect(Collectors.toMap(s -> s, String::length, (a, b) -> a)); // merge dupes

Map<Boolean, List<Integer>> evenOdd = IntStream.rangeClosed(1, 6).boxed()
    .collect(Collectors.partitioningBy(n -> n % 2 == 0));
// {false=[1, 3, 5], true=[2, 4, 6]}`, null],
["Primitive streams and statistics", `IntSummaryStatistics stats = IntStream.of(70, 85, 90, 60).summaryStatistics();
System.out.println(stats.getAverage() + " " + stats.getMax()); // 76.25 90

long primes = LongStream.rangeClosed(2, 100_000).parallel()
    .filter(n -> LongStream.rangeClosed(2, (long) Math.sqrt(n)).noneMatch(d -> n % d == 0))
    .count();   // CPU-bound + splittable range: a reasonable parallel candidate`, null]
],
qa: [
["Intermediate vs terminal operations?", `Intermediate operations return a new Stream and are lazy (filter, map, flatMap, sorted, distinct, limit, peek). Terminal operations produce a result or side effect and trigger execution (collect, toList, reduce, count, forEach, anyMatch, findFirst, min/max). After a terminal op the stream is consumed.`],
["map vs flatMap?", `«map» is one-to-one: each element becomes exactly one element (possibly a collection, giving Stream<List<T>>). «flatMap» is one-to-many: each element becomes a Stream and the results are flattened into a single stream. Also «Optional.flatMap» avoids Optional<Optional<T>>.`],
["When should you avoid parallel streams?", `When data is small, the source splits poorly (LinkedList, iterate, I/O-based), operations are blocking/I/O, order-sensitive stateful ops dominate, there is shared mutable state, or you're inside a server where the common ForkJoinPool is shared by all requests. Measure with JMH; consider a dedicated pool or virtual threads for I/O concurrency.`],
["What does 'streams are lazy' mean, and why does it matter?", `Intermediate ops only build the pipeline; work happens when the terminal op pulls elements. This enables fusion (single pass), short-circuiting, infinite streams with «limit», and avoiding unnecessary work.`],
["Difference between Collectors.toList() and Stream.toList()?", `«Stream.toList()» (Java 16) returns an unmodifiable list and allows nulls; it's concise and may be optimised (pre-sized). «Collectors.toList()» gives no guarantees about mutability (in practice ArrayList). Use «Collectors.toCollection(ArrayList::new)» if you need a mutable list.`],
["How would you find the second-highest salary using streams?", `«employees.stream().map(Employee::salary).distinct().sorted(Comparator.reverseOrder()).skip(1).findFirst()» — returns Optional; distinct handles ties. For huge data, a single pass tracking top-2 is O(n) versus O(n log n).`],
["What is a Spliterator?", `"Splittable iterator": traverses elements and can «trySplit» into two halves for parallel processing. Reports characteristics (SIZED, ORDERED, DISTINCT, SORTED, IMMUTABLE) that let the stream framework optimise — e.g. skipping «sorted» if already SORTED, or avoiding work in «count()» if SIZED.`]
]
},

io: {
title: "I/O, NIO and files",
en: [
["What it is", `Java has two I/O families:
- **java.io** (classic, stream-oriented, blocking): «InputStream/OutputStream» for bytes, «Reader/Writer» for characters, decorated with «Buffered*», «Data*», «Object*» streams.
- **java.nio** (Java 1.4+): «Buffer», «Channel», «Selector» for non-blocking, multiplexed I/O; **NIO.2** (Java 7): «Path», «Files», «FileSystem», «WatchService», file attributes.
Modern conveniences: «Files.readString/writeString» (Java 11), «Files.lines», «Files.newBufferedReader», «InputStream.transferTo» (Java 9), UTF-8 default (Java 18).`],
["The problem it solves", `Applications constantly move data between memory, disks and networks. Java I/O gives a uniform, composable abstraction (decorator pattern) for files, sockets, compression and encryption — and NIO lets a few threads serve thousands of connections.`],
["How it works internally", `- Byte streams read raw bytes; Readers decode bytes into chars using a **Charset**. Mismatched charset = garbled text (mojibake).
- Buffering reduces system calls: an unbuffered «read()» per byte is a syscall per byte.
- NIO «ByteBuffer» has position/limit/capacity; «flip()» switches write→read mode. **Direct buffers** live off-heap and avoid a copy during native I/O.
- «FileChannel.transferTo» can use OS **zero-copy** (sendfile), used by Kafka-style systems.
- A «Selector» lets one thread watch many non-blocking channels for readiness (epoll/kqueue) — the basis of Netty and reactive servers.
- «Files.lines» returns a lazily-read stream backed by an open file handle — must be closed.`],
["Architect's view", `- Choose the model by workload: blocking I/O + **virtual threads** (Java 21) gives simple code with high concurrency; NIO/Netty/reactive for very high connection counts with streaming protocols.
- Stream large files; never «readAllBytes» unknown-size input (OOM risk). Enforce size limits on uploads.
- Always specify charset at boundaries; normalise to UTF-8 internally.
- Write files atomically: write to a temp file then «Files.move(..., ATOMIC_MOVE)» so readers never see half-written data.
- Validate paths against traversal («../») — resolve, normalise and check «startsWith(baseDir)».
- Java serialization («ObjectInputStream») is a major security risk — use JSON/Protobuf and serial filters if legacy forces it.`],
["Pitfalls & best practices", `- Not closing streams leaks file descriptors → "Too many open files". Use try-with-resources.
- Forgetting «flush()» on buffered writers before handing off.
- «File» (old) API returns booleans instead of exceptions — prefer «Path»/«Files» which give meaningful exceptions.
- «Files.lines/list/walk» must be closed (try-with-resources).`]
],
te: [
["ఇది ఏమిటి?", `Java లో రెండు రకాల I/O:
- **java.io** — bytes కోసం «InputStream/OutputStream», text కోసం «Reader/Writer». Blocking.
- **java.nio** — «Buffer», «Channel», «Selector» (non-blocking); Java 7 నుంచి «Path», «Files».
Java 11 లో «Files.readString/writeString», Java 18 నుంచి default UTF-8.`],
["ఏ సమస్యను పరిష్కరిస్తుంది?", `Application లు memory, disk, network మధ్య data ని ఎప్పుడూ మారుస్తుంటాయి. Java I/O files, sockets, compression — అన్నింటికీ ఒకే విధమైన abstraction ఇస్తుంది. NIO తో కొద్ది threads తోనే వేల connections నిర్వహించవచ్చు.`],
["లోపల ఎలా పనిచేస్తుంది?", `- Readers bytes ని **Charset** ఉపయోగించి characters గా మారుస్తాయి. Charset తప్పైతే text పాడవుతుంది.
- Buffering వల్ల system calls తగ్గుతాయి.
- NIO «ByteBuffer» లో position/limit; «flip()» తో write నుంచి read mode.
- «Selector» తో ఒకే thread చాలా connections ని చూసుకోగలదు — Netty దీని మీదే.
- «transferTo» OS zero-copy వాడగలదు.`],
["ఆర్కిటెక్ట్ దృష్టిలో", `- సాధారణ blocking I/O + **virtual threads** (Java 21) సరళమైన కోడ్ తో ఎక్కువ concurrency ఇస్తుంది.
- పెద్ద files ని stream చేయండి; తెలియని size input ని పూర్తిగా memory లోకి చదవకండి.
- Files ని temp file లో రాసి atomic move చేయండి.
- «../» path traversal దాడులను check చేయండి.
- Java serialization security కి ప్రమాదం — JSON/Protobuf వాడండి.`],
["జాగ్రత్తలు & బెస్ట్ ప్రాక్టీసులు", `- Streams close చేయకపోతే "Too many open files" — try-with-resources వాడండి.
- Buffered writer కి «flush()» మర్చిపోకండి.
- పాత «File» బదులు «Path»/«Files» వాడండి.`]
],
ex: [
["Modern file reading and writing", `Path path = Path.of("employees.csv");
Files.writeString(path, "101,Asha\\n102,Ravi\\n", StandardCharsets.UTF_8);

// Small file: whole content
String all = Files.readString(path);

// Large file: lazy, line by line (must close!)
try (Stream<String> lines = Files.lines(path)) {
    long count = lines.filter(l -> !l.isBlank()).count();
    System.out.println(count);                          // 2
}`, null],
["Atomic write pattern", `static void writeAtomically(Path target, String content) throws IOException {
    Path tmp = Files.createTempFile(target.getParent(), "tmp-", ".part");
    try {
        Files.writeString(tmp, content);
        Files.move(tmp, target, StandardCopyOption.ATOMIC_MOVE,
                                StandardCopyOption.REPLACE_EXISTING);
    } finally {
        Files.deleteIfExists(tmp);
    }
}`, `Readers see the old file or the new file — never a partially written one.`],
["Path traversal guard", `static Path safeResolve(Path baseDir, String userFileName) {
    Path resolved = baseDir.resolve(userFileName).normalize();
    if (!resolved.startsWith(baseDir.normalize()))
        throw new SecurityException("Invalid path: " + userFileName);
    return resolved;
}
safeResolve(Path.of("/data/uploads"), "../../etc/passwd"); // SecurityException`, null],
["Copying streams and buffers", `try (InputStream in = new URL("https://example.com").openStream();
     OutputStream out = Files.newOutputStream(Path.of("page.html"))) {
    in.transferTo(out);                                  // Java 9
}

ByteBuffer buf = ByteBuffer.allocate(8);
buf.putInt(42);          // position=4
buf.flip();              // limit=4, position=0 -> ready to read
System.out.println(buf.getInt()); // 42`, null]
],
qa: [
["InputStream vs Reader?", `InputStream handles raw bytes (images, binary protocols). Reader handles characters, decoding bytes via a Charset. Bridge with «InputStreamReader(in, UTF_8)». Use Readers for text — always with an explicit charset (or rely on Java 18+ UTF-8 default).`],
["What is the difference between IO and NIO?", `IO is stream-oriented and blocking: one thread per connection, simple code. NIO is buffer/channel-oriented, supports non-blocking mode and Selectors so one thread can multiplex many channels; also offers memory-mapped files, direct buffers and zero-copy transfers. NIO.2 adds the Path/Files API.`],
["Why is BufferedReader faster than FileReader alone?", `It reads large chunks (8 KB default) into memory and serves subsequent reads from the buffer, reducing expensive system calls; it also provides «readLine()».`],
["What is a memory-mapped file?", `«FileChannel.map» maps a file region into virtual memory; reads/writes go through the OS page cache without explicit read calls. Very fast for random access to large files (databases, indexes). Caveats: mapping limits, unmapping is GC-dependent (FFM API's «Arena» fixes this), and I/O errors surface as unexpected exceptions.`],
["Why is Java serialization considered dangerous?", `Deserializing untrusted data can instantiate arbitrary classes on the classpath and chain their methods ("gadget chains") leading to remote code execution. Mitigations: avoid it; use JSON/Protobuf; if unavoidable, use serialization filters («ObjectInputFilter», JEP 290/415).`],
["How do you process a 10 GB file in Java?", `Stream it: «Files.lines» or a BufferedReader with constant memory; process records incrementally; for parallelism split by byte ranges aligned to line boundaries, or use a bounded producer/consumer queue; for binary random access use memory-mapped regions. Never load it whole.`]
]
},

threads: {
title: "Threads and concurrency",
en: [
["What it is", `Concurrency lets a program make progress on multiple tasks at once. Building blocks:
- **Thread** (execution path) and tasks: «Runnable» (no result), «Callable<V>» (result + checked exception).
- **Executors**: thread pools that decouple task submission from execution; «Future», «CompletableFuture».
- **Synchronization**: «synchronized», «volatile», «ReentrantLock», «ReadWriteLock», «StampedLock», atomics («AtomicLong», «LongAdder»).
- **Coordination**: «CountDownLatch», «CyclicBarrier», «Semaphore», «Phaser», «BlockingQueue».
- **Concurrent collections**: «ConcurrentHashMap», «CopyOnWriteArrayList», «ConcurrentLinkedQueue».
- Modern: **virtual threads** (21), **structured concurrency** and **scoped values** (preview → evolving).`],
["The problem it solves", `Servers must handle many requests simultaneously, and modern CPUs have many cores. Concurrency improves throughput (do more per second) and latency (don't block while waiting for I/O). But shared mutable state introduces race conditions, visibility bugs and deadlocks — the toolkit exists to manage those safely.`],
["How it works internally", `- **Java Memory Model (JMM)** defines when writes by one thread are visible to another via **happens-before**: unlock → subsequent lock of same monitor; volatile write → subsequent volatile read; «Thread.start» / «join»; executor submission; final field freeze after construction.
- Without happens-before, CPUs and the JIT may reorder instructions and cache values in registers — a thread may never see an update.
- «synchronized» = mutual exclusion + visibility, using object monitors (lightweight locking; biased locking was removed in Java 15/18).
- «volatile» = visibility + ordering, but **not atomicity** («count++» on volatile is still a race).
- Atomics use CPU **CAS** (compare-and-swap) instructions; «LongAdder» spreads contention over cells.
- «ThreadPoolExecutor»: core size → queue → max size → rejection policy. Unbounded queues hide overload until OOM.`],
["Architect's view", `- **Avoid shared mutable state first** — immutability, confinement (one owner thread), message passing (queues). Then use high-level utilities. Low-level «wait/notify» is almost never needed.
- Size pools deliberately: CPU-bound ≈ number of cores; I/O-bound used to need large pools — with virtual threads, use one virtual thread per task and limit *resources* (DB connections) with semaphores/pools instead.
- **Bulkheads**: separate executors per downstream dependency so one slow service can't exhaust all threads.
- Always bound queues and define rejection/backpressure behaviour.
- Name threads, propagate context (trace IDs, security) explicitly — ThreadLocals don't follow tasks across pools.
- Deadlock prevention: global lock ordering, «tryLock» with timeout, keep critical sections tiny, never call external/unknown code while holding a lock.
- Concurrency inside one JVM doesn't solve distributed concurrency — use DB constraints, optimistic locking (version columns), or distributed locks for multi-instance services.`],
["Pitfalls & best practices", `- Check-then-act races: «if (!map.containsKey(k)) map.put(k, v)» → use «putIfAbsent/computeIfAbsent».
- Calling «run()» instead of «start()» runs in the current thread.
- Forgetting «shutdown()» on executors keeps the JVM alive.
- Swallowed exceptions in «submit()» tasks — inspect the Future or use a handler.
- Double-checked locking without «volatile» is broken.
- Measure with thread dumps («jcmd <pid> Thread.print»), JFR and contention profilers before optimising.`]
],
te: [
["ఇది ఏమిటి?", `Concurrency అంటే ఒకేసారి చాలా పనులపై పురోగతి సాధించడం. ముఖ్యమైనవి:
- **Thread**, «Runnable» (ఫలితం లేదు), «Callable» (ఫలితం ఉంది).
- **Executors** — thread pools; «Future», «CompletableFuture».
- **Synchronization** — «synchronized», «volatile», locks, atomics.
- **Coordination** — «CountDownLatch», «Semaphore», «BlockingQueue».
- **Concurrent collections** — «ConcurrentHashMap».
- కొత్తవి — virtual threads (Java 21), structured concurrency, scoped values.`],
["ఏ సమస్యను పరిష్కరిస్తుంది?", `Server ఒకేసారి చాలా requests నిర్వహించాలి; CPUs కి చాలా cores ఉన్నాయి. Concurrency throughput మరియు latency రెండింటినీ మెరుగుపరుస్తుంది. కానీ threads ఒకే data ని మార్చితే race conditions, visibility bugs, deadlocks వస్తాయి — వాటిని సురక్షితంగా నిర్వహించడానికే ఈ tools.`],
["లోపల ఎలా పనిచేస్తుంది?", `- **Java Memory Model** — ఒక thread రాసింది మరో thread కి ఎప్పుడు కనిపిస్తుందో **happens-before** నియమాలతో చెబుతుంది (unlock → lock, volatile write → read, start/join).
- ఈ నియమాలు లేకపోతే CPU, JIT instructions ని మార్చి క్రమం చేయవచ్చు; ఒక thread కి update ఎప్పటికీ కనిపించకపోవచ్చు.
- «synchronized» = ఒక్కరికే ప్రవేశం + visibility.
- «volatile» = visibility మాత్రమే, atomicity కాదు («count++» ఇంకా race).
- Atomics CPU యొక్క **CAS** instruction వాడతాయి.
- ThreadPoolExecutor: core threads → queue → max threads → rejection.`],
["ఆర్కిటెక్ట్ దృష్టిలో", `- మొదట shared mutable state నే తప్పించండి — immutability, ఒకే owner thread, queues ద్వారా messages.
- CPU పనికి pool size ≈ cores; I/O పనికి virtual threads వాడి, DB connections లాంటి resources ని semaphore తో పరిమితం చేయండి.
- **Bulkhead**: ప్రతి downstream service కి వేరే executor — ఒకటి నెమ్మదైతే అన్నీ ఆగిపోవు.
- Queues కి ఎప్పుడూ పరిమితి పెట్టండి.
- Deadlock నివారణ: locks ని ఒకే క్రమంలో తీసుకోండి, «tryLock» timeout తో, lock పట్టుకుని బయటి కోడ్ పిలవకండి.
- ఒక JVM లోని locks అనేక instances ఉన్న microservices కి సరిపోవు — DB constraints, optimistic locking వాడండి.`],
["జాగ్రత్తలు & బెస్ట్ ప్రాక్టీసులు", `- «if (!map.containsKey(k)) map.put(k,v)» race — «computeIfAbsent» వాడండి.
- «start()» బదులు «run()» పిలిస్తే కొత్త thread రాదు.
- Executor ని «shutdown()» చేయకపోతే JVM ఆగదు.
- «volatile» లేకుండా double-checked locking తప్పు.`]
],
ex: [
["Race condition and three fixes", `class Counter { int count; void inc() { count++; } }   // read-modify-write: NOT atomic

Counter c = new Counter();
try (var pool = Executors.newFixedThreadPool(4)) {
    for (int i = 0; i < 100_000; i++) pool.submit(c::inc);
}
System.out.println(c.count);       // often < 100000

// Fix 1: synchronized void inc() { count++; }
// Fix 2: AtomicInteger count = new AtomicInteger(); count.incrementAndGet();
// Fix 3 (high contention counters): LongAdder adder = new LongAdder(); adder.increment();`, `ExecutorService implements AutoCloseable since Java 19 — close() waits for tasks.`],
["Visibility bug with volatile fix", `class Worker implements Runnable {
    private volatile boolean running = true;   // without volatile the loop may never stop
    public void run() { while (running) { /* work */ } }
    void stop() { running = false; }
}`, `The JIT may hoist a non-volatile read out of the loop, so the thread never sees «false».`],
["Producer–consumer with a bounded BlockingQueue", `BlockingQueue<String> queue = new ArrayBlockingQueue<>(100);   // backpressure

Thread producer = Thread.ofPlatform().name("producer").start(() -> {
    try { for (int i = 0; i < 1_000; i++) queue.put("event-" + i); } // blocks when full
    catch (InterruptedException e) { Thread.currentThread().interrupt(); }
});
Thread consumer = Thread.ofPlatform().name("consumer").start(() -> {
    try { while (true) process(queue.take()); }                     // blocks when empty
    catch (InterruptedException e) { Thread.currentThread().interrupt(); }
});`, null],
["Deadlock and prevention by lock ordering", `// Thread 1: transfer(a, b)  locks a then b
// Thread 2: transfer(b, a)  locks b then a   -> DEADLOCK
void transfer(Account from, Account to, BigDecimal amt) {
    Account first  = from.id() < to.id() ? from : to;   // global ordering by id
    Account second = first == from ? to : from;
    synchronized (first) {
        synchronized (second) {
            from.withdraw(amt);
            to.deposit(amt);
        }
    }
}`, `Both threads now always lock the lower id first, so a cycle can't form.`],
["Thread-safe lazy singleton", `// Simplest and best: holder idiom (class init is thread-safe and lazy)
final class Config {
    private Config() {}
    private static class Holder { static final Config INSTANCE = new Config(); }
    static Config get() { return Holder.INSTANCE; }
}`, null]
],
qa: [
["Runnable vs Callable?", `Runnable.run() returns nothing and can't throw checked exceptions. Callable.call() returns a value and can throw Exception. Executors wrap Callables in a Future so you can get the result or the exception (as ExecutionException).`],
["synchronized vs volatile?", `volatile guarantees visibility and prevents reordering around the variable, but not atomicity of compound actions. synchronized provides mutual exclusion **and** visibility (happens-before between unlock and next lock). Use volatile for a single flag/reference written by one thread; synchronized/locks/atomics for read-modify-write or multi-variable invariants.`],
["What is happens-before?", `A JMM guarantee that memory effects of one action are visible to another and that they appear ordered. Key rules: program order within a thread; monitor unlock → later lock; volatile write → later read; Thread.start → actions in the thread; actions in thread → join returning; task submission to executor → task execution; transitivity.`],
["What causes deadlock and how do you detect and prevent it?", `Four conditions: mutual exclusion, hold-and-wait, no preemption, circular wait. Detect with thread dumps (jstack/jcmd shows "Found one Java-level deadlock") or JFR. Prevent by consistent lock ordering, tryLock with timeouts, reducing lock scope, avoiding nested locks and calling alien code while locked.`],
["How does ThreadPoolExecutor handle a new task?", `If running threads < core size → create a new thread. Else try to enqueue. If the queue is full and threads < max size → create a thread. Else apply the RejectedExecutionHandler (Abort, CallerRuns — natural backpressure, Discard, DiscardOldest). Note: with an unbounded queue, max size is never reached.`],
["How does ConcurrentHashMap achieve thread safety in Java 8+?", `No segments anymore. Empty bins are filled with CAS; non-empty bins are locked with «synchronized» on the first node, so contention is per bin. Reads are lock-free via volatile reads. Size uses LongAdder-like counter cells. Resizing is cooperative — multiple threads help transfer bins. Compound ops like «compute» are atomic per key.`],
["What is the difference between a platform thread and a virtual thread?", `A platform thread is a thin wrapper over an OS thread (≈1 MB stack, expensive to create and context switch, thousands max). A virtual thread is a JVM-managed thread mounted on a small pool of carrier threads; when it blocks on I/O it unmounts, freeing the carrier. You can run millions. They improve throughput for blocking I/O, not CPU speed.`],
["How would you make a counter correct across multiple service instances?", `In-JVM locks don't help across instances. Use an atomic DB update («UPDATE ... SET c = c + 1»), optimistic locking with a version column and retry, Redis «INCR», or a sequence. Choose based on consistency and throughput needs.`]
]
},

jvm: {
title: "JVM, memory and garbage collection",
en: [
["What it is", `The JVM is the runtime that loads classes, manages memory, executes and optimises bytecode, and reclaims garbage. Runtime data areas:
- **Heap** (shared): all objects and arrays; managed by the GC; sized with «-Xms/-Xmx» or «-XX:MaxRAMPercentage» in containers.
- **Thread stacks** (per thread): frames with locals and operand stacks («-Xss»).
- **Metaspace** (native memory): class metadata (replaced PermGen in Java 8).
- **Code cache**: JIT-compiled native code.
- Plus direct/off-heap buffers, thread-local allocation buffers (TLABs), GC structures.`],
["The problem it solves", `Automatic memory management eliminates dangling pointers and double frees; adaptive JIT compilation gives near-native speed tuned to real runtime behaviour; class loading enables plugins, hot deployment and modular systems. Understanding the JVM is what lets you debug memory leaks, GC pauses, slow startup and "works locally, dies in Kubernetes" issues.`],
["How it works internally", `- **Class loading**: Bootstrap → Platform → Application (System) loader, using **parent delegation**. Phases: load → link (verify, prepare, resolve) → initialise (static initialisers, run once, thread-safe).
- **Allocation**: objects are bump-pointer allocated in the thread's TLAB in the young generation — extremely cheap.
- **Generational hypothesis**: most objects die young. Young collections copy survivors (Eden → Survivor → Old after N ages).
- **Reachability**: GC traces from **GC roots** (thread stacks, static fields, JNI refs). Unreachable objects are garbage — cycles included.
- **Collectors**: Serial (small heaps), Parallel (throughput, batch), **G1** (default since Java 9; region-based, pause-time goal «-XX:MaxGCPauseMillis»), **ZGC** (sub-millisecond pauses, concurrent compaction with coloured pointers, generational since 21) and Shenandoah.
- **JIT**: tiered compilation (interpreter → C1 → C2) with inlining, escape analysis (scalar replacement can remove allocations), loop unrolling, and deoptimisation when assumptions break.`],
["Architect's view", `- Pick the GC by SLO: throughput batch → Parallel; general services → G1; latency-critical, large heaps → Generational ZGC.
- **Containers**: modern JVMs are container-aware. Set «-XX:MaxRAMPercentage=70-75» instead of fixed -Xmx, and leave headroom for metaspace, thread stacks, direct buffers and native memory — OOMKilled pods are often *native* memory, not heap.
- Startup/footprint: CDS and AOT cache (Java 24+), smaller heaps, or GraalVM native image for serverless.
- Observability: GC logs («-Xlog:gc*»), JFR always-on in production, heap dumps on OOM («-XX:+HeapDumpOnOutOfMemoryError»), «jcmd» for diagnostics, metrics via Micrometer.
- Most "GC problems" are allocation problems — reduce garbage (avoid needless boxing, copies, string building) before tuning flags.`],
["Pitfalls & best practices", `- Memory leaks in Java = objects unintentionally *reachable*: static maps/caches without eviction, listeners never removed, ThreadLocals in pools, classloader leaks on redeploy.
- «System.gc()» and finalizers (deprecated for removal) are not resource management — use try-with-resources and «Cleaner».
- Huge objects in G1 (≥ half a region) are humongous — can cause premature full GCs.
- Don't copy GC flags from blogs; change one thing at a time and measure.`]
],
te: [
["ఇది ఏమిటి?", `JVM classes ని load చేస్తుంది, memory ని నిర్వహిస్తుంది, bytecode ని నడిపి optimize చేస్తుంది, garbage ని తొలగిస్తుంది. Memory భాగాలు:
- **Heap** — అన్ని objects; GC నిర్వహిస్తుంది («-Xmx»).
- **Thread stack** — ప్రతి thread కి వేరుగా; method frames, local variables.
- **Metaspace** — class వివరాలు (native memory; Java 8 లో PermGen స్థానంలో వచ్చింది).
- **Code cache** — JIT compile చేసిన native code.`],
["ఏ సమస్యను పరిష్కరిస్తుంది?", `Memory ని మనమే free చేయాల్సిన పని లేదు — dangling pointers, double free bugs ఉండవు. JIT వల్ల native కి దగ్గర వేగం. JVM అర్థం చేసుకుంటేనే memory leaks, GC pauses, Kubernetes లో pod చనిపోవడం లాంటి సమస్యలు debug చేయగలం.`],
["లోపల ఎలా పనిచేస్తుంది?", `- **Class loading**: Bootstrap → Platform → Application loader; ముందు parent ని అడుగుతుంది (parent delegation). Load → link (verify, prepare, resolve) → initialize.
- కొత్త objects young generation లో చాలా చౌకగా allocate అవుతాయి (TLAB).
- చాలా objects త్వరగా చనిపోతాయి — అందుకే **generational** GC: బతికినవి Eden → Survivor → Old కి వెళ్తాయి.
- GC **GC roots** (stacks, static fields) నుంచి చేరగలిగే objects ని బతికిస్తుంది; చేరలేనివి garbage.
- Collectors: G1 (Java 9 నుంచి default), ZGC (మిల్లీసెకండ్ కంటే తక్కువ pauses), Parallel (batch jobs కి).
- JIT: interpreter → C1 → C2; inlining, escape analysis.`],
["ఆర్కిటెక్ట్ దృష్టిలో", `- SLO ఆధారంగా GC ఎంచుకోండి: batch → Parallel, సాధారణ services → G1, తక్కువ latency → ZGC.
- **Containers**: «-XX:MaxRAMPercentage=75» వాడండి; metaspace, thread stacks, direct buffers కి కూడా స్థలం వదలండి — pod OOMKilled కావడానికి తరచుగా native memory కారణం.
- Production లో GC logs, JFR, OOM పై heap dump తప్పనిసరి.
- చాలా "GC సమస్యలు" నిజానికి ఎక్కువ allocation సమస్యలు — flags మార్చే ముందు garbage తగ్గించండి.`],
["జాగ్రత్తలు & బెస్ట్ ప్రాక్టీసులు", `- Java లో memory leak = అనవసరంగా reachable గా ఉన్న objects: eviction లేని static caches, తీసేయని listeners, pool లో ThreadLocals.
- «System.gc()», finalizers పై ఆధారపడకండి.
- Blogs నుంచి GC flags copy చేయకండి — కొలిచి ఒక్కొక్కటిగా మార్చండి.`]
],
ex: [
["Reachability and a classic leak", `class SessionRegistry {
    // LEAK: grows forever, entries stay reachable from a static root
    private static final Map<String, Session> SESSIONS = new HashMap<>();
    static void login(String id, Session s) { SESSIONS.put(id, s); }
    // missing: logout()/expiry -> old sessions never become garbage
}

// Fix options:
//  - explicit removal on logout + scheduled expiry
//  - a bounded cache with TTL (Caffeine: expireAfterAccess, maximumSize)
//  - WeakHashMap only when the KEY's lifecycle defines the entry's lifecycle`, `GC can't collect anything reachable from a static field — "leak" in Java means "unintended reachability".`],
["Useful production JVM flags (container service)", `java \\
  -XX:MaxRAMPercentage=75 \\
  -XX:+UseG1GC -XX:MaxGCPauseMillis=200 \\
  -Xlog:gc*:file=/logs/gc.log:time,uptime:filecount=5,filesize=20m \\
  -XX:+HeapDumpOnOutOfMemoryError -XX:HeapDumpPath=/dumps \\
  -XX:StartFlightRecording=disk=true,maxage=6h,settings=default \\
  -jar app.jar

# Latency-critical alternative:  -XX:+UseZGC   (generational by default from JDK 23)`, null],
["Diagnosing with jcmd", `jcmd <pid> VM.flags                 # effective flags
jcmd <pid> GC.heap_info              # heap usage per region/generation
jcmd <pid> Thread.print              # thread dump (deadlocks, blocked threads)
jcmd <pid> GC.class_histogram        # which classes use the most heap
jcmd <pid> GC.heap_dump /tmp/h.hprof # analyse in Eclipse MAT / VisualVM
jcmd <pid> VM.native_memory summary  # needs -XX:NativeMemoryTracking=summary
jcmd <pid> JFR.dump filename=rec.jfr # open in JDK Mission Control`, null],
["Class loader delegation", `ClassLoader app = Thread.currentThread().getContextClassLoader();
System.out.println(app);                       // jdk.internal.loader.ClassLoaders$AppClassLoader
System.out.println(app.getParent());           // PlatformClassLoader
System.out.println(app.getParent().getParent()); // null -> Bootstrap (native)
System.out.println(String.class.getClassLoader()); // null (bootstrap loaded)`, null]
],
qa: [
["Explain JVM memory areas.", `Heap (objects, shared, GC-managed, split into generations/regions); per-thread stacks (frames: locals, operand stack, return address); PC register per thread; native method stacks; Metaspace (class metadata in native memory, grows dynamically, cap with «MaxMetaspaceSize»); code cache (JIT output). Plus off-heap direct buffers and other native memory.`],
["Stack vs heap?", `Stack: per thread, stores frames with primitives and references, LIFO, automatically freed on return, small, overflow → StackOverflowError. Heap: shared by all threads, stores objects, managed by GC, large, exhaustion → OutOfMemoryError: Java heap space.`],
["How does garbage collection decide what to collect?", `By reachability, not reference counting: starting from GC roots (thread stacks' locals, static fields, JNI references, monitors), it marks all reachable objects; everything else is garbage, even cyclic structures. Generational collectors collect the young generation often (cheap — most objects are dead) and old generation rarely.`],
["Compare G1 and ZGC.", `G1: region-based, mostly-concurrent marking, stop-the-world evacuation pauses targeted by MaxGCPauseMillis (typically tens to a couple hundred ms), good balance of throughput/latency — default. ZGC: concurrent marking *and* relocation using load barriers and coloured pointers, pauses typically < 1 ms independent of heap size (up to multi-TB), slightly more CPU/memory overhead; generational mode (21+, default in 23+) improves throughput.`],
["What is a memory leak in Java and how do you find one?", `Objects that are no longer needed but still reachable, so heap grows until OOM. Symptoms: rising old-gen after each full GC, frequent GCs. Diagnose: GC logs trend, heap dumps at two points compared in Eclipse MAT (dominator tree, leak suspects, paths to GC roots), class histograms. Common causes: unbounded caches, static collections, listeners, ThreadLocals in thread pools, classloader leaks.`],
["Explain class loading and parent delegation. Why delegate?", `A loader first asks its parent; only if the parent can't find the class does it load it. Ensures core classes (java.lang.String) are always loaded by the bootstrap loader — preventing spoofing and duplicate class identities. A class's identity is (name + defining loader), so the same class loaded by two loaders gives ClassCastException between them — the source of many app-server bugs.`],
["Why do Java pods get OOMKilled even when the heap is fine?", `Container memory = heap + metaspace + thread stacks (×threads) + code cache + direct/NIO buffers + GC structures + native libraries. If -Xmx is close to the container limit, the total exceeds it and the kernel kills the process (no Java OOM). Fix: MaxRAMPercentage ~70–75%, Native Memory Tracking to measure, cap direct memory and thread counts.`],
["What is escape analysis?", `A JIT optimisation that determines whether an object escapes the method/thread. If not, the JIT can scalar-replace it (no heap allocation — fields become registers/locals) and eliminate locks on it. That's why short-lived small objects are often nearly free.`]
]
},

equals: {
title: "equals, hashCode and toString",
en: [
["What it is", `«Object» defines identity-based defaults: «equals» is «==», «hashCode» is an identity hash, «toString» is «ClassName@hex». Value-like classes override them to express **logical equality**. The contract:
- equals is **reflexive, symmetric, transitive, consistent**, and «x.equals(null)» is false.
- If «a.equals(b)» then «a.hashCode() == b.hashCode()». (Not the reverse — collisions are allowed.)
- hashCode must stay the same while the fields used in equals don't change.`],
["The problem it solves", `Hash-based collections (HashMap, HashSet, ConcurrentHashMap) find entries by hashCode first, then confirm with equals. Without correct overrides, two "same" customers become two keys, caches miss, and de-duplication fails silently.`],
["How it works internally", `- HashMap computes the bucket from hashCode; if two equal objects have different hashes they land in different buckets and «equals» is never even called.
- Identity hashCode is generated lazily and stored in the object header.
- «Objects.hash(...)» is convenient but allocates a varargs array; hand-written «31 * h + field» is faster in hot paths.
- **Records** generate equals/hashCode/toString from all components automatically.
- «instanceof»-based equals allows subclasses to be equal to parents (can break symmetry); «getClass() ==» is stricter.`],
["Architect's view", `- **Entities vs value objects** (DDD): value objects (Money, Address, DateRange) compare by all fields → make them records. Entities (Customer, Order) compare by stable identity (ID) — never by mutable fields.
- JPA/Hibernate entities: generated IDs are null before persist, so ID-based equals must handle that (use a business key or a UUID assigned at creation; keep hashCode constant).
- Don't put sensitive data (passwords, tokens, PII) into toString — it ends up in logs.
- Keep equality semantics consistent with «compareTo» if the type is used in TreeSet/TreeMap.`],
["Pitfalls & best practices", `- Overriding equals but not hashCode → broken HashSet/HashMap.
- Using mutable fields in hashCode for objects stored in hash collections.
- Wrong signature «equals(MyType o)» overloads instead of overriding — always use «@Override» and «Object» parameter.
- Comparing floats/doubles in equals: use «Double.compare».
- BigDecimal: «equals» considers scale (2.0 ≠ 2.00); use «compareTo» for numeric equality.`]
],
te: [
["ఇది ఏమిటి?", `«Object» లో default గా «equals» అంటే «==» (ఒకే object అయితేనే true). విలువ ఆధారంగా పోల్చాల్సిన classes ఇవి override చేస్తాయి. ముఖ్య నియమం: **రెండు objects equals అయితే వాటి hashCode తప్పకుండా సమానం** కావాలి. (వ్యతిరేకం అవసరం లేదు — collisions అనుమతి.)`],
["ఏ సమస్యను పరిష్కరిస్తుంది?", `HashMap, HashSet ముందు hashCode తో bucket కనుక్కొని తర్వాత equals తో నిర్ధారిస్తాయి. సరిగా override చేయకపోతే ఒకే customer రెండు keys అవుతారు, cache miss అవుతుంది, duplicates తొలగవు.`],
["లోపల ఎలా పనిచేస్తుంది?", `- HashMap hashCode తో bucket ఎంచుకుంటుంది. రెండు equal objects కి hash వేరైతే వేరే buckets లోకి వెళ్తాయి — equals అసలు పిలవబడదు.
- **Records** equals/hashCode/toString ని అన్ని fields నుంచి ఆటోమేటిక్ గా తయారుచేస్తాయి.
- «instanceof» తో equals subclasses ని అనుమతిస్తుంది; «getClass()» కఠినమైనది.`],
["ఆర్కిటెక్ట్ దృష్టిలో", `- **Value objects** (Money, Address) — అన్ని fields తో పోల్చండి → records గా చేయండి.
- **Entities** (Customer, Order) — స్థిరమైన ID తో మాత్రమే పోల్చండి, మారే fields తో కాదు.
- JPA entities లో persist ముందు ID null — దాన్ని జాగ్రత్తగా handle చేయాలి.
- toString లో passwords, tokens, PII పెట్టకండి — logs లోకి వెళ్తాయి.`],
["జాగ్రత్తలు & బెస్ట్ ప్రాక్టీసులు", `- equals override చేసి hashCode మర్చిపోవడం — అతి సాధారణ bug.
- «equals(MyType o)» అని రాస్తే override కాదు, overload అవుతుంది — «@Override» వాడండి.
- BigDecimal లో 2.0 మరియు 2.00 equals కాదు — «compareTo» వాడండి.`]
],
ex: [
["Correct manual implementation (entity by id)", `public final class Customer {
    private final UUID id;          // stable identity
    private String name;            // mutable, NOT part of equality

    @Override public boolean equals(Object o) {
        if (this == o) return true;
        if (!(o instanceof Customer other)) return false;
        return id.equals(other.id);
    }
    @Override public int hashCode() { return id.hashCode(); }
    @Override public String toString() { return "Customer[id=" + id + "]"; } // no PII
}`, null],
["Value object as a record", `record Money(BigDecimal amount, Currency currency) {
    Money {
        amount = amount.setScale(2, RoundingMode.HALF_EVEN);   // normalise -> equal scale
        Objects.requireNonNull(currency);
    }
}
Set<Money> set = new HashSet<>();
set.add(new Money(new BigDecimal("10"),   Currency.getInstance("INR")));
set.add(new Money(new BigDecimal("10.00"), Currency.getInstance("INR")));
System.out.println(set.size());   // 1 — normalised scale makes them equal`, `Without normalising, BigDecimal("10").equals(BigDecimal("10.00")) is false.`],
["What happens when hashCode is missing", `class Point { final int x, y; Point(int x,int y){this.x=x;this.y=y;}
    @Override public boolean equals(Object o){ return o instanceof Point p && p.x==x && p.y==y; } }
    // hashCode NOT overridden

Set<Point> pts = new HashSet<>();
pts.add(new Point(1, 2));
System.out.println(pts.contains(new Point(1, 2)));  // false (different identity hashes)
pts.add(new Point(1, 2));
System.out.println(pts.size());                     // 2 — duplicates!`, null]
],
qa: [
["Why must equals and hashCode be overridden together?", `Hash collections locate candidates by hashCode before calling equals. If equal objects have different hash codes they go to different buckets, so lookups fail and duplicates appear. The contract: equal objects must have equal hash codes.`],
["Can two unequal objects have the same hashCode?", `Yes — that's a collision and is legal; HashMap handles it by chaining/treeifying and comparing with equals. Too many collisions degrade performance (O(n) or O(log n) per bucket), so a good hash spreads values well.`],
["instanceof vs getClass() in equals?", `«getClass()» means only exact same class instances can be equal — safe symmetry with subclasses but breaks substitutability (a Hibernate proxy subclass won't equal its entity). «instanceof» supports subclasses/proxies but symmetric/transitive equality breaks if subclasses add state to equality. Common guidance: make value classes final (or records) and use instanceof.`],
["How should JPA entities implement equals/hashCode?", `Don't include all fields or lazy associations. Options: a natural business key that's immutable; a UUID assigned at construction; or generated ID with «getClass»-aware equals that treats null IDs as unequal and a **constant hashCode** (e.g. «getClass().hashCode()») so the hash doesn't change after persist.`],
["What does a record give you for equality?", `Component-wise equals (using «equals» for references and type-appropriate comparison for primitives, e.g. «Float.compare»), a hashCode combining all components, and a toString listing them. You can override them, but if you need different equality semantics a record may be the wrong choice.`],
["Why is BigDecimal equality tricky?", `«equals» compares unscaled value **and** scale, so 2.0 and 2.00 are unequal, and HashSet can hold both. «compareTo» compares numeric value only (returns 0). TreeSet uses compareTo, HashSet uses equals — so the same data behaves differently in the two sets. Normalise scale or use compareTo deliberately.`]
]
},

annotations: {
title: "Annotations and reflection",
en: [
["What it is", `**Annotations** are structured metadata attached to declarations (and since Java 8, type uses). Meta-annotations control them: «@Retention» (SOURCE, CLASS, RUNTIME), «@Target» (TYPE, METHOD, FIELD, PARAMETER, TYPE_USE…), «@Inherited», «@Repeatable», «@Documented».
**Reflection** («java.lang.reflect», «Class», «Method», «Field», «Constructor», «MethodHandles») lets code inspect and invoke types and members at runtime.`],
["The problem it solves", `Frameworks need to know *what you mean* without you writing glue code: Spring finds «@Component» classes and injects dependencies, JPA maps «@Entity» fields to columns, Jackson serialises fields, JUnit runs «@Test» methods, Bean Validation enforces «@NotNull». Annotations are the declarative configuration; reflection (or annotation processors) is the engine.`],
["How it works internally", `- RUNTIME annotations are stored in the class file and exposed as dynamic proxy instances via reflection («getAnnotation»).
- SOURCE annotations («@Override», Lombok) are seen only by the compiler/**annotation processors** (JSR 269), which can generate new source code at compile time — e.g. MapStruct, Dagger, Micronaut, Immutables.
- Reflection performs access checks; «setAccessible(true)» bypasses them but is blocked by **strong encapsulation** for JDK internals (Java 16/17) unless the module «opens» the package.
- «MethodHandle»/«VarHandle» are faster, JIT-friendly alternatives; since Java 18 core reflection itself is implemented with method handles.`],
["Architect's view", `- Two framework strategies: **runtime reflection** (Spring, Hibernate: flexible, slower startup, more memory) vs **compile-time processing** (Micronaut, Quarkus build-time, Dagger, MapStruct: fast startup, native-image friendly, errors at build time). For serverless/native images, prefer compile-time approaches.
- Custom annotations are great for cross-cutting concerns («@Audited», «@RateLimited», «@Idempotent») interpreted by an aspect/interceptor — but too much "annotation magic" makes behaviour invisible. Keep them few and documented.
- Reflection-heavy code breaks under refactoring (string names), obfuscation and GraalVM native image (needs reachability metadata).
- In modular apps, packages accessed reflectively by frameworks must be «opens»-ed.`],
["Pitfalls & best practices", `- Forgetting «@Retention(RUNTIME)» → «isAnnotationPresent» returns false.
- Reflection in hot paths: cache «Method» objects or use MethodHandles.
- «@Inherited» only works for class annotations, not interfaces or methods.
- Don't use reflection to break encapsulation of your own code — design an API instead.`]
],
te: [
["ఇది ఏమిటి?", `**Annotations** అంటే కోడ్ పై జత చేసే metadata (సమాచారం) — «@Override», «@Entity», «@Test». «@Retention» ఆ annotation ఎంతకాలం ఉంటుందో (SOURCE, CLASS, RUNTIME), «@Target» ఎక్కడ వాడవచ్చో చెబుతాయి.
**Reflection** అంటే runtime లో classes, methods, fields ని పరిశీలించి పిలవగలగడం.`],
["ఏ సమస్యను పరిష్కరిస్తుంది?", `Frameworks మన ఉద్దేశ్యం తెలుసుకోవడానికి glue code అవసరం లేదు: Spring «@Component» classes ని వెతికి inject చేస్తుంది, JPA «@Entity» ని table కి map చేస్తుంది, JUnit «@Test» methods నడుపుతుంది. Annotations = declarative configuration; reflection = దాన్ని నడిపే engine.`],
["లోపల ఎలా పనిచేస్తుంది?", `- RUNTIME annotations class file లో ఉంటాయి; reflection ద్వారా చదవవచ్చు.
- SOURCE annotations ని compiler మరియు **annotation processors** మాత్రమే చూస్తాయి — ఇవి compile సమయంలో కొత్త కోడ్ తయారు చేయగలవు (Lombok, MapStruct).
- «setAccessible(true)» private members ని తెరుస్తుంది, కానీ Java 16/17 నుంచి JDK internals కి strong encapsulation వల్ల కుదరదు.
- «MethodHandle» వేగవంతమైన ప్రత్యామ్నాయం.`],
["ఆర్కిటెక్ట్ దృష్టిలో", `- రెండు విధానాలు: **runtime reflection** (Spring, Hibernate — flexible, కానీ startup నెమ్మది) vs **compile-time processing** (Micronaut, Quarkus, MapStruct — వేగమైన startup, native image కి అనుకూలం).
- «@Audited», «@RateLimited» లాంటి custom annotations cross-cutting concerns కి మంచివి — కానీ ఎక్కువ "magic" ఉంటే behaviour కనిపించదు.
- Reflection కోడ్ refactoring, GraalVM native image లో విరిగిపోవచ్చు.`],
["జాగ్రత్తలు & బెస్ట్ ప్రాక్టీసులు", `- «@Retention(RUNTIME)» మర్చిపోతే reflection కి annotation కనిపించదు.
- Hot paths లో reflection వాడితే «Method» objects ని cache చేయండి.
- మీ సొంత కోడ్ encapsulation ని reflection తో విరగ్గొట్టకండి.`]
],
ex: [
["Custom runtime annotation + reflective processing", `@Retention(RetentionPolicy.RUNTIME)
@Target(ElementType.FIELD)
@interface NotBlank { String message() default "must not be blank"; }

record SignUp(@NotBlank String email, @NotBlank String name) {}

static List<String> validate(Object bean) throws IllegalAccessException {
    List<String> errors = new ArrayList<>();
    for (Field f : bean.getClass().getDeclaredFields()) {
        NotBlank rule = f.getAnnotation(NotBlank.class);
        if (rule == null) continue;
        f.setAccessible(true);
        Object v = f.get(bean);
        if (v == null || v.toString().isBlank()) errors.add(f.getName() + " " + rule.message());
    }
    return errors;
}
System.out.println(validate(new SignUp("", "Asha"))); // [email must not be blank]`, `This is a miniature of how Bean Validation (Hibernate Validator) works.`],
["Annotation-driven cross-cutting concern with a dynamic proxy", `@Retention(RetentionPolicy.RUNTIME) @Target(ElementType.METHOD)
@interface Timed {}

interface PaymentService { @Timed void pay(String id); }

static <T> T timed(T target, Class<T> type) {
    return type.cast(Proxy.newProxyInstance(type.getClassLoader(), new Class<?>[]{type},
        (proxy, method, args) -> {
            if (!method.isAnnotationPresent(Timed.class)) return method.invoke(target, args);
            long start = System.nanoTime();
            try { return method.invoke(target, args); }
            finally { System.out.printf("%s took %d µs%n", method.getName(), (System.nanoTime()-start)/1000); }
        }));
}`, `Spring AOP does essentially this (JDK proxies for interfaces, CGLIB/ByteBuddy subclasses otherwise).`],
["MethodHandle — faster reflective call", `MethodHandle length = MethodHandles.lookup()
    .findVirtual(String.class, "length", MethodType.methodType(int.class));
int n = (int) length.invokeExact("architect");
System.out.println(n);   // 9`, null]
],
qa: [
["Explain annotation retention policies.", `SOURCE: discarded by the compiler (e.g. @Override, @SuppressWarnings, Lombok) — visible only to annotation processors. CLASS (default): stored in the class file but not visible via reflection (useful for bytecode tools). RUNTIME: stored and readable via reflection — what Spring/JPA/JUnit need.`],
["What is reflection and what are its costs?", `Runtime inspection and invocation of classes/members. Costs: slower than direct calls (mitigated by caching and method-handle implementation), bypasses compile-time checks (errors at runtime), breaks encapsulation, hinders refactoring and native-image/AOT compilation, and can be blocked by module encapsulation.`],
["How do frameworks like Spring use annotations?", `At startup Spring scans the classpath for stereotype annotations (@Component, @Service), builds bean definitions, resolves dependencies via constructor/@Autowired, and wraps beans in proxies for @Transactional, @Async, @Cacheable. Spring Boot 3 also supports AOT processing to precompute this for faster startup and native images.`],
["What is an annotation processor?", `A compiler plugin (javax.annotation.processing.Processor) that runs during javac, reads annotations from source and can generate new source files or report errors. Examples: MapStruct (mappers), Dagger (DI graph), Lombok (modifies AST — non-standard), Immutables, record builders. Gives compile-time safety and zero runtime reflection.`],
["Why did setAccessible(true) on JDK internals start failing?", `Java 9 modules encapsulate internal packages; Java 16 made illegal reflective access deny-by-default and Java 17 removed the «--illegal-access» escape hatch (JEP 403). Use supported APIs, or «--add-opens» as a temporary, explicit workaround.`],
["What is @Repeatable?", `Java 8 allows the same annotation multiple times on an element when it's meta-annotated with «@Repeatable(Container.class)». The compiler wraps the repetitions into the container annotation; read with «getAnnotationsByType».`]
]
}

});
