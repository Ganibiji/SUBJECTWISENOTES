// Knowledge base: Java 12 – 17 language features
window.K = window.K || {};
Object.assign(K, {

switchexpr: {
title: "Switch expressions (preview 12–13, permanent Java 14)",
en: [
["What it is", `«switch» can now be an **expression** that produces a value, and has a new **arrow form** («case X ->») with no fall-through. Multiple labels share one case («case SAT, SUN ->»). A block that must produce a value uses «yield». Switch expressions must be **exhaustive** — every possible value handled (all enum constants, or a «default»).`],
["The problem it solves", `Classic switch statements are error-prone: forgotten «break» causes fall-through bugs, assigning a variable in every branch is verbose, and missing cases compile silently. The new form is safer and more concise, and it laid the groundwork for **pattern matching for switch** (Java 21).`],
["How it works internally", `- Compiles to the same «tableswitch»/«lookupswitch» bytecode (or «invokedynamic» for strings/patterns in newer versions).
- For enum switch expressions without «default», the compiler inserts a synthetic default that throws «MatchException» (21+; «IncompatibleClassChangeError» before) if a new constant appears at runtime after separate compilation.
- Arrow cases have their own scope; no fall-through between them.
- «yield» is a contextual keyword — it returns a value from a switch-expression block.`],
["Architect's view", `- Exhaustiveness turns "added a new enum constant" from a runtime bug into a **compile error** everywhere the enum is switched — if you avoid «default» for enums you control. This is a powerful refactoring safety net.
- Use switch expressions for mapping/translation logic (status → HTTP code, event type → handler).
- For behaviour that varies by type, consider polymorphism or (Java 21) pattern switch over a sealed hierarchy; for large open-ended mappings consider a Map or strategy registry.`],
["Pitfalls & best practices", `- Don't mix arrow and colon forms in one switch (not allowed).
- Adding «default» to an enum switch disables the compiler's exhaustiveness help for future constants.
- Switch on a null value still throws NPE unless you use «case null» (Java 21).`]
],
te: [
["ఇది ఏమిటి?", `ఇప్పుడు «switch» ఒక విలువను తిరిగి ఇచ్చే **expression** గా వాడవచ్చు. కొత్త **arrow form** («case X ->») లో fall-through ఉండదు. ఒకే case లో చాలా labels («case SAT, SUN ->»). Block నుంచి విలువ ఇవ్వడానికి «yield». అన్ని సాధ్యమైన విలువలు cover చేయాలి (**exhaustive**).`],
["ఏ సమస్యను పరిష్కరిస్తుంది?", `పాత switch లో «break» మర్చిపోతే fall-through bug; ప్రతి branch లో variable assign చేయడం పొడవు; missing cases నిశ్శబ్దంగా compile అవుతాయి. కొత్తది సురక్షితం, చిన్నది, Java 21 pattern switch కి పునాది.`],
["లోపల ఎలా పనిచేస్తుంది?", `- అదే tableswitch/lookupswitch bytecode.
- Enum switch లో default లేకపోతే runtime లో కొత్త constant వస్తే exception విసిరే synthetic default ని compiler జోడిస్తుంది.
- «yield» switch block నుంచి విలువ తిరిగి ఇస్తుంది.`],
["ఆర్కిటెక్ట్ దృష్టిలో", `- Enum కి కొత్త constant జోడిస్తే, default లేని ప్రతి switch expression **compile error** ఇస్తుంది — refactoring కి గొప్ప safety net.
- Status → HTTP code లాంటి mapping logic కి switch expressions వాడండి.
- Type ఆధారంగా behaviour మారితే polymorphism లేదా sealed + pattern switch ఆలోచించండి.`],
["జాగ్రత్తలు & బెస్ట్ ప్రాక్టీసులు", `- Arrow, colon forms ఒకే switch లో కలపకూడదు.
- మీ enum పై default పెడితే భవిష్యత్ constants కోసం compiler సహాయం పోతుంది.
- null పై switch NPE ఇస్తుంది — Java 21 లో «case null».`]
],
ex: [
["Old vs new", `// Before: fall-through risk, mutable variable
String type;
switch (day) {
    case SATURDAY:
    case SUNDAY: type = "Weekend"; break;
    default: type = "Weekday";
}

// Java 14+
String type2 = switch (day) {
    case SATURDAY, SUNDAY -> "Weekend";
    case MONDAY, TUESDAY, WEDNESDAY, THURSDAY, FRIDAY -> "Weekday";
};                                     // exhaustive: no default needed for all enum constants`, null],
["yield for multi-statement branches", `int httpStatus = switch (error) {
    case NOT_FOUND -> 404;
    case CONFLICT -> 409;
    case VALIDATION -> {
        metrics.increment("validation_errors");
        yield 422;
    }
    case INTERNAL -> 500;
};`, null],
["Exhaustiveness as a safety net", `enum PaymentStatus { PENDING, PAID, FAILED }
String label(PaymentStatus s) {
    return switch (s) {
        case PENDING -> "Waiting";
        case PAID -> "Done";
        case FAILED -> "Retry";
    };
}
// Add REFUNDED to the enum -> this method no longer compiles until handled.`, null]
],
qa: [
["What's the difference between switch statements and switch expressions?", `An expression yields a value and must be exhaustive; a statement performs actions and (for old-style types) need not be exhaustive. Arrow labels («->») have no fall-through and can be used with both; «yield» returns a value from a block in an expression.`],
["What is yield?", `A contextual keyword used inside a switch-expression block to provide the value of the switch. It's not a general return.`],
["Why is avoiding default in enum switch expressions useful?", `Without default the compiler checks that all constants are handled; adding a new constant then breaks compilation everywhere it isn't handled — surfacing missing business logic early. At runtime a synthetic default throws if a new constant arrives via separate compilation.`],
["Can switch expressions fall through?", `With arrow labels, no. With colon labels in a switch expression, fall-through is possible but you must «yield» a value — arrow form is recommended.`]
]
},

textblocks: {
title: "Text blocks (preview 13–14, permanent Java 15)",
en: [
["What it is", `A text block is a multi-line string literal delimited by triple quotes «"""». Content starts on the line after the opening delimiter. Incidental indentation is removed automatically, line endings are normalised to «\\n», and most quotes don't need escaping. New escapes: «\\<newline>» (join lines, no newline) and «\\s» (a single preserved space).`],
["The problem it solves", `Embedding SQL, JSON, HTML, XML or YAML in Java required concatenation, «\\n» and escaped quotes — hard to read, easy to break, painful to copy back and forth with other tools.`],
["How it works internally", `Processing happens at **compile time**: (1) normalise line terminators to LF, (2) strip incidental whitespace — the minimum indentation across non-blank lines **and the closing delimiter's line** determines what is removed, (3) interpret escape sequences. The result is an ordinary String constant in the constant pool — no runtime cost. Trailing spaces on each line are stripped (use «\\s» to keep them).`],
["Architect's view", `- Great for readable SQL in repositories, JSON fixtures in tests, templates for emails/prompts.
- Text blocks are **not templates**: use «formatted()» for simple placeholders, but never build SQL with string formatting — use bind parameters (prepared statements) to avoid SQL injection. For HTML, use a templating engine with auto-escaping.
- For large content, prefer external resource files (versionable, editable by non-developers).`],
["Pitfalls & best practices", `- The position of the closing «"""» controls indentation: on its own line it adds a trailing newline; on the last content line it doesn't.
- Mixed tabs and spaces in indentation give surprising results.
- «stripIndent()» / «translateEscapes()» exist for runtime strings that need the same treatment.`]
],
te: [
["ఇది ఏమిటి?", `Text block అంటే «"""» మధ్య రాసే multi-line string. అనవసరమైన indentation ఆటోమేటిక్ గా తీసేస్తుంది, quotes ని escape చేయాల్సిన పని లేదు. కొత్త escapes: «\\» (line కలపడానికి), «\\s» (space ఉంచడానికి).`],
["ఏ సమస్యను పరిష్కరిస్తుంది?", `SQL, JSON, HTML ని Java లో రాయాలంటే «+», «\\n», escaped quotes — చదవడం కష్టం, తప్పులు సులభం. Text blocks వల్ల అవి అసలు రూపంలోనే కనిపిస్తాయి.`],
["లోపల ఎలా పనిచేస్తుంది?", `అంతా **compile సమయంలోనే**: line endings ని \\n గా మార్చి, అన్ని lines మరియు closing «"""» లో కనిష్ఠ indentation ని తీసేసి, escapes ని అర్థం చేసుకుంటుంది. ఫలితం సాధారణ String constant — runtime ఖర్చు లేదు.`],
["ఆర్కిటెక్ట్ దృష్టిలో", `- Repositories లో SQL, tests లో JSON, email/prompt templates కి చాలా బాగుంటుంది.
- ఇది template engine కాదు — SQL ని «formatted()» తో తయారు చేయకండి; bind parameters వాడండి (SQL injection).
- పెద్ద content అయితే resource files మేలు.`],
["జాగ్రత్తలు & బెస్ట్ ప్రాక్టీసులు", `- Closing «"""» ఎక్కడ ఉందో దాని మీద indentation, చివరి newline ఆధారపడతాయి.
- Tabs, spaces కలపకండి.`]
],
ex: [
["SQL and JSON", `String sql = """
        SELECT o.id, o.total
        FROM orders o
        WHERE o.customer_id = ?
          AND o.status = 'PAID'
        ORDER BY o.created_at DESC
        """;                                     // bind with PreparedStatement, never format values in

String json = """
        {
          "name": "Asha",
          "roles": ["ADMIN", "USER"]
        }
        """;`, null],
["Indentation and escapes", `String a = """
    Hello
      World
    """;          // "Hello\\n  World\\n"  (closing delimiter defines the margin)

String oneLine = """
    This is a long sentence \\
    on one logical line.""";   // no newline at end, lines joined

String keepSpace = """
    trailing\\s
    """;          // "trailing \\n"`, null],
["formatted() for simple messages", `String email = """
        Hi %s,
        Your order %s has shipped.
        """.formatted(customer.name(), order.id());`, null]
],
qa: [
["How does a text block decide how much indentation to remove?", `It finds the minimum indentation among all non-blank content lines and the line with the closing delimiter, and removes that much from every line. Moving the closing «"""» left preserves more indentation.`],
["Are text blocks processed at runtime?", `No. Line normalisation, indentation stripping and escape processing happen at compile time; the result is a normal String constant.`],
["Can you use text blocks to build SQL safely?", `They make SQL readable, but values must be passed as bind parameters (PreparedStatement / JPA parameters). Formatting user values into the SQL text causes SQL injection.`]
]
},

records: {
title: "Records (preview 14–15, permanent Java 16)",
en: [
["What it is", `A record is a **transparent, shallowly immutable data carrier**: «record Point(int x, int y) {}». The compiler generates private final fields, a canonical constructor, accessors («x()», «y()»), «equals», «hashCode» and «toString». Records are implicitly «final», extend «java.lang.Record», can implement interfaces, have static fields/methods, instance methods, nested types, and **compact constructors** for validation/normalisation. Local records can be declared inside methods.`],
["The problem it solves", `Plain data classes (DTOs, value objects, tuples, map keys) needed 50+ lines of boilerplate or Lombok. Boilerplate hides intent and invites bugs (forgetting a field in equals). Records state "this class is its data" in one line, with correct semantics guaranteed.`],
["How it works internally", `- equals/hashCode/toString are implemented via «invokedynamic» bootstrapped by «ObjectMethods», based on all components.
- The record's components are part of its API («Class.getRecordComponents()»), which lets serialization frameworks (Jackson 2.12+) bind to the canonical constructor.
- **Serialization** of records always goes through the canonical constructor — invariants can't be bypassed by crafted streams (safer than normal classes).
- Fields can't be added (no instance fields beyond components) and can't be reassigned.
- Shallow immutability: a «List» component can still be mutated unless you copy it («List.copyOf»).`],
["Architect's view", `Records are the natural fit for:
- **Value objects** in DDD (Money, EmailAddress, DateRange) — validation in the compact constructor makes invalid states unrepresentable.
- **DTOs / API request & response models**, **events/messages** (Kafka payloads), **query projections**, composite **map keys**, and multi-value returns.
- Combined with **sealed interfaces** and **pattern matching** (Java 21), records form **algebraic data types** — the foundation of data-oriented programming in modern Java.
Not a fit for: JPA entities (need mutability, no-arg constructor, proxies), objects with identity/lifecycle, or classes needing inheritance.`],
["Pitfalls & best practices", `- Defensive-copy mutable components in the compact constructor.
- Arrays as components get identity-based equals (records use «Objects.equals» for arrays) — prefer List.
- Don't put sensitive fields in records without overriding toString.
- Accessors are named «name()», not «getName()» — some old frameworks expect getters.`]
],
te: [
["ఇది ఏమిటి?", `Record అనేది **data ని మోసే, మార్చలేని (shallow immutable)** class: «record Point(int x, int y) {}». Compiler ఆటోమేటిక్ గా private final fields, constructor, accessors («x()»), «equals», «hashCode», «toString» తయారుచేస్తుంది. Records «final»; interfaces implement చేయవచ్చు; validation కోసం **compact constructor** రాయవచ్చు.`],
["ఏ సమస్యను పరిష్కరిస్తుంది?", `DTOs, value objects కోసం 50+ lines boilerplate లేదా Lombok అవసరమయ్యేది. equals లో ఒక field మర్చిపోవడం లాంటి bugs. Record ఒక్క line లో "ఈ class అంటే దాని data" అని చెబుతుంది.`],
["లోపల ఎలా పనిచేస్తుంది?", `- equals/hashCode/toString invokedynamic ద్వారా అన్ని components ఆధారంగా.
- Components reflection ద్వారా కనిపిస్తాయి — Jackson నేరుగా canonical constructor తో bind చేస్తుంది.
- Serialization ఎప్పుడూ canonical constructor గుండా వెళ్తుంది — validation దాటలేం.
- Component గా «List» ఉంటే ఆ list ఇంకా మారవచ్చు — «List.copyOf» తో copy చేయండి.`],
["ఆర్కిటెక్ట్ దృష్టిలో", `Records సరిపోయేవి:
- DDD **value objects** (Money, Email) — compact constructor లో validation వల్ల తప్పు state సాధ్యం కాదు.
- **DTOs**, API models, **events** (Kafka messages), query projections, map keys.
- **Sealed interfaces + pattern matching** తో కలిపి algebraic data types — modern Java యొక్క data-oriented programming.
సరిపోనివి: JPA entities, identity/lifecycle ఉన్న objects, inheritance అవసరమైనవి.`],
["జాగ్రత్తలు & బెస్ట్ ప్రాక్టీసులు", `- Mutable components ని compact constructor లో copy చేయండి.
- Arrays components గా వాడకండి — equals సరిగా పనిచేయదు.
- Sensitive data ఉంటే toString override చేయండి.
- Accessors «name()» — «getName()» కాదు.`]
],
ex: [
["Value object with validation and normalisation", `public record Email(String value) {
    private static final Pattern P = Pattern.compile("^[^@\\\\s]+@[^@\\\\s]+\\\\.[^@\\\\s]+$");
    public Email {                                   // compact constructor
        Objects.requireNonNull(value, "email");
        value = value.strip().toLowerCase();         // normalise before assignment
        if (!P.matcher(value).matches()) throw new IllegalArgumentException("invalid email");
    }
    public String domain() { return value.substring(value.indexOf('@') + 1); }
}
Email e = new Email("  Asha@Example.COM ");
System.out.println(e);            // Email[value=asha@example.com]
System.out.println(e.domain());   // example.com`, null],
["Boilerplate comparison", `// Before records (simplified, still ~30 lines in reality)
final class PointClass {
    private final int x, y;
    PointClass(int x, int y) { this.x = x; this.y = y; }
    int x() { return x; } int y() { return y; }
    @Override public boolean equals(Object o) { return o instanceof PointClass p && p.x == x && p.y == y; }
    @Override public int hashCode() { return Objects.hash(x, y); }
    @Override public String toString() { return "Point[x=" + x + ", y=" + y + "]"; }
}
// After
record Point(int x, int y) {}`, null],
["DTOs, local records and composite keys", `record OrderResponse(String id, BigDecimal total, List<String> items) {
    OrderResponse { items = List.copyOf(items); }
}

// Local record for an intermediate step (declared inside the method)
List<String> topOrderIds(List<Order> orders) {
    record Scored(Order order, double score) {}
    return orders.stream()
        .map(o -> new Scored(o, score(o)))
        .sorted(Comparator.comparingDouble(Scored::score).reversed())
        .limit(3)
        .map(s -> s.order().id())
        .toList();
}

record CacheKey(String tenant, long productId) {}   // correct equals/hashCode for HashMap keys
Map<CacheKey, Price> cache = new ConcurrentHashMap<>();`, null]
],
qa: [
["What is a record and what does the compiler generate?", `A final, shallowly immutable data class whose state is fully described by its components. The compiler generates private final fields, a canonical constructor, accessor methods named after components, and equals/hashCode/toString based on all components.`],
["Can records have methods, static fields, constructors, and implement interfaces?", `Yes: instance and static methods, static fields, nested types, compact or additional constructors (which must delegate to the canonical one), and they can implement interfaces. They can't extend classes, declare extra instance fields, or be abstract.`],
["What is a compact constructor?", `A canonical constructor without a parameter list, used for validation and normalisation. You can reassign parameters (e.g. «items = List.copyOf(items)»); field assignment happens automatically at the end.`],
["Are records immutable?", `Shallowly: component fields are final, but referenced objects (lists, arrays, mutable objects) can still change. Make them deeply immutable via defensive copies and immutable component types.`],
["Why shouldn't records be used as JPA entities?", `JPA entities need a no-arg constructor, mutable state for dirty checking and lazy-loading proxies (subclassing), and identity-based equality. Records are final, immutable and value-based. Use records for DTOs/projections and embeddables (Hibernate 6.2+ supports records as embeddables).`],
["How do records improve serialization security?", `Record deserialization always invokes the canonical constructor, so validation logic runs and invariants can't be bypassed, unlike regular Serializable classes whose fields are set reflectively.`]
]
},

patterninstanceof: {
title: "Pattern matching for instanceof (preview 14–15, permanent Java 16)",
en: [
["What it is", `«instanceof» can declare a **binding variable** when the test succeeds: «if (obj instanceof String s) { s.length(); }». The variable is in scope only where the match is definitely true (flow scoping), including after negated early returns: «if (!(obj instanceof String s)) return; s.length();». Java 21 extends this with **record patterns** in instanceof.`],
["The problem it solves", `The test–cast–use idiom repeats the type three times and allows mistakes (casting to the wrong type, or forgetting the test). Pattern matching merges test and cast into one safe step.`],
["How it works internally", `It compiles to the same «instanceof» + «checkcast» bytecode. The compiler performs **flow analysis** to determine where the binding is definitely assigned. Binding variables are ordinary locals (not final unless declared, but reassigning is discouraged). A pattern can't be a type the expression could never be (compile error), and since Java 21, «instanceof» with a type the expression always is (total pattern) is allowed.`],
["Architect's view", `It's the first step towards data-oriented programming. Typical uses: concise «equals» implementations, handling heterogeneous messages/events, unwrapping exceptions. If you see long «instanceof» chains for **behaviour**, consider polymorphism; if the hierarchy is a closed set of data types, move to **sealed types + pattern switch** (Java 21) for exhaustiveness checks.`],
["Pitfalls & best practices", `- Binding variables can shadow fields — choose clear names.
- With «||» the binding isn't in scope (it might not be matched): «if (o instanceof String s || s.isEmpty())» doesn't compile.
- Prefer early-return style to reduce nesting.`]
],
te: [
["ఇది ఏమిటి?", `«instanceof» test నిజమైతే అక్కడే ఒక variable ఇవ్వవచ్చు: «if (obj instanceof String s) { s.length(); }». ఆ variable match నిజమైన చోట మాత్రమే వాడగలం (flow scoping). Java 21 లో record patterns తో ఇంకా శక్తివంతం.`],
["ఏ సమస్యను పరిష్కరిస్తుంది?", `పాత పద్ధతిలో test, cast, use — type ని మూడుసార్లు రాయాలి; తప్పు type కి cast చేసే ప్రమాదం. ఇప్పుడు test మరియు cast ఒకే సురక్షిత step.`],
["లోపల ఎలా పనిచేస్తుంది?", `అదే «instanceof» + «checkcast» bytecode. Variable ఎక్కడ ఖచ్చితంగా assign అయిందో compiler flow analysis తో నిర్ణయిస్తుంది.`],
["ఆర్కిటెక్ట్ దృష్టిలో", `Data-oriented programming కి మొదటి అడుగు. «equals», వేర్వేరు రకాల events/messages handle చేయడం, exceptions unwrap చేయడంలో ఉపయోగం. Behaviour కోసం పెద్ద «instanceof» chains కనిపిస్తే polymorphism లేదా sealed + pattern switch (Java 21) ఆలోచించండి.`],
["జాగ్రత్తలు & బెస్ట్ ప్రాక్టీసులు", `- «||» తో binding variable వాడలేం.
- Early return style తో nesting తగ్గించండి.`]
],
ex: [
["Before and after", `// Before Java 16
if (obj instanceof String) {
    String s = (String) obj;
    System.out.println(s.toUpperCase());
}
// Java 16+
if (obj instanceof String s && !s.isBlank()) {
    System.out.println(s.toUpperCase());
}
// Early return keeps s in scope afterwards
if (!(obj instanceof Order order)) throw new IllegalArgumentException("not an order");
process(order);`, null],
["Concise equals", `@Override public boolean equals(Object o) {
    return o instanceof Money m
        && amount.compareTo(m.amount) == 0
        && currency.equals(m.currency);
}`, null],
["Unwrapping exceptions", `catch (CompletionException e) {
    if (e.getCause() instanceof TimeoutException te) return fallback(te);
    if (e.getCause() instanceof HttpStatusException h && h.status() == 404) return Optional.empty();
    throw e;
}`, null]
],
qa: [
["What is pattern matching for instanceof?", `A feature (Java 16) letting instanceof introduce a binding variable of the tested type when the test succeeds, combining type test and cast safely.`],
["What is flow scoping?", `The binding variable is in scope wherever the compiler can prove the match succeeded: inside the true branch, in later parts of an «&&» expression, or after an «if (!(x instanceof T t)) return;».`],
["Does pattern matching replace polymorphism?", `No. Polymorphism is best when behaviour belongs to the types and the hierarchy is open. Pattern matching suits operations over closed sets of data types (with sealed classes), external operations you can't add to the types, and heterogeneous inputs like messages.`]
]
},

helpfulnpe: {
title: "Helpful NullPointerExceptions (Java 14)",
en: [
["What it is", `JEP 358: NPE messages now describe **exactly what was null**: «Cannot invoke "String.length()" because the return value of "Customer.getAddress()" is null» or «because "orders[2]" is null». Enabled by default since Java 15 (opt-in with «-XX:+ShowCodeDetailsInExceptionMessages» in 14).`],
["The problem it solves", `In a chain like «a.b().c().d()», the old NPE gave only a line number — you couldn't tell which call returned null, especially from production logs where reproducing is hard.`],
["How it works internally", `The message is computed **lazily** — only when «getMessage()» is called — by analysing the bytecode of the failing method around the faulting instruction to reconstruct the null expression. So there's no cost unless the message is used. Local variable names appear only if the class was compiled with «-g» (debug info); otherwise you see «<local4>».`],
["Architect's view", `A free observability upgrade: faster root-cause analysis from production logs. It doesn't remove the need for null-safety design — use Optional returns, validation at boundaries («Objects.requireNonNull» with messages), non-null-by-default annotations (JSpecify), and immutable objects constructed in valid states.`],
["Pitfalls & best practices", `- The message may reveal code structure (method/field names) — don't return raw exception messages to API clients.
- For JVM-optimised "fast throw" NPEs (hot code) the stack trace may be omitted; use «-XX:-OmitStackTraceInFastThrow» when diagnosing.`]
],
te: [
["ఇది ఏమిటి?", `Java 14 నుంచి NPE message **ఖచ్చితంగా ఏది null** అయిందో చెబుతుంది: «Cannot invoke "String.length()" because the return value of "Customer.getAddress()" is null». Java 15 నుంచి default గా on.`],
["ఏ సమస్యను పరిష్కరిస్తుంది?", `«a.b().c().d()» లాంటి chain లో పాత NPE కేవలం line number ఇచ్చేది — ఏ call null ఇచ్చిందో తెలియదు, ముఖ్యంగా production logs లో.`],
["లోపల ఎలా పనిచేస్తుంది?", `Message «getMessage()» పిలిచినప్పుడే (lazily) bytecode ని విశ్లేషించి తయారవుతుంది — అవసరం లేకపోతే ఖర్చు లేదు. Local variable పేర్లు «-g» తో compile చేస్తేనే కనిపిస్తాయి.`],
["ఆర్కిటెక్ట్ దృష్టిలో", `ఉచితంగా వచ్చిన debugging మెరుగుదల. కానీ null-safety design అవసరం తగ్గదు: Optional returns, boundary validation, JSpecify annotations, valid state లో objects తయారీ.`],
["జాగ్రత్తలు & బెస్ట్ ప్రాక్టీసులు", `- Exception messages ని API clients కి నేరుగా పంపకండి — code structure బయటపడుతుంది.`]
],
ex: [
["Message comparison", `record Address(String city) {}
record Customer(Address address) {}
Customer c = new Customer(null);
c.address().city().length();

// Java 8:
// java.lang.NullPointerException
//     at Main.main(Main.java:5)

// Java 15+:
// java.lang.NullPointerException: Cannot invoke "Address.city()"
//   because the return value of "Customer.address()" is null`, null]
],
qa: [
["What are helpful NullPointerExceptions?", `JEP 358 (Java 14, default since 15): NPE messages that name the null expression (method return, field, array element or local) and the failed operation, computed lazily from bytecode.`],
["Is there a performance cost?", `No meaningful cost: the detailed message is computed only when getMessage() is called on the exception.`]
]
},

sealed: {
title: "Sealed classes and interfaces (preview 15–16, permanent Java 17)",
en: [
["What it is", `A sealed type restricts **which classes may extend or implement it**: «sealed interface Shape permits Circle, Square, Rectangle {}». Each permitted subclass must be «final», «sealed» (further restricted) or «non-sealed» (re-opened). Permitted subclasses must be in the same module (or same package in the unnamed module). If all subtypes are in the same file, «permits» can be omitted.`],
["The problem it solves", `Before, a class was either open to everyone or final. There was no way to say "a Payment is exactly Card, UPI or Wallet" — so code handling all cases couldn't be checked for completeness, and APIs couldn't prevent unexpected implementations. Sealing models **closed domains** precisely.`],
["How it works internally", `The class file carries a «PermittedSubclasses» attribute; the **JVM enforces** it at class-loading time — a non-permitted class trying to extend fails with «IncompatibleClassChangeError», even if generated at runtime. Reflection: «Class.isSealed()», «getPermittedSubclasses()». The compiler uses the permitted list for **exhaustiveness** in pattern-matching switch (Java 21).`],
["Architect's view", `Sealed + records + pattern switch = **algebraic data types** (sum and product types):
- Model **domain states and results** explicitly: «sealed interface PaymentResult permits Approved, Declined, PendingReview». Callers must handle every case — the compiler tells you when a new state is added.
- Replace error-prone status codes/flags and "Result" objects with nulls.
- Great for commands/events in event-driven systems, AST nodes in parsers, API response variants.
- Use OO polymorphism when new *types* are added often; use sealed + pattern matching when new *operations* are added often over a stable set of types (the expression problem).`],
["Pitfalls & best practices", `- Adding a new permitted subtype is a breaking change for consumers with exhaustive switches — good inside a codebase, careful in public libraries.
- «non-sealed» re-opens the hierarchy and weakens exhaustiveness; use deliberately.
- Keep permitted types close (same file/package) for readability.`]
],
te: [
["ఇది ఏమిటి?", `Sealed type ని **ఏ classes మాత్రమే extend/implement చేయవచ్చో** నిర్ణయిస్తుంది: «sealed interface Shape permits Circle, Square {}». ప్రతి permitted subclass «final», «sealed», లేదా «non-sealed» గా ఉండాలి.`],
["ఏ సమస్యను పరిష్కరిస్తుంది?", `ముందు class అందరికీ తెరిచి ఉంటుంది లేదా final. "Payment అంటే Card, UPI, Wallet మాత్రమే" అని చెప్పే మార్గం లేదు. Sealing **మూసిన domains** ని ఖచ్చితంగా model చేస్తుంది — అన్ని cases handle చేశామో compiler check చేయగలదు.`],
["లోపల ఎలా పనిచేస్తుంది?", `Class file లో «PermittedSubclasses» attribute ఉంటుంది; **JVM** load సమయంలో అమలు చేస్తుంది — runtime లో తయారైన class కూడా దాటలేదు. Java 21 pattern switch లో exhaustiveness కి compiler ఈ list ని వాడుతుంది.`],
["ఆర్కిటెక్ట్ దృష్టిలో", `Sealed + records + pattern switch = **algebraic data types**:
- «sealed interface PaymentResult permits Approved, Declined, PendingReview» — ప్రతి caller అన్ని cases handle చేయాలి; కొత్త state జోడిస్తే compiler చెబుతుంది.
- Status codes, flags, null results బదులు స్పష్టమైన types.
- Commands/events, parsers, API responses కి అద్భుతం.
- కొత్త types తరచుగా వస్తే polymorphism; కొత్త operations తరచుగా వస్తే sealed + pattern matching.`],
["జాగ్రత్తలు & బెస్ట్ ప్రాక్టీసులు", `- కొత్త permitted subtype జోడించడం consumers కి breaking change — public libraries లో జాగ్రత్త.
- «non-sealed» hierarchy ని మళ్ళీ తెరుస్తుంది — ఆలోచించి వాడండి.`]
],
ex: [
["A closed result type", `public sealed interface PaymentResult permits Approved, Declined, PendingReview {}
public record Approved(String txnId) implements PaymentResult {}
public record Declined(String reason, boolean retryable) implements PaymentResult {}
public record PendingReview(Duration eta) implements PaymentResult {}

// Java 21: exhaustive switch, no default needed
String message(PaymentResult r) {
    return switch (r) {
        case Approved a      -> "Paid: " + a.txnId();
        case Declined d when d.retryable() -> "Please retry";
        case Declined d      -> "Declined: " + d.reason();
        case PendingReview p -> "Under review, ETA " + p.eta().toMinutes() + " min";
    };
}`, `Add «Refunded» to the permits list → «message» stops compiling until handled.`],
["final / sealed / non-sealed subclasses", `public sealed abstract class Vehicle permits Car, Truck, CustomVehicle {}
public final class Car extends Vehicle {}                                  // closed
public sealed class Truck extends Vehicle permits PickupTruck, SemiTruck {} // further restricted
public final class PickupTruck extends Truck {}
public final class SemiTruck extends Truck {}
public non-sealed class CustomVehicle extends Vehicle {}                   // open for extension`, null],
["Reflection", `System.out.println(PaymentResult.class.isSealed());   // true
Arrays.stream(PaymentResult.class.getPermittedSubclasses())
      .map(Class::getSimpleName).forEach(System.out::println);  // Approved, Declined, PendingReview`, null]
],
qa: [
["What are sealed classes and why were they introduced?", `Classes/interfaces that restrict their direct subtypes to an explicit list. They let you model closed hierarchies, communicate intent, enforce it in the JVM, and enable exhaustive pattern matching in switch.`],
["What modifiers must permitted subclasses use?", `Exactly one of final (no further subclasses), sealed (with its own permits) or non-sealed (open to any subclass).`],
["Sealed vs final vs enum?", `final: no subclasses. enum: a fixed set of *instances* (singletons) of one type. sealed: a fixed set of *subtypes*, each of which can have many instances with different data (e.g. records with fields). Sealed + records generalise enums to carry per-case data.`],
["How do sealed types help with exhaustiveness?", `In a switch over a sealed type, the compiler knows all permitted subtypes; if every subtype is covered, no default is needed, and adding a new subtype makes non-exhaustive switches fail to compile.`],
["When would you prefer polymorphism over sealed + pattern matching?", `When the set of types is open/extensible (plugins, third-party implementations) and the operations are stable — put behaviour in the types. Choose sealed + patterns when the set of types is stable and you frequently add new operations, or the operations belong outside the types (serialization, rendering, rules).`]
]
}

});
