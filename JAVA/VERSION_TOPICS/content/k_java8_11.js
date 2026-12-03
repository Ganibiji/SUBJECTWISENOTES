// Knowledge base: Java 8 – 9 features
window.K = window.K || {};
Object.assign(K, {

methodref: {
title: "Method references (Java 8)",
en: [
["What it is", `A method reference is a shorthand lambda that simply calls an existing method. Four kinds:
- **Static**: «Integer::parseInt» ≡ «s -> Integer.parseInt(s)»
- **Bound instance** (specific object): «System.out::println», «validator::isValid»
- **Unbound instance** (arbitrary object of a type): «String::toUpperCase» ≡ «s -> s.toUpperCase()»
- **Constructor**: «ArrayList::new», «int[]::new»`],
["The problem it solves", `Many lambdas just forward their arguments to a method. Method references remove the noise, name the operation directly, and make pipelines read like a sentence: «orders.stream().map(Order::total).filter(Objects::nonNull)».`],
["How it works internally", `Compiled exactly like lambdas — an «invokedynamic» call site linked via LambdaMetafactory, but pointing directly at the target method (no synthetic method body needed). A **bound** reference evaluates its receiver once, when the reference is created («obj::m» throws NPE immediately if obj is null), while the equivalent lambda «() -> obj.m()» evaluates «obj» on each call.`],
["Architect's view", `Method references push you to extract named, testable methods instead of multi-line lambdas — better stack traces and reuse. Combined with comparator factories («Comparator.comparing(Employee::dept).thenComparing(Employee::salary)») they produce self-documenting code. Prefer them when they're clearer; use a lambda when you need to adapt arguments or the reference becomes ambiguous.`],
["Pitfalls & best practices", `- Overloaded methods can make a reference ambiguous (e.g. «Integer::toString» matches both static «toString(int)» and instance «toString()»).
- Bound reference evaluation timing differs from a lambda (receiver captured once).
- Don't force it: «x -> x.getA().getB()» can't be one method reference.`]
],
te: [
["ఇది ఏమిటి?", `Method reference అంటే ఇప్పటికే ఉన్న method ని పిలిచే lambda కి చిన్న రూపం. నాలుగు రకాలు:
- Static: «Integer::parseInt»
- ఒక నిర్దిష్ట object పై: «System.out::println»
- ఆ type లోని ఏ object పైనైనా: «String::toUpperCase»
- Constructor: «ArrayList::new»`],
["ఏ సమస్యను పరిష్కరిస్తుంది?", `చాలా lambdas కేవలం arguments ని ఒక method కి పంపిస్తాయి. Method reference ఆ శబ్దాన్ని తీసేసి, పని పేరునే నేరుగా చూపిస్తుంది — pipeline ఒక వాక్యంలా చదవగలుగుతాం.`],
["లోపల ఎలా పనిచేస్తుంది?", `Lambda లాగానే invokedynamic తో compile అవుతుంది. «obj::m» లో obj ని reference తయారయ్యే సమయంలోనే ఒకసారి evaluate చేస్తుంది — obj null అయితే వెంటనే NPE.`],
["ఆర్కిటెక్ట్ దృష్టిలో", `పెద్ద lambdas బదులు పేరున్న methods తయారు చేసి method references వాడటం వల్ల కోడ్ చదవడం, test చేయడం, stack traces అర్థం చేసుకోవడం సులభం. «Comparator.comparing(Employee::dept)» లాంటి కోడ్ తనను తానే వివరిస్తుంది.`],
["జాగ్రత్తలు & బెస్ట్ ప్రాక్టీసులు", `- Overloaded methods తో ambiguity రావచ్చు.
- అవసరం లేని చోట బలవంతంగా వాడకండి — lambda స్పష్టంగా ఉంటే అదే మేలు.`]
],
ex: [
["All four kinds", `Function<String, Integer> parse = Integer::parseInt;          // static
Consumer<String> print = System.out::println;                  // bound instance
Function<String, String> upper = String::toUpperCase;          // unbound instance
Supplier<List<String>> newList = ArrayList::new;               // constructor
IntFunction<int[]> newArray = int[]::new;                      // array constructor

List<String> ids = List.of("3", "1", "2");
List<Integer> sorted = ids.stream().map(Integer::parseInt).sorted().toList();
sorted.forEach(System.out::println);`, null],
["Comparator chains", `record Employee(String dept, String name, int salary) {}
employees.sort(Comparator.comparing(Employee::dept)
                         .thenComparing(Employee::salary, Comparator.reverseOrder())
                         .thenComparing(Employee::name));`, null],
["Bound reference evaluates receiver early", `String s = null;
Supplier<Integer> lambda = () -> s.length();   // fine until called
// Supplier<Integer> ref = s::length;          // NPE right here, at creation`, null]
],
qa: [
["What are the types of method references?", `Static («Math::abs»), bound instance on a particular object («logger::info»), unbound instance on an arbitrary object of a type («String::length» — first parameter becomes the receiver), and constructor/array constructor («User::new», «String[]::new»).`],
["When is a lambda better than a method reference?", `When arguments must be adapted, reordered or combined, when you chain several calls, when the reference is ambiguous because of overloads, or when the lambda is actually clearer to the reader.`],
["Difference between String::length used as Function and as Supplier?", `As «Function<String,Integer>» it's unbound: the String is supplied as the argument. To make a Supplier you need a bound receiver: «"abc"::length».`],
["Does a method reference create a new object each time?", `Non-capturing references (static, unbound, constructor) are typically cached singletons. Bound references capture the receiver, so each evaluation creates a new instance (cheap, and often removed by escape analysis).`]
]
},

optional: {
title: "Optional (Java 8+)",
en: [
["What it is", `«Optional<T>» is a container that holds either a value or nothing. It's designed as a **return type** that forces callers to deal with absence explicitly: «findById(id)» returns «Optional<User>» instead of null. API: «isPresent/isEmpty», «orElse», «orElseGet», «orElseThrow», «map», «flatMap», «filter», «ifPresentOrElse» (9), «or» (9), «stream» (9). Primitive versions: «OptionalInt», «OptionalLong», «OptionalDouble».`],
["The problem it solves", `Null returns are invisible in signatures, so callers forget to check and NullPointerExceptions appear far away from the cause. Optional makes "might be missing" part of the type and offers a fluent way to transform or default the value.`],
["How it works internally", `It's a simple final, immutable, value-based class with one field. «Optional.empty()» is a singleton. «map» returns empty when the value is absent or when the mapper returns null. Being value-based means you must not use identity operations («==», synchronization) on it. It is not Serializable on purpose.`],
["Architect's view", `- Use Optional **only for return values** where absence is a normal outcome (lookups, parsing).
- Don't use it for fields, method parameters, collections elements or DTOs (JSON) — it adds allocation and awkwardness; use null with clear contracts/annotations, overloads, or default values.
- Never return «Optional<List<T>>» — return an empty list.
- In hot paths it allocates; JIT escape analysis usually removes it, but don't wrap every getter.
- Model "not found" at the service boundary: repository returns Optional, service decides «orElseThrow(() -> new OrderNotFound(id))».`],
["Pitfalls & best practices", `- «optional.get()» without checking is just a different NPE («NoSuchElementException»). Prefer «orElseThrow()».
- «orElse(expensive())» always evaluates the argument; use «orElseGet(() -> expensive())».
- Never return null from a method declared to return Optional.
- «Optional.of(null)» throws; use «ofNullable» for maybe-null inputs.`]
],
te: [
["ఇది ఏమిటి?", `«Optional<T>» అంటే ఒక విలువ ఉండొచ్చు లేదా లేకపోవచ్చు అని చెప్పే container. ముఖ్యంగా **return type** గా వాడటానికి: «findById(id)» null బదులు «Optional<User>» ఇస్తుంది. «orElse», «orElseThrow», «map», «filter», «ifPresentOrElse» లాంటి methods ఉంటాయి.`],
["ఏ సమస్యను పరిష్కరిస్తుంది?", `null return signature లో కనిపించదు — caller check చేయడం మర్చిపోతాడు, NPE ఎక్కడో దూరంగా వస్తుంది. Optional "విలువ లేకపోవచ్చు" అనే విషయాన్ని type లోనే చూపిస్తుంది.`],
["లోపల ఎలా పనిచేస్తుంది?", `ఒకే field ఉన్న చిన్న immutable class. «Optional.empty()» ఒకే singleton. «map» లో విలువ లేకపోయినా, mapper null ఇచ్చినా empty వస్తుంది. Value-based class కాబట్టి «==» తో పోల్చకూడదు.`],
["ఆర్కిటెక్ట్ దృష్టిలో", `- Optional ని **return values కి మాత్రమే** వాడండి.
- Fields, parameters, DTOs, collections లో వాడకండి.
- «Optional<List<T>>» బదులు ఖాళీ list ఇవ్వండి.
- Repository Optional ఇస్తుంది; service «orElseThrow(() -> new OrderNotFound(id))» తో నిర్ణయిస్తుంది.`],
["జాగ్రత్తలు & బెస్ట్ ప్రాక్టీసులు", `- check చేయకుండా «get()» వాడకండి — «orElseThrow()» మేలు.
- «orElse(expensive())» ఎప్పుడూ నడుస్తుంది; «orElseGet» lazy.
- Optional return చేసే method నుంచి null ఎప్పుడూ ఇవ్వకండి.`]
],
ex: [
["Repository → service pattern", `interface UserRepository { Optional<User> findByEmail(String email); }

User user = repo.findByEmail(email)
                .orElseThrow(() -> new UserNotFound(email));

String city = repo.findByEmail(email)
                  .map(User::address)          // Optional<Address>
                  .map(Address::city)          // Optional<String>
                  .filter(c -> !c.isBlank())
                  .orElse("Unknown");`, `Each «map» step safely short-circuits when a value is missing — no nested null checks.`],
["orElse vs orElseGet", `String name = Optional.of("cached").orElse(loadFromDb());        // loadFromDb() RUNS anyway
String name2 = Optional.of("cached").orElseGet(() -> loadFromDb()); // not called`, null],
["Java 9+ additions", `Optional<String> primary = Optional.empty();
String v = primary.or(() -> Optional.of("fallback")).get();          // or()  (9)
primary.ifPresentOrElse(System.out::println, () -> System.out.println("none")); // (9)

List<String> present = Stream.of(Optional.of("a"), Optional.<String>empty(), Optional.of("b"))
    .flatMap(Optional::stream)                                        // stream() (9)
    .toList();                                                        // [a, b]`, null]
],
qa: [
["What is Optional and why was it introduced?", `A container that may or may not hold a non-null value, introduced to make "no result" explicit in method return types and reduce NPEs, and to support fluent chaining in stream terminal operations («findFirst», «max»).`],
["orElse vs orElseGet vs orElseThrow?", `orElse(value) — the argument is always evaluated. orElseGet(supplier) — the supplier is invoked only when empty (use for expensive defaults). orElseThrow() / orElseThrow(supplier) — throws NoSuchElementException or a custom exception when empty.`],
["Why shouldn't Optional be used as a field or parameter?", `It's not Serializable, adds allocation and indirection, and as a parameter it forces callers to wrap values and still allows passing null Optional. The language architects designed it for return types only. Use overloads or nullable parameters with clear docs instead.`],
["map vs flatMap on Optional?", `«map» applies a function returning a plain value and wraps it; if the function returns an Optional you get Optional<Optional<T>>. «flatMap» expects a function returning Optional and flattens it.`],
["Is Optional.get() bad?", `It throws NoSuchElementException if empty, so using it without checking just replaces NPE with another exception. Java 10 added «orElseThrow()» as the clearer, preferred equivalent.`]
]
},

defaultmethods: {
title: "Default, static and private interface methods (Java 8/9)",
en: [
["What it is", `- **Default methods** (Java 8): interface methods with a body, inherited by implementers unless overridden.
- **Static interface methods** (Java 8): utility methods that belong to the interface («Comparator.naturalOrder()», «List.of()»).
- **Private interface methods** (Java 9): private (static or instance) helpers to share code among default methods without exposing it.`],
["The problem it solves", `Interface evolution. Java 8 needed to add «forEach», «stream», «removeIf» to «Collection» — but adding an abstract method would break every implementation in the world. Default methods let library authors add behaviour **without breaking binary compatibility**. Static methods remove the need for companion utility classes («Collections» for «Collection»).`],
["How it works internally", `Default methods are invoked with «invokeinterface» and resolved at runtime. Conflict resolution rules:
1. **Class wins** — a method in the class or superclass chain beats any default.
2. **More specific interface wins** — a sub-interface's default beats its parent's.
3. Otherwise the class must override and may choose explicitly: «A.super.method()».
Interfaces still can't have instance fields — defaults can only use other interface methods (state lives in implementers).`],
["Architect's view", `- Use defaults for **convenience methods built on the core abstract methods** (template-method style), and for evolving published APIs.
- Don't turn interfaces into abstract classes with hidden behaviour — a default method that implementers don't know about can violate their invariants (e.g. a synchronized collection whose new default «removeIf» isn't synchronized — exactly what happened with «Collections.synchronizedCollection», which had to override it).
- Static factories on interfaces («PaymentGateway.of(config)») keep implementation classes package-private — good encapsulation.`],
["Pitfalls & best practices", `- Diamond conflicts must be resolved explicitly.
- Defaults can't override «Object» methods (equals/hashCode/toString) — compile error.
- Static interface methods are not inherited by implementing classes (call via interface name).`]
],
te: [
["ఇది ఏమిటి?", `- **Default methods** (Java 8): body ఉన్న interface methods; implement చేసే classes వాటిని ఆటోమేటిక్ గా పొందుతాయి.
- **Static interface methods** (Java 8): interface కి చెందిన utility methods («List.of()»).
- **Private interface methods** (Java 9): default methods మధ్య కోడ్ పంచుకోవడానికి దాచిన helpers.`],
["ఏ సమస్యను పరిష్కరిస్తుంది?", `Interface ని మార్చడం (evolution). Java 8 లో «Collection» కి «stream()», «forEach()» జోడించాలి — abstract method జోడిస్తే ప్రపంచంలోని అన్ని implementations విరిగిపోతాయి. Default methods వల్ల పాత కోడ్ విరగకుండా కొత్త behaviour జోడించవచ్చు.`],
["లోపల ఎలా పనిచేస్తుంది?", `Conflict వస్తే నియమాలు:
1. **Class గెలుస్తుంది** — class లోని method ఏ default కంటే ముందు.
2. **ఎక్కువ specific interface గెలుస్తుంది**.
3. లేకపోతే class override చేసి «A.super.method()» తో ఎంచుకోవాలి.
Interfaces కి ఇప్పటికీ instance fields ఉండవు.`],
["ఆర్కిటెక్ట్ దృష్టిలో", `- Core abstract methods మీద ఆధారపడే convenience methods కి defaults వాడండి.
- Interface ని abstract class లా మార్చకండి — implementers కి తెలియని default వాళ్ళ నియమాలను విరగ్గొట్టవచ్చు.
- Interface పై static factory వాడితే implementation classes ని దాచవచ్చు.`],
["జాగ్రత్తలు & బెస్ట్ ప్రాక్టీసులు", `- Diamond conflict ని స్పష్టంగా పరిష్కరించాలి.
- equals/hashCode/toString ని default గా రాయలేం.`]
],
ex: [
["Evolving an API safely", `public interface Notifier {
    void send(String to, String message);                  // original contract

    // Added in v2 without breaking existing implementations:
    default void sendAll(Collection<String> recipients, String message) {
        recipients.forEach(r -> send(r, format(message)));
    }
    private String format(String m) { return "[ALERT] " + m; }   // Java 9

    static Notifier console() { return (to, m) -> System.out.println(to + ": " + m); }
}
Notifier.console().sendAll(List.of("ops", "dev"), "disk 90%");`, null],
["Diamond resolution", `interface A { default String hello() { return "A"; } }
interface B { default String hello() { return "B"; } }
class C implements A, B {
    @Override public String hello() { return A.super.hello() + B.super.hello(); } // must resolve
}
System.out.println(new C().hello()); // AB`, null]
],
qa: [
["Why were default methods introduced?", `To evolve interfaces (mainly the Collections API for lambdas/streams) without breaking existing implementations — binary and source compatibility.`],
["What happens when a class implements two interfaces with the same default method?", `Compile error unless the class overrides it. Inside the override it can delegate to a specific one with «InterfaceName.super.method()». If one interface extends the other, the more specific default wins automatically.`],
["Abstract class vs interface after Java 8?", `Interfaces still have no instance state or constructors and all members are public (except private methods since 9). Abstract classes can hold state, have constructors, protected members. Use interfaces for contracts/capabilities with optional default behaviour; abstract classes when sharing state and lifecycle.`],
["Can a default method override equals or hashCode?", `No — compile error. Class-wins rule means Object's methods would always take precedence anyway, so allowing it would be misleading.`]
]
},

datetime: {
title: "java.time Date-Time API (Java 8)",
en: [
["What it is", `JSR-310 «java.time» replaced «Date»/«Calendar» with immutable, thread-safe, clearly named types:
- **Instant** — a point on the UTC timeline (machine time).
- **LocalDate / LocalTime / LocalDateTime** — date/time *without* zone (birthdays, store opening hours).
- **ZonedDateTime** — date-time in a region («Asia/Kolkata») with DST rules; **OffsetDateTime** — with fixed offset (+05:30), good for DB/APIs.
- **Duration** (time-based: hours, seconds) vs **Period** (date-based: years, months, days).
- **DateTimeFormatter** (immutable, thread-safe), **Clock** (injectable time source), «TemporalAdjusters» («firstDayOfNextMonth»).`],
["The problem it solves", `«java.util.Date» was mutable (shared instances got changed), not thread-safe («SimpleDateFormat» famously breaks under concurrency), had 0-based months and year-1900 offsets, and mixed instant and calendar concepts. Time-zone bugs were endemic.`],
["How it works internally", `All types are immutable value-based classes — every «plusDays» returns a new object. Time-zone rules come from the bundled IANA tz database (updated with JDK updates). Formatters are pre-compiled patterns safe to share as constants. «Clock» abstracts «now()», so tests can use «Clock.fixed(...)».`],
["Architect's view", `- **Store and transmit instants in UTC** («Instant» / «timestamptz» / ISO-8601 with offset). Convert to a user's zone only at the presentation edge.
- Use «LocalDate» for business dates without time (due date, DOB) — converting them through time zones causes "off by one day" bugs.
- Future events scheduled in local time (a meeting at 10:00 IST next year) should store **local date-time + zone ID**, not an instant, because zone rules can change.
- Inject a «Clock» into services — deterministic tests for expiries, SLAs, billing cycles.
- JSON: ISO-8601 strings (Jackson JavaTimeModule), never epoch numbers without documented units.`],
["Pitfalls & best practices", `- «LocalDateTime.now()» uses the server's default zone — on cloud servers usually UTC; don't assume IST.
- «Duration.ofDays(1)» is exactly 24h; «Period.ofDays(1)» respects DST (23 or 25 hours).
- Pattern letters: «yyyy» (year-of-era) vs «YYYY» (week-based year — wrong at year boundaries!), «MM» month vs «mm» minute.
- Converting legacy: «date.toInstant()», «Date.from(instant)».`]
],
te: [
["ఇది ఏమిటి?", `Java 8 లో వచ్చిన «java.time» పాత «Date»/«Calendar» స్థానంలో వచ్చింది. అన్నీ immutable, thread-safe:
- **Instant** — UTC timeline పై ఒక క్షణం.
- **LocalDate / LocalDateTime** — zone లేని తేదీ/సమయం (పుట్టినరోజు).
- **ZonedDateTime** — zone («Asia/Kolkata») తో; DST నియమాలు తెలుసు.
- **Duration** (గంటలు, సెకన్లు) vs **Period** (సంవత్సరాలు, నెలలు, రోజులు).
- **DateTimeFormatter**, **Clock**.`],
["ఏ సమస్యను పరిష్కరిస్తుంది?", `పాత «Date» mutable, «SimpleDateFormat» threads మధ్య విరిగిపోయేది, నెలలు 0 నుంచి మొదలయ్యేవి — చాలా time zone bugs. కొత్త API ఇవన్నీ సరిచేసింది.`],
["లోపల ఎలా పనిచేస్తుంది?", `అన్నీ immutable — «plusDays» కొత్త object ఇస్తుంది. Time zone నియమాలు JDK లోని IANA database నుంచి. Formatters ని constants గా పంచుకోవచ్చు. «Clock» వల్ల tests లో సమయాన్ని స్థిరం చేయవచ్చు.`],
["ఆర్కిటెక్ట్ దృష్టిలో", `- Database, APIs లో సమయాన్ని **UTC Instant** గా దాచండి; user కి చూపించేటప్పుడే zone కి మార్చండి.
- Due date, DOB లాంటివి «LocalDate» — zones గుండా మారిస్తే "ఒక రోజు తేడా" bugs.
- భవిష్యత్ meetings కి local date-time + zone ID దాచండి.
- Services లోకి «Clock» inject చేయండి — tests నిర్ధారితంగా ఉంటాయి.`],
["జాగ్రత్తలు & బెస్ట్ ప్రాక్టీసులు", `- Cloud server లో default zone సాధారణంగా UTC — IST అనుకోకండి.
- Pattern లో «yyyy» సరైనది; «YYYY» (week-year) సంవత్సరం చివర తప్పు తేదీ ఇస్తుంది.
- «MM» నెల, «mm» నిమిషం.`]
],
ex: [
["Core types", `Instant now = Instant.now();                                   // 2026-12-03T05:30:00Z
ZonedDateTime ist = now.atZone(ZoneId.of("Asia/Kolkata"));       // 2026-12-03T11:00+05:30[Asia/Kolkata]
LocalDate due = LocalDate.of(2026, 12, 31);
long daysLeft = ChronoUnit.DAYS.between(LocalDate.now(), due);
LocalDate firstOfNextMonth = LocalDate.now().with(TemporalAdjusters.firstDayOfNextMonth());

Period age = Period.between(LocalDate.of(1995, 6, 15), LocalDate.now()); // years/months/days
Duration sla = Duration.ofMinutes(90);

DateTimeFormatter F = DateTimeFormatter.ofPattern("dd-MMM-yyyy HH:mm");  // thread-safe constant
System.out.println(ist.format(F));`, null],
["Testable time with Clock", `class SubscriptionService {
    private final Clock clock;
    SubscriptionService(Clock clock) { this.clock = clock; }
    boolean isExpired(Subscription s) { return Instant.now(clock).isAfter(s.expiresAt()); }
}
// test
Clock fixed = Clock.fixed(Instant.parse("2026-01-01T00:00:00Z"), ZoneOffset.UTC);
var svc = new SubscriptionService(fixed);`, null],
["DST: Duration vs Period", `ZonedDateTime beforeDst = ZonedDateTime.of(2026, 3, 7, 12, 0, 0, 0, ZoneId.of("America/New_York"));
System.out.println(beforeDst.plus(Period.ofDays(1)));    // 2026-03-08T12:00-04:00 (same wall clock)
System.out.println(beforeDst.plus(Duration.ofDays(1)));  // 2026-03-08T13:00-04:00 (exactly 24h)`, null]
],
qa: [
["Why was java.time introduced? Problems with Date/Calendar?", `Date and Calendar were mutable (not thread-safe), SimpleDateFormat was not thread-safe, months were 0-based, Date mixed instant and calendar concepts, and time-zone handling was error-prone. java.time is immutable, thread-safe, clearly separates concepts, and includes full tz support.`],
["LocalDateTime vs ZonedDateTime vs Instant — which do you store in a database?", `Store event timestamps as Instant/OffsetDateTime in UTC («timestamp with time zone»). LocalDateTime has no zone, so it's ambiguous for events. Use LocalDate for pure dates. For future local-time schedules store LocalDateTime plus ZoneId.`],
["Duration vs Period?", `Duration measures time-based amounts (seconds/nanos) — exact. Period measures date-based amounts (years, months, days) — calendar aware, so adding a Period of 1 day across DST keeps the wall clock time while Duration adds exactly 24 hours.`],
["How do you make time-dependent code testable?", `Inject «java.time.Clock» and call «Instant.now(clock)» / «LocalDate.now(clock)». In tests use «Clock.fixed» or «Clock.offset». Never call the no-arg «now()» in domain logic.`],
["Is DateTimeFormatter thread-safe?", `Yes — immutable and thread-safe, so define formatters as static final constants (unlike SimpleDateFormat, which needed ThreadLocal or per-call instances).`]
]
},

completablefuture: {
title: "CompletableFuture (Java 8+)",
en: [
["What it is", `«CompletableFuture<T>» is a Future you can complete manually and **compose** with callbacks: «supplyAsync», «thenApply» (map), «thenCompose» (flatMap — chain another async call), «thenCombine» (join two results), «allOf/anyOf», «exceptionally», «handle», «whenComplete». Java 9 added «orTimeout», «completeOnTimeout», «delayedExecutor».`],
["The problem it solves", `Plain «Future.get()» blocks, can't be chained and can't combine results. Services that call several remote APIs need to run them in parallel and assemble results without a thread per waiting step. CompletableFuture provides a non-blocking dataflow pipeline (promise style).`],
["How it works internally", `It holds a result field and a stack of dependent actions. When completed, dependents are triggered — either on the completing thread (non-async variants) or submitted to an executor («...Async» variants). Without an executor argument, async work runs on **ForkJoinPool.commonPool()** (size = cores − 1). Exceptions are wrapped in «CompletionException» and propagate down the chain until handled.`],
["Architect's view", `- **Always pass a dedicated executor** for I/O calls — the common pool is shared by parallel streams and everything else; blocking it starves the JVM.
- Set **timeouts** on every remote call («orTimeout») and provide fallbacks («exceptionally», «completeOnTimeout»).
- For fan-out/fan-in aggregation (dashboard calls 5 services), CF works well. With Java 21+, **virtual threads + structured concurrency** often give simpler blocking-style code with the same concurrency and better stack traces/cancellation.
- Propagate context (MDC/trace IDs) explicitly — callbacks run on other threads.
- Cancellation is weak: «cancel(true)» doesn't interrupt the underlying task.`],
["Pitfalls & best practices", `- «join()/get()» inside a callback blocks a pool thread — compose instead.
- Forgetting to handle exceptions: failures silently stay in the future nobody reads.
- «thenApply» with a function returning a CF gives CF<CF<T>> — use «thenCompose».
- «allOf» returns CF<Void>; collect results with «join()» on each after it completes.`]
],
te: [
["ఇది ఏమిటి?", `«CompletableFuture» అంటే ఒక async ఫలితం; దానికి callbacks జత చేసి pipeline లా కలపవచ్చు: «supplyAsync», «thenApply» (మార్చు), «thenCompose» (మరో async call), «thenCombine» (రెండు ఫలితాలు కలుపు), «allOf», «exceptionally». Java 9 లో «orTimeout» వచ్చింది.`],
["ఏ సమస్యను పరిష్కరిస్తుంది?", `సాధారణ «Future.get()» block చేస్తుంది, chain చేయలేం. ఒక service చాలా remote APIs ని parallel గా పిలిచి ఫలితాలు కలపాలి — దాని కోసం non-blocking pipeline కావాలి.`],
["లోపల ఎలా పనిచేస్తుంది?", `ఫలితం వచ్చినప్పుడు జత చేసిన actions trigger అవుతాయి. Executor ఇవ్వకపోతే async పని **ForkJoinPool.commonPool()** లో నడుస్తుంది. Exceptions «CompletionException» గా chain లో ముందుకు వెళ్తాయి.`],
["ఆర్కిటెక్ట్ దృష్టిలో", `- I/O calls కి **ప్రత్యేక executor** ఇవ్వండి — common pool ని block చేస్తే మొత్తం JVM ఇబ్బంది పడుతుంది.
- ప్రతి remote call కి timeout + fallback పెట్టండి.
- Java 21+ లో virtual threads + structured concurrency తరచుగా సరళమైన కోడ్ ఇస్తాయి.
- Trace IDs లాంటి context ని స్పష్టంగా పంపాలి.`],
["జాగ్రత్తలు & బెస్ట్ ప్రాక్టీసులు", `- Callback లోపల «join()» వాడకండి.
- Exceptions ని handle చేయకపోతే అవి కనిపించకుండా పోతాయి.
- CF ఇచ్చే function కి «thenApply» కాదు, «thenCompose» వాడండి.`]
],
ex: [
["Fan-out / fan-in with timeouts and a dedicated executor", `ExecutorService io = Executors.newFixedThreadPool(32);   // or newVirtualThreadPerTaskExecutor()

CompletableFuture<Profile> profile = CompletableFuture
    .supplyAsync(() -> profileClient.get(userId), io)
    .orTimeout(800, TimeUnit.MILLISECONDS);

CompletableFuture<List<Order>> orders = CompletableFuture
    .supplyAsync(() -> orderClient.recent(userId), io)
    .completeOnTimeout(List.of(), 800, TimeUnit.MILLISECONDS)   // graceful degradation
    .exceptionally(ex -> List.of());

Dashboard dash = profile.thenCombine(orders, Dashboard::new).join();`, `Both calls run in parallel; total latency ≈ the slower call, not the sum.`],
["thenApply vs thenCompose", `CompletableFuture<User> user = findUser(id);                           // async
CompletableFuture<CompletableFuture<Credit>> nested = user.thenApply(u -> creditScore(u)); // awkward
CompletableFuture<Credit> flat = user.thenCompose(u -> creditScore(u));                   // correct`, null],
["Aggregating many futures", `List<CompletableFuture<Price>> calls = vendors.stream()
    .map(v -> CompletableFuture.supplyAsync(() -> v.quote(item), io))
    .toList();
CompletableFuture.allOf(calls.toArray(CompletableFuture[]::new)).join();
Price best = calls.stream().map(CompletableFuture::join).min(Comparator.comparing(Price::amount)).orElseThrow();`, null]
],
qa: [
["Future vs CompletableFuture?", `Future only offers blocking get, isDone and cancel. CompletableFuture can be completed manually, supports non-blocking callbacks and composition (thenApply/Compose/Combine, allOf/anyOf), exception handling stages, and timeouts (Java 9).`],
["thenApply vs thenCompose vs thenCombine?", `thenApply: synchronous transform of the result (map). thenCompose: chain a dependent async step returning a CF, flattening (flatMap). thenCombine: wait for two independent CFs and merge their results.`],
["Which thread runs the callbacks?", `Non-async variants run on whichever thread completes the future (or the caller thread if already complete). «...Async» variants run on the supplied executor or ForkJoinPool.commonPool() by default.`],
["Why should you pass a custom executor?", `The common pool is small (cores − 1) and shared JVM-wide (parallel streams, other libraries). Blocking I/O there starves everything. A dedicated, bounded executor isolates the workload (bulkhead) and can be sized and monitored.`],
["exceptionally vs handle vs whenComplete?", `exceptionally: runs only on failure and returns a fallback value. handle: runs always with (result, exception) and returns a new value — recover or transform. whenComplete: runs always for side effects (logging) and passes the original result/exception through unchanged.`]
]
},

base64: {
title: "Base64 and repeating annotations (Java 8)",
en: [
["What it is", `- «java.util.Base64» — a standard, fast encoder/decoder with three flavours: **basic** (RFC 4648), **URL-safe** («-» and «_» instead of «+» and «/», used in JWTs) and **MIME** (line-wrapped at 76 chars). Supports «withoutPadding()» and stream wrapping.
- **Repeating annotations** — «@Repeatable» lets an annotation appear multiple times on the same element (e.g. «@Schedule» twice).`],
["The problem it solves", `Before Java 8, developers used the internal «sun.misc.BASE64Encoder» (unsupported, later inaccessible) or third-party libraries. Repeating annotations removed the clumsy "container annotation" boilerplate.`],
["How it works internally", `Base64 maps each 3 bytes to 4 ASCII characters (33% size increase), padding with «=». The encoder/decoder instances are immutable and thread-safe. For repeating annotations the compiler automatically wraps repetitions into the container annotation; «getAnnotationsByType» unwraps them.`],
["Architect's view", `- Base64 is **encoding, not encryption** — never use it to "hide" secrets.
- Avoid Base64 for large binary payloads in JSON APIs (33% bigger + memory spikes); prefer multipart uploads or object-storage URLs.
- Use URL-safe without padding for tokens in URLs/headers.`],
["Pitfalls & best practices", `- Decoding the wrong variant (URL vs basic) throws IllegalArgumentException.
- Specify the charset when converting strings to bytes before encoding.`]
],
te: [
["ఇది ఏమిటి?", `- «java.util.Base64» — binary data ని text గా మార్చే standard encoder/decoder. మూడు రకాలు: basic, **URL-safe** (JWT లో వాడతారు), MIME.
- **Repeating annotations** — ఒకే annotation ని ఒకే element పై చాలాసార్లు వాడవచ్చు («@Repeatable»).`],
["ఏ సమస్యను పరిష్కరిస్తుంది?", `ముందు internal «sun.misc» classes లేదా third-party libraries వాడాల్సి వచ్చేది. ఇప్పుడు JDK లోనే standard API ఉంది.`],
["లోపల ఎలా పనిచేస్తుంది?", `ప్రతి 3 bytes ని 4 characters గా మారుస్తుంది — size 33% పెరుగుతుంది. Encoder/decoder thread-safe.`],
["ఆర్కిటెక్ట్ దృష్టిలో", `- Base64 అంటే **encoding, encryption కాదు** — secrets దాచడానికి వాడకండి.
- JSON APIs లో పెద్ద files ని Base64 గా పంపకండి — multipart లేదా storage URLs వాడండి.`],
["జాగ్రత్తలు & బెస్ట్ ప్రాక్టీసులు", `- URL-safe తో encode చేసి basic తో decode చేస్తే error.
- String ని bytes గా మార్చేటప్పుడు charset ఇవ్వండి.`]
],
ex: [
["Encoding variants", `byte[] data = "user:secret?".getBytes(StandardCharsets.UTF_8);
String basic = Base64.getEncoder().encodeToString(data);          // dXNlcjpzZWNyZXQ/
String url   = Base64.getUrlEncoder().withoutPadding().encodeToString(data); // dXNlcjpzZWNyZXQ_
byte[] back  = Base64.getUrlDecoder().decode(url);
System.out.println(new String(back, StandardCharsets.UTF_8));      // user:secret?`, null],
["Repeating annotations", `@Repeatable(Schedules.class)
@Retention(RetentionPolicy.RUNTIME)
@interface Schedule { String cron(); }
@Retention(RetentionPolicy.RUNTIME)
@interface Schedules { Schedule[] value(); }

class ReportJob {
    @Schedule(cron = "0 0 9 * * MON")
    @Schedule(cron = "0 0 9 * * FRI")
    void run() {}
}
Schedule[] s = ReportJob.class.getDeclaredMethod("run").getAnnotationsByType(Schedule.class);
System.out.println(s.length);   // 2`, null]
],
qa: [
["Is Base64 a form of encryption?", `No. It's a reversible encoding with no key; anyone can decode it. It's used to transport binary data over text-only channels (JSON, headers, email).`],
["What's the difference between basic and URL-safe Base64?", `URL-safe replaces «+» with «-» and «/» with «_» so the output can be used in URLs and filenames without escaping; padding «=» is often omitted (as in JWT).`],
["How do repeating annotations work under the hood?", `The annotation is declared «@Repeatable(Container.class)». When used multiple times, the compiler stores them inside one container annotation. Reflection's «getAnnotationsByType» looks through the container; «getAnnotation» would return null for the repeated type.`]
]
},

jpms: {
title: "Java Platform Module System (Java 9)",
en: [
["What it is", `JPMS (Project Jigsaw) adds **modules** above packages. A module is described by «module-info.java»:
- «requires» — dependencies (+ «requires transitive» to re-export, «requires static» for compile-only).
- «exports» — packages other modules may use (everything else is **strongly encapsulated**, even public classes).
- «opens» — allow deep reflection (for frameworks like Hibernate/Jackson).
- «uses» / «provides … with» — the ServiceLoader mechanism.
The JDK itself was split into ~70 modules («java.base», «java.sql», «java.net.http»…).`],
["The problem it solves", `- **Classpath hell**: missing JARs found only at runtime, duplicate/conflicting classes, everything public is accessible.
- **No real encapsulation**: libraries' internal packages (and JDK internals like «sun.misc.Unsafe») were used freely, freezing implementation details.
- **Monolithic JDK**: every app shipped the whole runtime. With modules, «jlink» builds a minimal custom runtime image (e.g. 40 MB instead of 300 MB) for containers.`],
["How it works internally", `- The **module path** replaces the classpath for modular JARs. At startup the JVM resolves the module graph: missing modules or split packages (same package in two modules) fail fast.
- Readability + accessibility are checked by the JVM, not just the compiler — reflection into non-opened packages fails with «InaccessibleObjectException».
- Non-modular JARs on the module path become **automatic modules** (name from manifest «Automatic-Module-Name» or file name, export everything, read everything). Code on the classpath is in the **unnamed module**.`],
["Architect's view", `- For **applications**, full modularisation is optional; most Spring/Jakarta apps still run on the classpath. The real wins you get anyway: a strongly encapsulated JDK and «jlink» runtimes.
- For **libraries and large codebases**, modules enforce architecture boundaries (api vs internal packages) at compile *and* run time — architecture rules that can't be bypassed.
- Similar goals at build level: Maven/Gradle multi-module projects, ArchUnit tests, or Spring Modulith for modular monoliths.
- Migration: add «Automatic-Module-Name» to library JARs first, avoid split packages, then modularise bottom-up.`],
["Pitfalls & best practices", `- Split packages across JARs are illegal on the module path.
- Reflection-heavy frameworks need «opens» directives.
- Don't «requires» automatic modules from published libraries (their names may change).
- «--add-opens/--add-exports» flags are workarounds, not architecture.`]
],
te: [
["ఇది ఏమిటి?", `JPMS (Java 9) packages పైన **modules** అనే పొరను తెస్తుంది. «module-info.java» లో:
- «requires» — ఏ modules మీద ఆధారపడతామో.
- «exports» — బయటి modules వాడగలిగే packages (మిగతావి public అయినా దాగి ఉంటాయి).
- «opens» — frameworks reflection కోసం.
- «uses/provides» — ServiceLoader.
JDK కూడా ~70 modules గా విభజించబడింది.`],
["ఏ సమస్యను పరిష్కరిస్తుంది?", `- **Classpath hell**: runtime లోనే తెలిసే missing JARs, duplicate classes.
- నిజమైన encapsulation లేదు — internal packages అందరూ వాడేవారు.
- మొత్తం JDK ని ship చేయాల్సి వచ్చేది; ఇప్పుడు «jlink» తో చిన్న custom runtime (containers కి మంచిది).`],
["లోపల ఎలా పనిచేస్తుంది?", `- Startup లో JVM module graph ని resolve చేస్తుంది — missing modules ఉంటే వెంటనే fail.
- Export చేయని packages ని reflection తో కూడా తెరవలేం («InaccessibleObjectException»).
- Module కాని JARs **automatic modules** అవుతాయి; classpath లోని కోడ్ **unnamed module** లో ఉంటుంది.`],
["ఆర్కిటెక్ట్ దృష్టిలో", `- Applications కి పూర్తి modularization తప్పనిసరి కాదు — చాలా Spring apps classpath మీదే నడుస్తాయి. కానీ encapsulated JDK, «jlink» లాభాలు అందరికీ.
- పెద్ద codebases, libraries కి modules architecture హద్దులను (api vs internal) గట్టిగా అమలు చేస్తాయి.
- ఇదే లక్ష్యానికి Maven multi-module, ArchUnit, Spring Modulith కూడా వాడవచ్చు.`],
["జాగ్రత్తలు & బెస్ట్ ప్రాక్టీసులు", `- ఒకే package రెండు JARs లో ఉండకూడదు (split package).
- Reflection వాడే frameworks కి «opens» కావాలి.
- «--add-opens» flags తాత్కాలిక పరిష్కారం మాత్రమే.`]
],
ex: [
["module-info.java for a layered service", `// payroll-api module
module com.acme.payroll.api {
    exports com.acme.payroll.api;                 // public contract only
}

// payroll-core module
module com.acme.payroll.core {
    requires transitive com.acme.payroll.api;     // consumers of core also read api
    requires java.sql;
    exports com.acme.payroll.core.service;
    // com.acme.payroll.core.internal is NOT exported -> inaccessible even if public
    opens com.acme.payroll.core.entity to org.hibernate.orm.core;  // reflection only for Hibernate
    provides com.acme.payroll.api.TaxCalculator with com.acme.payroll.core.internal.IndiaTax;
}`, null],
["ServiceLoader plugin discovery", `// consumer module: uses com.acme.payroll.api.TaxCalculator;
ServiceLoader<TaxCalculator> loader = ServiceLoader.load(TaxCalculator.class);
TaxCalculator calc = loader.findFirst().orElseThrow();`, `Implementation classes stay hidden; consumers depend only on the interface.`],
["Building a minimal runtime with jlink", `jdeps --print-module-deps target/app.jar          # e.g. java.base,java.net.http,java.sql
jlink --add-modules java.base,java.net.http,java.sql \\
      --strip-debug --no-header-files --no-man-pages --compress=zip-6 \\
      --output build/runtime
# Docker image: copy build/runtime + app.jar into a small base image`, null]
],
qa: [
["What problems does JPMS solve?", `Reliable configuration (missing dependencies detected at startup), strong encapsulation (only exported packages are accessible), a modular JDK allowing smaller runtimes via jlink, and better security/maintainability of the platform itself.`],
["exports vs opens?", `«exports» gives compile-time and runtime access to public types of a package. «opens» gives runtime deep reflective access (including private members) but not compile-time access. Frameworks using field reflection need opens; normal API consumers need exports.`],
["What are automatic and unnamed modules?", `A plain JAR placed on the module path becomes an automatic module: it gets a name, exports all packages and reads all modules — a migration bridge. Everything on the classpath belongs to the single unnamed module, which reads all modules but can't be required by named modules.`],
["What is a split package and why is it a problem?", `The same package present in two modules. JPMS forbids it because a package must belong to exactly one module for encapsulation and class loading to be well-defined. Common in legacy libraries (e.g. javax.annotation pieces).`],
["Do you modularise Spring Boot microservices?", `Usually not fully — the benefits are small versus the friction with reflection-heavy frameworks. Instead teams use the module-aware JDK (jlink, jdeps), enforce boundaries with build modules or ArchUnit/Spring Modulith, and keep microservices small. Libraries benefit more from module descriptors.`]
]
},

jshell: {
title: "JShell — the Java REPL (Java 9)",
en: [
["What it is", `JShell is an interactive Read-Eval-Print Loop: type Java expressions, statements, methods or classes and see results immediately without a class, «main» or compile step. Commands: «/vars», «/methods», «/list», «/edit», «/imports», «/open file.jsh», «/save», «/env --class-path».`],
["The problem it solves", `Trying a small API (String formatting, regex, streams, java.time) used to require creating a project, a class and a main method. JShell gives instant feedback for learning, prototyping and verifying assumptions during debugging or interviews.`],
["How it works internally", `Each snippet is wrapped into a synthetic class and compiled with the regular javac compiler, then executed in a separate remote JVM by default. Snippets can be redefined; dependent snippets are recompiled. Forward references are allowed for methods.`],
["Architect's view", `JShell is a productivity tool: verify library behaviour against your actual classpath («jshell --class-path target/classes:lib/*»), demonstrate APIs in design reviews, or script quick checks. Its API («jdk.jshell») can embed Java evaluation into tools and educational platforms. Not for production logic.`],
["Pitfalls & best practices", `- Checked exceptions are not required to be caught at top level — behaviour differs slightly from real code.
- Semicolons are optional for single expressions.
- Long-lived experiments: save with «/save» to a «.jsh» script.`]
],
te: [
["ఇది ఏమిటి?", `JShell అనేది Java REPL — class, main లేకుండా Java expressions, statements, methods టైప్ చేసి వెంటనే ఫలితం చూడవచ్చు. «/vars», «/methods», «/list», «/save» లాంటి commands ఉంటాయి.`],
["ఏ సమస్యను పరిష్కరిస్తుంది?", `ఒక చిన్న API (regex, streams, java.time) ని పరీక్షించాలంటే ముందు project, class, main రాయాలి. JShell వెంటనే ఫలితం ఇస్తుంది — నేర్చుకోవడానికి, prototype చేయడానికి, interviews లో check చేయడానికి.`],
["లోపల ఎలా పనిచేస్తుంది?", `ప్రతి snippet ని ఒక synthetic class లో పెట్టి javac తో compile చేసి, వేరే JVM లో నడుపుతుంది. Snippets ని మళ్ళీ define చేయవచ్చు.`],
["ఆర్కిటెక్ట్ దృష్టిలో", `మీ project classpath తో JShell తెరిచి library behaviour ని నిర్ధారించవచ్చు; design reviews లో APIs ని demo చేయవచ్చు. Production కోసం కాదు.`],
["జాగ్రత్తలు & బెస్ట్ ప్రాక్టీసులు", `- Top-level లో checked exceptions catch చేయాల్సిన పని లేదు — అసలు కోడ్ కంటే కొంచెం తేడా.
- ప్రయోగాలను «/save» తో .jsh file లో దాచండి.`]
],
ex: [
["A quick session", `$ jshell
jshell> var nums = List.of(5, 3, 8)
nums ==> [5, 3, 8]
jshell> nums.stream().mapToInt(i -> i).max()
$2 ==> OptionalInt[8]
jshell> String greet(String n) { return "Hi " + n; }
|  created method greet(String)
jshell> greet("Asha")
$4 ==> "Hi Asha"
jshell> /vars
|    List<Integer> nums = [5, 3, 8]
jshell> /exit`, null],
["Using your project's classes", `jshell --class-path target/classes:target/dependency/*
jshell> import com.acme.pricing.*
jshell> new PriceCalculator().total(List.of(new Item("pen", 10)))`, null]
],
qa: [
["What is JShell and when would you use it?", `Java's REPL introduced in Java 9. Useful for learning, quickly testing API behaviour, prototyping algorithms, checking regex/format patterns, and exploring a library on your classpath without writing a full program.`],
["How does JShell execute snippets?", `It wraps each snippet in a generated class, compiles it with javac and runs it in a separate execution JVM (by default), keeping state between snippets and recompiling dependents when definitions change.`]
]
},

collfactory: {
title: "Collection factories and copyOf (Java 9/10)",
en: [
["What it is", `- Java 9: «List.of(...)», «Set.of(...)», «Map.of(k1, v1, ...)» (up to 10 pairs) and «Map.ofEntries(entry(k, v), ...)».
- Java 10: «List.copyOf», «Set.copyOf», «Map.copyOf», and «Collectors.toUnmodifiableList/Set/Map».
All return **unmodifiable** collections.`],
["The problem it solves", `Creating small constant collections was verbose («Arrays.asList» is fixed-size but mutable; «Collections.unmodifiableList(new ArrayList<>(...))» is noisy and just a view). Factory methods are concise, truly immutable, and memory-efficient.`],
["How it works internally", `- Specialised compact classes («List12» for 1–2 elements, «ListN», «SetN» with open addressing, «MapN» with linear probing) — less memory than ArrayList/HashMap.
- **Nulls are rejected** (NPE) and duplicate elements in «Set.of»/duplicate keys in «Map.of» throw IllegalArgumentException at creation.
- Set/Map iteration order is **deliberately randomised per JVM run** (salted) so code can't depend on it.
- «copyOf» returns the same instance if the input is already an unmodifiable collection of that kind — no copy.`],
["Architect's view", `- Use immutable collections for constants, configuration and as the default for **domain object fields** («this.items = List.copyOf(items)») — defensive copy + immutability in one call, perfect in record compact constructors.
- Immutable collections are inherently thread-safe and can be shared/cached freely.
- Note: unmodifiable ≠ deeply immutable — elements may still be mutable objects.`],
["Pitfalls & best practices", `- «list.add» → UnsupportedOperationException at runtime (not compile time).
- «List.of(...).contains(null)» throws NPE.
- Deserialising into these types needs framework support (Jackson handles List/Set/Map interfaces fine).
- «Collections.unmodifiableList(x)» is a **view** — changes to x are visible; «List.copyOf(x)» is a snapshot.`]
],
te: [
["ఇది ఏమిటి?", `Java 9: «List.of», «Set.of», «Map.of» — చిన్న collections ని ఒకే line లో తయారుచేస్తాయి. Java 10: «List.copyOf», «Map.copyOf», «toUnmodifiableList». అన్నీ **మార్చలేని (unmodifiable)** collections ఇస్తాయి.`],
["ఏ సమస్యను పరిష్కరిస్తుంది?", `ముందు constant list తయారుచేయడం పొడవుగా ఉండేది. ఇప్పుడు చిన్నగా, నిజంగా immutable గా, తక్కువ memory తో.`],
["లోపల ఎలా పనిచేస్తుంది?", `- ప్రత్యేక compact classes — ArrayList/HashMap కంటే తక్కువ memory.
- **null అనుమతి లేదు**; Set లో duplicates, Map లో duplicate keys ఉంటే వెంటనే exception.
- Set/Map iteration క్రమం ప్రతి run కి మారుతుంది — order మీద ఆధారపడకుండా.
- «copyOf» కి ఇప్పటికే unmodifiable collection ఇస్తే అదే object తిరిగి వస్తుంది.`],
["ఆర్కిటెక్ట్ దృష్టిలో", `- Domain objects fields కి «List.copyOf(items)» వాడండి — defensive copy + immutability ఒకేసారి; records లో చాలా ఉపయోగం.
- Immutable collections thread-safe — స్వేచ్ఛగా పంచుకోవచ్చు.
- కానీ లోపలి elements mutable అయితే అవి మారవచ్చు (shallow immutability).`],
["జాగ్రత్తలు & బెస్ట్ ప్రాక్టీసులు", `- «add» చేస్తే runtime లో UnsupportedOperationException.
- «Collections.unmodifiableList(x)» ఒక view — x మారితే అదీ మారుతుంది; «List.copyOf(x)» snapshot.`]
],
ex: [
["Factories and their rules", `List<String> roles = List.of("ADMIN", "USER");
Map<String, Integer> limits = Map.of("free", 10, "pro", 1000);
Map<String, Integer> many = Map.ofEntries(Map.entry("a", 1), Map.entry("b", 2));

// roles.add("X");          // UnsupportedOperationException
// List.of("a", null);      // NullPointerException
// Set.of("a", "a");        // IllegalArgumentException: duplicate element`, null],
["Defensive copy in a record", `record Cart(String id, List<Item> items) {
    Cart {
        items = List.copyOf(items);   // snapshot + unmodifiable + null check
    }
}
List<Item> source = new ArrayList<>(List.of(new Item("pen")));
Cart cart = new Cart("c1", source);
source.add(new Item("book"));        // does not affect cart
// cart.items().add(...)             // UnsupportedOperationException`, null],
["View vs snapshot", `List<String> base = new ArrayList<>(List.of("a"));
List<String> view = Collections.unmodifiableList(base);
List<String> snap = List.copyOf(base);
base.add("b");
System.out.println(view);  // [a, b]  (view reflects change)
System.out.println(snap);  // [a]`, null]
],
qa: [
["List.of vs Arrays.asList vs Collections.unmodifiableList?", `List.of: truly unmodifiable, null-hostile, compact. Arrays.asList: fixed-size but «set» works and writes through to the array; allows nulls. unmodifiableList: read-only **view** over another list; changes to the backing list show through.`],
["Why do List.of and Map.of reject nulls?", `To avoid ambiguity (does get return null because absent?), to catch bugs early, and because nulls in collections are rarely intended. It also simplifies implementations.`],
["Why is Set.of iteration order random?", `The JDK salts the hash per JVM instance so the order changes between runs. This prevents code and tests from accidentally depending on an unspecified order, and allows implementation changes later.`],
["When does List.copyOf not create a copy?", `If the argument is already an unmodifiable list created by List.of/copyOf, it returns the same instance because copying an immutable list is pointless.`]
]
}

});
