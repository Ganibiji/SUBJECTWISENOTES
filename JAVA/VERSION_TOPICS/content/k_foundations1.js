// Knowledge base: core foundations (part 1)
// Format: { title, en:[[heading, body]], te:[[heading, body]], ex:[[title, code, note]], qa:[[question, answer]] }
// In bodies: lines starting with "- " become bullets, «x» becomes inline code, **x** is bold.
window.K = window.K || {};
Object.assign(K, {

basics: {
title: "Java fundamentals",
en: [
["What it is", `Java is a statically typed, object-oriented language that compiles to **platform-neutral bytecode**. The «javac» compiler turns «.java» source into «.class» files; the JVM loads that bytecode, verifies it, interprets it, and the JIT compiler turns hot code into native machine code at runtime.
- **JDK** = compiler, tools (javac, jar, jshell, jcmd, jfr) + runtime.
- **JRE** = the runtime part (JVM + class libraries). Since Java 11 it is no longer shipped separately; you build custom runtimes with «jlink».
- **JVM** = the engine that executes bytecode: class loader, bytecode verifier, interpreter, JIT (C1/C2), garbage collector.`],
["The problem it solves", `"Write once, run anywhere": the same bytecode runs on Windows, Linux and macOS. Static typing catches whole classes of bugs at compile time, and automatic memory management removes manual «free()» errors that plague C/C++.`],
["How it works internally", `- **Primitive types** (byte, short, int, long, float, double, char, boolean) hold raw values, live directly in stack frames or inside objects, and have fixed sizes on every platform (int is always 32-bit).
- **Reference types** hold a pointer-like reference to an object on the heap. «null» means "no object".
- **Local variables** live in the current thread's stack frame and must be definitely assigned before use; **fields** get default values (0, false, null).
- Arithmetic follows binary numeric promotion: «byte + byte» becomes «int»; integer overflow wraps silently; integer division truncates.
- «==» on primitives compares values; on references it compares identity.`],
["Architect's view", `Fundamentals decide correctness long before frameworks do. Money should never be «double» (binary floating point cannot represent 0.1 exactly) — use «BigDecimal» or long minor units (paise/cents). Choose «long» for IDs and timestamps, because «int» overflows at ~2.1 billion. Prefer small, intention-revealing methods and immutable locals («final» or effectively final) — they make code easier to reason about under concurrency. Team-level: enforce formatting, static analysis (SpotBugs, Error Prone, Sonar) and compiler warnings as errors in CI.`],
["Pitfalls & best practices", `- Silent overflow: «Integer.MAX_VALUE + 1» becomes negative. Use «Math.addExact» when overflow must be detected.
- «0.1 + 0.2 != 0.3» with double.
- Autoboxing: «Integer a = 127, b = 127; a == b» is true (cache), but 128 is false. Compare wrappers with «equals».
- Unboxing a null «Integer» throws NullPointerException.
- Use «switch» / early returns to keep nesting shallow; avoid magic numbers — use named constants or enums.`]
],
te: [
["ఇది ఏమిటి?", `Java ఒక statically typed, object-oriented భాష. «javac» compiler మన «.java» కోడ్‌ని **bytecode** («.class») గా మారుస్తుంది. ఆ bytecode‌ని JVM లోడ్ చేసి, verify చేసి, నడుపుతుంది. ఎక్కువసార్లు నడిచే కోడ్‌ని JIT compiler నేరుగా machine code గా మార్చి వేగం పెంచుతుంది.
- **JDK** = కోడ్ రాయడానికి, compile చేయడానికి కావాల్సిన tools + runtime.
- **JRE** = కేవలం నడపడానికి కావాల్సిన భాగం (JVM + libraries).
- **JVM** = bytecode‌ని నడిపే engine.`],
["ఏ సమస్యను పరిష్కరిస్తుంది?", `ఒకసారి compile చేసిన bytecode Windows, Linux, Mac — ఎక్కడైనా నడుస్తుంది. Static typing వల్ల చాలా తప్పులు compile సమయంలోనే బయటపడతాయి. Garbage collector ఉండటం వల్ల memory‌ని మనమే free చేయాల్సిన అవసరం లేదు.`],
["లోపల ఎలా పనిచేస్తుంది?", `- **Primitive types** (int, long, double, boolean...) నేరుగా విలువను దాచుకుంటాయి. int ఎప్పుడూ 32-bit — platform మారినా మారదు.
- **Reference types** heap‌లో ఉన్న object‌కి ఒక reference (చిరునామా లాంటిది) మాత్రమే దాచుకుంటాయి.
- Local variables thread యొక్క stack frame‌లో ఉంటాయి; వాడే ముందు విలువ ఇవ్వాలి. Fields‌కి default విలువలు (0, false, null) వస్తాయి.
- «byte + byte» ఫలితం «int» అవుతుంది. Integer overflow అయితే error రాదు — విలువ తిరిగి negative అవుతుంది.`],
["ఆర్కిటెక్ట్ దృష్టిలో", `డబ్బు లెక్కలకు ఎప్పుడూ «double» వాడకూడదు — «BigDecimal» లేదా paise‌లో «long» వాడాలి. IDs, timestamps కోసం «long» వాడండి, ఎందుకంటే int సుమారు 210 కోట్ల దగ్గర overflow అవుతుంది. చిన్న methods, మార్చని (final) variables కోడ్‌ని సులభంగా అర్థమయ్యేలా, thread-safe గా చేస్తాయి. టీమ్ స్థాయిలో static analysis tools (Sonar, SpotBugs) CI‌లో తప్పనిసరి చేయాలి.`],
["జాగ్రత్తలు & బెస్ట్ ప్రాక్టీసులు", `- «Integer.MAX_VALUE + 1» negative అవుతుంది — అవసరమైతే «Math.addExact» వాడండి.
- Wrapper objects‌ని «==» తో పోల్చకండి; «equals» వాడండి (127 వరకు cache వల్ల true వస్తుంది, 128 కి false).
- null «Integer» ని unbox చేస్తే NullPointerException వస్తుంది.
- Magic numbers బదులు constants లేదా enums వాడండి.`]
],
ex: [
["Compile, run and the main method", `// File: Billing.java
public class Billing {
    static final double GST_RATE = 0.18;          // named constant, not a magic number

    public static void main(String[] args) {
        int quantity = 3;
        double unitPrice = 199.0;
        double subtotal = quantity * unitPrice;    // int promoted to double
        double total = subtotal + subtotal * GST_RATE;
        System.out.printf("Total = %.2f%n", total); // Total = 704.46
    }
}
// $ javac Billing.java   -> produces Billing.class (bytecode)
// $ java Billing         -> JVM loads, verifies, runs main`, `The JVM looks for «public static void main(String[])» as the entry point (Java 25 also allows instance «void main()»). «printf» avoids the ugly floating-point tail when printing.`],
["Overflow, integer division and money", `int big = Integer.MAX_VALUE;
System.out.println(big + 1);              // -2147483648 (silent wrap)
// Math.addExact(big, 1);                 // throws ArithmeticException

System.out.println(7 / 2);                // 3   (integer division)
System.out.println(7 / 2.0);              // 3.5

System.out.println(0.1 + 0.2);            // 0.30000000000000004
BigDecimal a = new BigDecimal("0.1");
BigDecimal b = new BigDecimal("0.2");
System.out.println(a.add(b));             // 0.3 — use for money`, `Always build BigDecimal from a **String**, not a double: «new BigDecimal(0.1)» already carries the binary error.`],
["Autoboxing traps", `Integer x = 127, y = 127;
System.out.println(x == y);        // true  (Integer cache -128..127)
Integer p = 128, q = 128;
System.out.println(p == q);        // false (different objects)
System.out.println(p.equals(q));   // true

Integer missing = null;
// int n = missing;                // NullPointerException on unboxing`, `Hot loops that box/unbox (e.g. «List<Integer>» sums) create garbage; prefer primitive arrays or «IntStream» for heavy numeric work.`]
],
qa: [
["What is the difference between JDK, JRE and JVM?", `**JVM** executes bytecode (class loading, verification, interpretation, JIT, GC). **JRE** = JVM + standard class libraries, i.e. what you need to *run*. **JDK** = JRE + development tools (javac, jar, javadoc, jshell, jlink, jcmd). Since Java 11 there is no separate JRE download; teams use «jlink» to build a trimmed custom runtime for containers.`],
["Why is Java called platform independent? Is the JVM platform independent?", `Java *bytecode* is platform independent — the same «.class» file runs anywhere. The **JVM itself is platform specific**: there is a different JVM build for each OS/CPU, and it translates bytecode to that machine's instructions.`],
["Primitive vs reference types — what is stored where?", `A primitive holds the value itself. A reference holds the address of an object that lives on the heap. Local variables (both kinds) live in the thread's stack frame; objects and their fields live on the heap (escape analysis may optimise some allocations away). Comparing references with «==» checks identity, not content.`],
["What happens on integer overflow in Java?", `It wraps around silently using two's-complement arithmetic — no exception. Use «Math.addExact/multiplyExact» to get an «ArithmeticException», or use «long»/«BigInteger» for larger ranges.`],
["Why should you not use double for currency?", `double is binary floating point and cannot represent most decimal fractions exactly (0.1 is a repeating binary fraction), so rounding errors accumulate. Use «BigDecimal» (constructed from String, with explicit «RoundingMode») or store amounts as «long» minor units.`],
["What is the Integer cache?", `«Integer.valueOf» (used by autoboxing) returns cached instances for -128 to 127, so «==» happens to work there and fails outside it. The upper bound is tunable with «-XX:AutoBoxCacheMax». Never rely on it — use «equals».`],
["What is JIT compilation and why does Java 'warm up'?", `The JVM starts by interpreting bytecode while profiling it. Methods that become hot are compiled by C1 (fast, light optimisation) then C2 (aggressive optimisation using profile data like inlining and escape analysis). Until that happens performance is lower, which is why benchmarks need warm-up and why startup-sensitive apps use CDS/AOT caches or GraalVM native images.`]
]
},

oop: {
title: "OOP: class, object and four pillars",
en: [
["What it is", `Object-oriented programming models software as **objects** that combine state (fields) and behaviour (methods). A **class** is the blueprint; an **object** is an instance created with «new». The four pillars:
- **Encapsulation** — hide state, expose only valid operations, protect invariants.
- **Abstraction** — callers depend on *what* (an interface/contract) not *how*.
- **Inheritance** — a subtype reuses and specialises a supertype ("is-a").
- **Polymorphism** — one reference type, many runtime implementations; the JVM picks the method at runtime (dynamic dispatch).`],
["The problem it solves", `Large systems fail because every piece of code can change every piece of data. OOP draws boundaries: an «Account» object owns its balance and only allows «deposit»/«withdraw» that keep the balance valid. Polymorphism lets you add a new payment type without editing existing checkout code (Open/Closed Principle).`],
["How it works internally", `- Each object on the heap has a header (mark word + class pointer) followed by its fields.
- Instance methods are invoked with «invokevirtual»/«invokeinterface»; the JVM uses a **vtable/itable** to find the override for the actual runtime class. The JIT often devirtualises and inlines monomorphic calls, so polymorphism is usually free.
- **Overloading** is resolved at compile time (by static argument types); **overriding** at runtime (by object type).
- Constructors chain: every constructor first calls «super(...)» (implicitly or explicitly), so the parent part is initialised first.
- Static methods are not polymorphic — they are *hidden*, not overridden.`],
["Architect's view", `OOP done well is about **responsibilities and contracts**, not deep class trees.
- Favour **composition over inheritance**: inheritance couples a subclass to its parent's implementation details (fragile base class problem).
- Program to interfaces («List», «PaymentGateway»), inject implementations (dependency inversion) — this enables testing with fakes and swapping vendors.
- Keep domain objects rich (behaviour + invariants) instead of anemic getters/setters with logic scattered in services.
- Apply SOLID: Single responsibility, Open/closed, Liskov substitution, Interface segregation, Dependency inversion.
- Modern Java adds **records** (data), **sealed** types (closed hierarchies) and **pattern matching** — a data-oriented style that complements OOP.`],
["Pitfalls & best practices", `- Don't expose mutable internals (return copies or unmodifiable views).
- Don't call overridable methods from constructors — the subclass override runs before the subclass fields are initialised.
- Inheritance for code reuse only ("Stack extends Vector") is a classic mistake.
- Make classes «final» unless designed for extension; document extension points.
- Liskov: a «Square extends Rectangle» that breaks «setWidth» semantics violates substitutability.`]
],
te: [
["ఇది ఏమిటి?", `OOP లో software ని **objects** గా చూస్తాం — ప్రతి object కి తన data (fields) మరియు పనులు (methods) ఉంటాయి. **Class** అంటే blueprint (నమూనా); **object** అంటే «new» తో తయారైన అసలు వస్తువు. నాలుగు స్తంభాలు:
- **Encapsulation** — data ని దాచి, సరైన operations మాత్రమే బయటకు ఇవ్వడం.
- **Abstraction** — ఏం చేస్తుందో మాత్రమే చూపించి, ఎలా చేస్తుందో దాచడం.
- **Inheritance** — parent class ని reuse చేసి ప్రత్యేకంగా మార్చడం ("is-a" సంబంధం).
- **Polymorphism** — ఒకే reference type, runtime లో వేర్వేరు implementations.`],
["ఏ సమస్యను పరిష్కరిస్తుంది?", `పెద్ద system లో ఎవరైనా ఏ data నైనా మార్చగలిగితే bugs పెరుగుతాయి. OOP హద్దులు గీస్తుంది: «Account» object తన balance ని తానే కాపాడుకుంటుంది, «withdraw» లో negative balance రాకుండా చూసుకుంటుంది. కొత్త payment type (UPI, Card) జోడించాలంటే పాత checkout కోడ్ మార్చాల్సిన అవసరం లేదు — ఇదే polymorphism బలం.`],
["లోపల ఎలా పనిచేస్తుంది?", `- Heap లో ప్రతి object కి header (class pointer మొదలైనవి) + fields ఉంటాయి.
- Override చేసిన method ని JVM runtime లో object యొక్క అసలు class చూసి ఎంచుకుంటుంది (vtable ద్వారా) — దీన్నే dynamic dispatch అంటారు.
- **Overloading** compile సమయంలో నిర్ణయమవుతుంది; **Overriding** runtime లో.
- ప్రతి constructor మొదట «super(...)» ని పిలుస్తుంది — parent భాగం ముందు సిద్ధమవుతుంది.
- Static methods override కావు, hide అవుతాయి.`],
["ఆర్కిటెక్ట్ దృష్టిలో", `మంచి OOP అంటే లోతైన class hierarchies కాదు — స్పష్టమైన బాధ్యతలు, contracts.
- **Inheritance కంటే composition** మేలు: inheritance parent లోపలి వివరాలకు గట్టిగా కట్టేస్తుంది.
- Interfaces కి program చేయండి, implementations ని inject చేయండి — testing సులభం, vendor మార్చడం సులభం.
- SOLID principles పాటించండి.
- Modern Java లో records, sealed classes, pattern matching కూడా OOP తో కలిసి వాడతాం.`],
["జాగ్రత్తలు & బెస్ట్ ప్రాక్టీసులు", `- లోపలి mutable list ని నేరుగా return చేయకండి — copy లేదా unmodifiable view ఇవ్వండి.
- Constructor లోంచి override అయ్యే methods పిలవకండి.
- కేవలం code reuse కోసం inheritance వాడకండి.
- Extension కోసం design చేయని class ని «final» చేయండి.`]
],
ex: [
["Encapsulation protecting an invariant", `public final class BankAccount {
    private final String id;
    private BigDecimal balance = BigDecimal.ZERO;   // never exposed directly

    public BankAccount(String id) { this.id = Objects.requireNonNull(id); }

    public void deposit(BigDecimal amount) {
        if (amount.signum() <= 0) throw new IllegalArgumentException("amount must be > 0");
        balance = balance.add(amount);
    }

    public void withdraw(BigDecimal amount) {
        if (amount.compareTo(balance) > 0) throw new IllegalStateException("insufficient funds");
        balance = balance.subtract(amount);
    }

    public BigDecimal balance() { return balance; }  // BigDecimal is immutable: safe to return
}`, `There is no «setBalance». The only way to change state is through operations that enforce the rule "balance never goes negative".`],
["Polymorphism + dependency inversion", `interface PaymentGateway {
    PaymentResult pay(Order order);
}
class CardGateway implements PaymentGateway {
    public PaymentResult pay(Order o) { /* call card network */ return PaymentResult.ok(); }
}
class UpiGateway implements PaymentGateway {
    public PaymentResult pay(Order o) { /* call UPI PSP */ return PaymentResult.ok(); }
}

class CheckoutService {
    private final PaymentGateway gateway;           // depends on abstraction
    CheckoutService(PaymentGateway gateway) { this.gateway = gateway; }
    PaymentResult checkout(Order o) { return gateway.pay(o); } // dynamic dispatch
}

new CheckoutService(new UpiGateway()).checkout(order);`, `Adding «WalletGateway» needs zero changes in «CheckoutService» (Open/Closed). In tests you inject a fake gateway.`],
["Composition over inheritance", `// BAD: inherits every HashSet method, and addAll() internally calls add() -> double counting
class CountingSet<E> extends HashSet<E> {
    int added;
    @Override public boolean add(E e) { added++; return super.add(e); }
    @Override public boolean addAll(Collection<? extends E> c) { added += c.size(); return super.addAll(c); }
}

// GOOD: wrap (forwarding / decorator)
class CountingSet2<E> {
    private final Set<E> delegate = new HashSet<>();
    private int added;
    boolean add(E e) { added++; return delegate.add(e); }
    boolean addAll(Collection<? extends E> c) { c.forEach(this::add); return true; }
    int added() { return added; }
}`, `The inheritance version depends on HashSet's *internal* implementation (whether addAll calls add). The composed version only depends on the public contract.`],
["Overloading vs overriding", `class Animal { String sound() { return "..."; } }
class Dog extends Animal { @Override String sound() { return "Woof"; } }

class Printer {
    static void print(Animal a) { System.out.println("Animal: " + a.sound()); }
    static void print(Dog d)    { System.out.println("Dog: " + d.sound()); }
}

Animal a = new Dog();
Printer.print(a);   // "Animal: Woof"
// overload chosen at COMPILE time by static type (Animal),
// override chosen at RUN time by object type (Dog).`, null]
],
qa: [
["Explain the four pillars of OOP with a real example.", `Using a payments module: **Encapsulation** — «Account» hides balance and exposes «withdraw» that enforces limits. **Abstraction** — checkout depends on a «PaymentGateway» interface. **Inheritance** — «PremiumAccount extends Account» adds an overdraft limit. **Polymorphism** — «gateway.pay(order)» runs Card or UPI logic depending on the injected object.`],
["Abstract class vs interface — when do you choose which?", `Interface: a pure contract/capability; a class can implement many; since Java 8 can have default/static methods, since 9 private methods, but no instance state. Abstract class: shares **state and constructor logic** among closely related types; single inheritance only. Rule of thumb: start with an interface; add an abstract skeletal class (like «AbstractList») only to share implementation.`],
["Why prefer composition over inheritance?", `Inheritance breaks encapsulation — the subclass depends on the parent's implementation details and can break when the parent changes (fragile base class). Composition depends only on public contracts, can be changed at runtime, and allows combining behaviours (decorators). Use inheritance only for a genuine, stable "is-a" relationship that satisfies Liskov substitution.`],
["Can we override static or private methods?", `No. Private methods are not visible to subclasses, so a same-named method is a new method. Static methods are bound at compile time; a same-signature static method in a subclass *hides* the parent one — calls are resolved by the reference type, not the object.`],
["What is the Liskov Substitution Principle? Give a violation.", `Subtypes must be usable wherever the base type is expected without breaking correctness. Classic violation: «Square extends Rectangle» — setting width also changes height, so code that sets width=5, height=4 and expects area 20 breaks. Another: a «ReadOnlyList» that throws on «add» while implementing «List».`],
["Why is calling an overridable method in a constructor dangerous?", `The parent constructor runs before subclass field initialisers. If it calls an overridden method, that method executes on a half-built subclass object and sees default values (null/0) — leading to NPEs or wrong state.`],
["What is dynamic dispatch and does it hurt performance?", `At runtime the JVM selects the overriding method based on the object's actual class, via vtables/itables. The JIT profiles call sites: monomorphic/bimorphic sites are inlined with a cheap type guard, so in practice the cost is near zero. Megamorphic sites (many implementations) remain virtual calls.`]
]
},

strings: {
title: "String, StringBuilder and immutability",
en: [
["What it is", `«String» is an immutable sequence of characters. Every "modifying" method («concat», «replace», «toUpperCase») returns a **new** String. «StringBuilder» is a mutable, resizable buffer for building text; «StringBuffer» is the older synchronized variant.`],
["The problem it solves", `Immutability makes strings safe to share between threads, safe as HashMap keys (hash can be cached), and safe for security-sensitive values like class names, file paths and URLs that are validated once and must not change afterwards. It also enables the **string pool** — identical literals share one object.`],
["How it works internally", `- Since Java 9 (**Compact Strings**), a String stores a «byte[]» plus a coder flag: LATIN-1 (1 byte/char) when possible, otherwise UTF-16 (2 bytes/char). This roughly halves memory for typical text.
- The «hash» field is computed lazily and cached.
- **String pool**: literals and «intern()»ed strings live in a JVM-wide table (on the heap since Java 7). «"a" == "a"» is true; «new String("a") == "a"» is false.
- Compile-time constants are folded: «"Ja" + "va"» becomes «"Java"» in bytecode.
- Since Java 9, «+» concatenation compiles to «invokedynamic» (StringConcatFactory), which generates an optimal strategy at runtime — no need to hand-convert simple «a + b + c» to StringBuilder.
- G1 can **deduplicate** identical String backing arrays («-XX:+UseStringDeduplication»).`],
["Architect's view", `Strings are often the #1 object type in heap dumps. At scale:
- Avoid building strings in hot paths you don't need (e.g. logging with parameterised messages «log.debug("id={}", id)» instead of concatenation).
- Avoid «intern()» on unbounded input (memory and contention risk); use your own canonicalising map or enums for small known sets.
- Treat passwords as «char[]» and clear them after use — Strings linger in memory and may appear in heap dumps.
- Always be explicit about encoding at system boundaries («StandardCharsets.UTF_8»).
- Large text assembly (reports, CSV) → StringBuilder with an initial capacity, or stream directly to a «Writer».`],
["Pitfalls & best practices", `- «==» compares references; use «equals» / «equalsIgnoreCase». Put the literal first («"YES".equals(input)») to avoid NPE.
- String concatenation inside loops creates O(n²) copying — use StringBuilder.
- «substring» no longer shares the parent array (since 7u6) — it copies.
- «split» takes a regex: «split(".")» returns an empty array; use «split("\\\\.")» or «Pattern.quote».
- Use «isBlank()» (Java 11) instead of «trim().isEmpty()»; «strip()» is Unicode-aware, «trim()» is not.`]
],
te: [
["ఇది ఏమిటి?", `«String» అనేది మార్చలేని (immutable) అక్షరాల వరుస. «concat», «replace», «toUpperCase» వంటి methods అసలు String ని మార్చవు — కొత్త String ని తిరిగి ఇస్తాయి. «StringBuilder» మార్చగలిగే buffer; ఎక్కువసార్లు text కలపాలంటే అది వాడతాం. «StringBuffer» అదే కానీ synchronized (పాతది, నెమ్మది).`],
["ఏ సమస్యను పరిష్కరిస్తుంది?", `Immutable కాబట్టి threads మధ్య ఎటువంటి lock లేకుండా పంచుకోవచ్చు; HashMap key గా సురక్షితం (hash ని ఒకసారి లెక్కించి దాచుకోవచ్చు); file path, URL, class name వంటి security విలువలు check చేసిన తర్వాత ఎవరూ మార్చలేరు. **String pool** వల్ల ఒకే literal కి ఒకే object — memory ఆదా.`],
["లోపల ఎలా పనిచేస్తుంది?", `- Java 9 నుంచి **Compact Strings**: లోపల «byte[]» ఉంటుంది; English లాంటి text కి ఒక్కో అక్షరానికి 1 byte, లేకపోతే 2 bytes. Memory దాదాపు సగం తగ్గుతుంది.
- hashCode ని మొదటిసారి లెక్కించి cache చేస్తుంది.
- Literals pool లో ఉంటాయి: «"a" == "a"» true, కానీ «new String("a") == "a"» false.
- «"Ja" + "va"» compile సమయంలోనే «"Java"» అవుతుంది.
- Java 9 నుంచి «+» concatenation invokedynamic ద్వారా runtime లో optimize అవుతుంది.`],
["ఆర్కిటెక్ట్ దృష్టిలో", `Heap dump లో ఎక్కువగా కనిపించేవి Strings. పెద్ద systems లో:
- Logging లో «log.debug("id={}", id)» లాంటి parameterized messages వాడండి — అవసరం లేకపోతే String తయారవదు.
- అపరిమిత input పై «intern()» వాడకండి.
- Passwords ని «char[]» లో ఉంచి వాడిన తర్వాత clear చేయండి — String heap dump లో కనిపించవచ్చు.
- System హద్దుల వద్ద encoding ని స్పష్టంగా («UTF_8») ఇవ్వండి.`],
["జాగ్రత్తలు & బెస్ట్ ప్రాక్టీసులు", `- పోల్చడానికి «equals» వాడండి, «==» కాదు. «"YES".equals(input)» అని literal ముందు పెడితే NPE రాదు.
- Loop లో «+=» తో String కలిపితే O(n²) — StringBuilder వాడండి.
- «split(".")» regex కాబట్టి ఖాళీ array వస్తుంది — «split("\\\\.")» వాడాలి.
- «trim()» కంటే «strip()» / «isBlank()» (Java 11) మేలు — Unicode spaces కూడా గుర్తిస్తాయి.`]
],
ex: [
["Immutability and the pool", `String a = "Java";
String b = "Java";
String c = new String("Java");
System.out.println(a == b);          // true  (same pooled literal)
System.out.println(a == c);          // false (new heap object)
System.out.println(a.equals(c));     // true  (same content)
System.out.println(a == c.intern()); // true  (intern returns pooled instance)

String s = "core";
s.toUpperCase();                     // result discarded!
System.out.println(s);               // core
s = s.toUpperCase();                 // re-assign the reference
System.out.println(s);               // CORE`, `The object never changes; only the variable is re-pointed to a new String.`],
["StringBuilder for loops", `// O(n^2): each += copies the whole accumulated string
String slow = "";
for (int i = 0; i < 10_000; i++) slow += i;

// O(n): one growing buffer, pre-sized to avoid re-allocation
StringBuilder sb = new StringBuilder(50_000);
for (int i = 0; i < 10_000; i++) sb.append(i).append(',');
sb.setLength(sb.length() - 1);       // drop trailing comma
String fast = sb.toString();

// Often simplest of all:
String joined = IntStream.range(0, 10_000).mapToObj(Integer::toString)
                         .collect(Collectors.joining(","));`, null],
["Safe comparisons and splitting", `String input = null;
// input.equals("YES");               // NPE
System.out.println("YES".equals(input));            // false, no NPE
System.out.println(Objects.equals(input, "YES"));   // false

String ip = "192.168.1.10";
System.out.println(ip.split(".").length);           // 0 — "." is a regex!
System.out.println(ip.split("\\\\.").length);         // 4
System.out.println(Arrays.toString(ip.split(Pattern.quote(".")))); // [192, 168, 1, 10]`, null]
],
qa: [
["Why is String immutable in Java?", `(1) **Security** — validated values (paths, URLs, class names) cannot be changed after the check. (2) **Thread safety** — share freely without synchronization. (3) **Hash caching** — hashCode computed once, ideal for HashMap keys. (4) **String pool** — sharing literals is only safe if they can't change. (5) Class loading relies on immutable names.`],
[`How many objects are created by «String s = new String("hello");»?`, `Up to two: the literal "hello" in the string pool (only if not already there — created at class load/resolution time), and one new String object on the heap from «new». Since Java 7u6+/9 the backing array may be shared with the literal.`],
["StringBuilder vs StringBuffer vs String?", `String: immutable, thread-safe by nature. StringBuilder: mutable, not synchronized, fastest for single-threaded building (the normal choice). StringBuffer: mutable and synchronized — legacy; rarely needed because builders are almost always confined to one thread.`],
["What are Compact Strings?", `Java 9 changed String's storage from «char[]» (2 bytes/char) to «byte[]» + coder. If all characters fit in LATIN-1, 1 byte per char is used; otherwise UTF-16. Reduces heap usage of string-heavy apps by 10–15% overall, transparently.`],
["What does intern() do and when would you use it?", `Returns the canonical pooled instance for the string's content, adding it if absent. Useful for deduplicating a *bounded* set of repeated values (e.g. country codes parsed from files). Dangerous for unbounded input — grows the pool. G1 string deduplication or a custom map are often better choices.`],
["Is «+» in a loop still bad after Java 9's invokedynamic concatenation?", `Yes. Indy concat optimises a *single expression* like «a + b + c». In a loop each iteration still creates a new String and copies all previous content — O(n²). Use StringBuilder or «Collectors.joining».`],
["Why store passwords in char[] rather than String?", `A String can't be wiped and may stay in the heap (and the pool) until GC, appearing in heap dumps or memory scans. A char[] can be overwritten with zeros right after use. APIs like «Console.readPassword» and «KeyStore» use char[] for this reason.`]
]
},

arrays: {
title: "Arrays and multidimensional arrays",
en: [
["What it is", `An array is a **fixed-length, contiguous, index-based** container of elements of one type. «int[]» stores primitives inline; «String[]» stores references. Length is fixed at creation and read with «arr.length». Arrays are objects: they live on the heap, have a header with the length, and are covariant («String[]» is a subtype of «Object[]»).`],
["The problem it solves", `Arrays give O(1) random access and excellent CPU-cache locality, which makes them the fastest structure for numeric and sequential work. They are the foundation of ArrayList, HashMap buckets, ArrayDeque, and most algorithms (two pointers, sliding window, prefix sums, binary search, DP tables).`],
["How it works internally", `- Element address = base + index × elementSize, hence O(1) access.
- Every access is bounds-checked → «ArrayIndexOutOfBoundsException». The JIT eliminates many checks in simple loops.
- Default values: 0, false, null.
- A 2D array is an **array of arrays** — rows are separate objects and can be jagged (different lengths). Iterate row-major («for row → for col») for cache friendliness.
- Covariance is checked at runtime: storing an Integer in an «Object[]» that is really a «String[]» throws «ArrayStoreException».`],
["Architect's view", `- Primitive arrays avoid boxing: a «long[1_000_000]» is ~8 MB; a «List<Long>» of the same values is ~3–4× bigger and slower to scan.
- Prefer collections in APIs (flexible, generic, immutable views); use arrays internally in hot paths, buffers and numeric kernels.
- Never return an internal array from a public method — callers can mutate it; return a copy or «List.of(...)».
- Generics and arrays don't mix well («new T[]» is illegal because of erasure) — another reason APIs use «List<T>».
- Big arrays (> half a G1 region) become humongous objects — watch out in latency-sensitive services.`],
["Pitfalls & best practices", `- Off-by-one: valid indexes are 0..length-1.
- «Arrays.asList(arr)» is fixed-size (add throws) and backed by the array.
- «Arrays.asList(intArray)» gives a List<int[]> with ONE element — use «Arrays.stream(intArray).boxed()».
- Compare contents with «Arrays.equals»/«Arrays.deepEquals», print with «Arrays.toString»/«deepToString».
- Copy with «Arrays.copyOf», «System.arraycopy» or «clone()» (shallow).`]
],
te: [
["ఇది ఏమిటి?", `Array అంటే ఒకే type విలువలను వరుసగా, index ఆధారంగా దాచుకునే **స్థిర పొడవు** గల container. «arr.length» తో పొడవు తెలుస్తుంది. Create చేసిన తర్వాత పొడవు మారదు. Arrays కూడా objects — heap లో ఉంటాయి.`],
["ఏ సమస్యను పరిష్కరిస్తుంది?", `ఏ index నైనా O(1) లో చేరవచ్చు, memory లో పక్కపక్కనే ఉండటం వల్ల CPU cache బాగా పనిచేస్తుంది. ArrayList, HashMap buckets, ArrayDeque — అన్నీ లోపల arrays మీదే నిర్మించబడ్డాయి. Two pointers, sliding window, binary search, DP — అన్ని algorithms కి ఆధారం.`],
["లోపల ఎలా పనిచేస్తుంది?", `- Element చిరునామా = base + index × size; అందుకే O(1).
- ప్రతి access కి bounds check ఉంటుంది — తప్పు index అయితే «ArrayIndexOutOfBoundsException».
- Default విలువలు: 0, false, null.
- 2D array అంటే **arrays యొక్క array** — ప్రతి row వేరే object, వేర్వేరు పొడవులు ఉండొచ్చు (jagged).
- «String[]» ని «Object[]» లో పెట్టి Integer store చేస్తే «ArrayStoreException».`],
["ఆర్కిటెక్ట్ దృష్టిలో", `- Primitive arrays లో boxing ఉండదు: «long[]» కంటే «List<Long>» 3–4 రెట్లు ఎక్కువ memory తీసుకుంటుంది.
- Public APIs లో collections వాడండి; లోపల వేగం కావాల్సిన చోట arrays వాడండి.
- లోపలి array ని బయటకు నేరుగా ఇవ్వకండి — copy ఇవ్వండి.
- Generics తో «new T[]» కుదరదు — అందుకే APIs «List<T>» వాడతాయి.`],
["జాగ్రత్తలు & బెస్ట్ ప్రాక్టీసులు", `- Index 0 నుంచి length-1 వరకే.
- «Arrays.asList(arr)» కి add చేస్తే exception — పొడవు స్థిరం.
- పోల్చడానికి «Arrays.equals», print కి «Arrays.toString» వాడండి.
- 2D array ని row-wise గా traverse చేయండి — cache కి మంచిది.`]
],
ex: [
["Basics, copy and print", `int[] scores = {70, 85, 90};
int[] copy = Arrays.copyOf(scores, 5);         // [70, 85, 90, 0, 0]
int max = Integer.MIN_VALUE, sum = 0;
for (int s : scores) { max = Math.max(max, s); sum += s; }
System.out.println(max + " " + (double) sum / scores.length); // 90 81.666...
System.out.println(Arrays.toString(copy));
System.out.println(scores.equals(new int[]{70,85,90}));       // false (identity)
System.out.println(Arrays.equals(scores, new int[]{70,85,90})); // true`, null],
["Jagged 2D array and row-major traversal", `int[][] triangle = new int[4][];
for (int r = 0; r < triangle.length; r++) {
    triangle[r] = new int[r + 1];               // each row is its own array
    triangle[r][0] = triangle[r][r] = 1;
    for (int c = 1; c < r; c++)
        triangle[r][c] = triangle[r-1][c-1] + triangle[r-1][c];
}
System.out.println(Arrays.deepToString(triangle));
// [[1], [1, 1], [1, 2, 1], [1, 3, 3, 1]]`, `Pascal's triangle — rows of different lengths are natural because a 2D array is an array of row references.`],
["Pattern: prefix sums for O(1) range queries", `int[] a = {3, 1, 4, 1, 5, 9};
int[] prefix = new int[a.length + 1];
for (int i = 0; i < a.length; i++) prefix[i + 1] = prefix[i] + a[i];

// sum of a[l..r] inclusive
int l = 1, r = 4;
System.out.println(prefix[r + 1] - prefix[l]);  // 1+4+1+5 = 11`, `Pre-computation trades O(n) memory for O(1) queries — a common analytics/reporting design trick.`],
["Arrays.asList traps", `String[] names = {"a", "b"};
List<String> view = Arrays.asList(names);
view.set(0, "z");                    // writes through to the array
System.out.println(names[0]);        // z
// view.add("c");                    // UnsupportedOperationException

int[] nums = {1, 2, 3};
System.out.println(Arrays.asList(nums).size());  // 1  (List<int[]>)
List<Integer> boxed = Arrays.stream(nums).boxed().toList(); // [1, 2, 3]`, null]
],
qa: [
["Array vs ArrayList?", `Array: fixed size, can hold primitives, covariant, slightly faster, no API. ArrayList: resizable (grows ~1.5×), generic and type-safe, only objects (boxing), rich API, integrates with streams/collections. Use ArrayList in APIs and business code, arrays for primitives in performance-critical or low-level code.`],
["Why can't you create a generic array like new T[10]?", `Arrays know their component type at runtime and check stores (ArrayStoreException), but generic type T is erased at runtime. The JVM can't create an array of an unknown type, so it's disallowed. Workarounds: «(T[]) new Object[n]» with care, «Array.newInstance(clazz, n)», or use «List<T>».`],
["What is array covariance and why is it considered a design flaw?", `«String[]» is a subtype of «Object[]», so you can assign it and then try to store an Integer — compiles but fails at runtime with ArrayStoreException. Generics were made invariant («List<String>» is not a «List<Object>») to catch this at compile time.`],
["How does ArrayList grow and what is its amortised cost?", `When full it allocates a new array ~1.5× the size and copies elements (Arrays.copyOf). A single add can be O(n), but amortised over many adds it's O(1). If you know the size, pass initial capacity to avoid repeated copying.`],
["How is a 2D array laid out in memory?", `As an array of references to separate row arrays. Rows aren't contiguous with each other, may be different lengths, and must be traversed row-first for cache locality. For performance-critical matrices, a flat 1D array indexed «r * cols + c» is often faster.`],
["Shallow vs deep copy of an array?", `«clone()», «Arrays.copyOf» and «System.arraycopy» copy element values — for object arrays that means copying *references*, so both arrays share the same objects (shallow). Deep copy requires copying each element (and each row for 2D arrays).`]
]
},

methods: {
title: "Methods, parameters and pass-by-value",
en: [
["What it is", `A method is a named unit of behaviour with a signature (name + parameter types), a return type and optional checked exceptions. Java is **always pass-by-value**: the method receives a copy of each argument. For objects, the value copied is the **reference**, so the method can mutate the shared object but cannot make the caller's variable point to a different object.`],
["The problem it solves", `Methods give abstraction and reuse: a well-named method replaces a block of code with an idea. Clear parameter contracts and return values make code testable, and pass-by-value semantics make it predictable what a call can and can't change.`],
["How it works internally", `- Each call pushes a **stack frame** with local variables (including parameters) and an operand stack; return pops it. Deep recursion → «StackOverflowError».
- Primitives are copied by value; references are copied by value (pointer copy).
- **Overloading** resolution happens at compile time, in phases: exact/widening match → boxing/unboxing → varargs.
- Varargs («String... args») is syntactic sugar for an array.
- The JIT **inlines** small hot methods, so small methods cost nothing at runtime — never avoid extraction for "performance".`],
["Architect's view", `- Methods should do one thing at one level of abstraction; aim for few parameters (≥4 is a smell → introduce a parameter object/record or builder).
- Prefer **pure functions** (output depends only on inputs, no side effects) for business rules: easy to test and parallelise.
- Command–query separation: a method either changes state or returns data, not both.
- Validate parameters at public boundaries («Objects.requireNonNull», precondition checks) and fail fast.
- Return empty collections/Optional instead of null; don't use boolean flags that switch behaviour («process(order, true)») — make two methods.`],
["Pitfalls & best practices", `- Reassigning a parameter inside the method has no effect outside.
- Mutating a passed-in collection is a hidden side effect — document it or copy defensively.
- Overloading with boxing/varargs can surprise (e.g. «remove(int index)» vs «remove(Object o)» on List<Integer>).
- Deep recursion on large inputs → convert to iteration or an explicit stack.`]
],
te: [
["ఇది ఏమిటి?", `Method అంటే ఒక పేరు గల పని (behaviour). Java లో arguments ఎప్పుడూ **pass-by-value** — method కి ప్రతి argument యొక్క copy వెళ్తుంది. Object అయితే copy అయ్యేది **reference** — కాబట్టి method ఆ object ని మార్చగలదు, కానీ caller యొక్క variable ని వేరే object కి మార్చలేదు.`],
["ఏ సమస్యను పరిష్కరిస్తుంది?", `మంచి పేరున్న method ఒక పెద్ద code block ని ఒక ఆలోచనగా మారుస్తుంది — reuse, testing సులభం. Pass-by-value వల్ల ఒక call ఏం మార్చగలదో, ఏం మార్చలేదో స్పష్టంగా తెలుస్తుంది.`],
["లోపల ఎలా పనిచేస్తుంది?", `- ప్రతి call కి ఒక **stack frame** తయారవుతుంది (parameters, local variables). Return అయితే తీసేస్తారు. Recursion చాలా లోతుగా వెళ్తే «StackOverflowError».
- Overloading ఏ method ని పిలవాలో compile సమయంలోనే నిర్ణయిస్తుంది.
- Varargs («String...») లోపల ఒక array మాత్రమే.
- చిన్న methods ని JIT inline చేస్తుంది — కాబట్టి చిన్న methods వల్ల performance నష్టం లేదు.`],
["ఆర్కిటెక్ట్ దృష్టిలో", `- ఒక method ఒకే పని చేయాలి; parameters ఎక్కువైతే (4+) ఒక record/parameter object వాడండి.
- Business rules కి **pure functions** (side effects లేనివి) మేలు — test చేయడం, parallel గా నడపడం సులభం.
- Public methods లో parameters ని ముందే validate చేయండి (fail fast).
- null బదులు empty collection లేదా Optional return చేయండి; boolean flag parameters వాడకండి.`],
["జాగ్రత్తలు & బెస్ట్ ప్రాక్టీసులు", `- Method లోపల parameter కి కొత్త విలువ ఇస్తే బయట ఏమీ మారదు.
- బయటి నుంచి వచ్చిన list ని మార్చడం దాగిన side effect — అవసరమైతే copy చేయండి.
- «List<Integer>» పై «remove(1)» index ని తీసేస్తుంది, విలువ 1 ని కాదు!`]
],
ex: [
["Pass-by-value proof", `static void reassign(StringBuilder sb) { sb = new StringBuilder("NEW"); }
static void mutate(StringBuilder sb)   { sb.append(" Java"); }
static void bump(int n)                { n++; }

StringBuilder s = new StringBuilder("Core");
reassign(s);  System.out.println(s);   // Core       (caller's reference unchanged)
mutate(s);    System.out.println(s);   // Core Java  (shared object mutated)
int x = 10; bump(x); System.out.println(x); // 10`, `If Java were pass-by-reference, «reassign» would have changed «s» to "NEW". It didn't — the reference itself was copied.`],
["Overload resolution surprise", `List<Integer> list = new ArrayList<>(List.of(10, 20, 30));
list.remove(1);                       // remove(int index) -> removes 20
System.out.println(list);             // [10, 30]
list.remove(Integer.valueOf(10));     // remove(Object) -> removes value 10
System.out.println(list);             // [30]`, `Phase 1 of overload resolution (no boxing) finds «remove(int)» first.`],
["Parameter object instead of long signatures", `// Hard to read and easy to swap arguments:
// search("java", 1, 20, true, false, "date");

record SearchQuery(String text, int page, int size, boolean exact, String sortBy) {
    SearchQuery {
        if (size <= 0 || size > 100) throw new IllegalArgumentException("size 1..100");
        Objects.requireNonNull(text);
    }
}
List<Doc> search(SearchQuery q) { ... }
search(new SearchQuery("java", 1, 20, true, "date"));`, `The record validates once, documents meaning, and can evolve without breaking every caller.`]
],
qa: [
["Is Java pass-by-value or pass-by-reference?", `Strictly pass-by-value. For objects the value passed is a copy of the reference. So a method can mutate the object (both references point to it) but cannot reassign the caller's variable. A «swap(a, b)» method on references therefore can't work.`],
["What is method overloading and how is it resolved?", `Same name, different parameter lists in the same class. Resolved at compile time in three phases: (1) exact match / widening primitives without boxing, (2) allow boxing/unboxing, (3) allow varargs. The most specific applicable method wins; ambiguity is a compile error. Return type alone cannot distinguish overloads.`],
["Can main be overloaded? Can it be overridden?", `It can be overloaded — but the JVM only calls the standard entry signature (and since Java 25, instance «void main()» forms in a defined priority). Static methods can't be overridden, only hidden.`],
["What causes StackOverflowError and how do you fix it?", `Each call uses a stack frame; unbounded or very deep recursion exhausts the thread stack (default ~512KB–1MB). Fix the base case, convert to iteration with an explicit stack/queue, or (last resort) increase «-Xss» / use a Thread with a larger stack size. Java has no tail-call optimisation.`],
["What makes a method 'pure' and why do architects like them?", `Output depends only on inputs; no side effects (no I/O, no mutation of shared state). Pure methods are deterministic, trivially unit-testable, cacheable (memoisation) and safe to run in parallel — ideal for pricing, validation and calculation rules.`],
["How many parameters is too many?", `More than 3–4 hurts readability and invites argument-order bugs. Introduce a parameter object (record), a builder for optional parameters, or split the method. Boolean flag parameters usually mean the method does two things.`]
]
},

collections: {
title: "Collections Framework",
en: [
["What it is", `A unified set of interfaces and implementations for groups of objects:
- **List** (ordered, duplicates, index access): ArrayList, LinkedList, CopyOnWriteArrayList.
- **Set** (unique): HashSet, LinkedHashSet (insertion order), TreeSet (sorted), EnumSet.
- **Queue/Deque**: ArrayDeque, PriorityQueue (heap), LinkedList, BlockingQueue variants.
- **Map** (key→value, not a Collection): HashMap, LinkedHashMap, TreeMap, EnumMap, ConcurrentHashMap.
Since Java 21, **SequencedCollection/SequencedMap** unify first/last/reversed operations.`],
["The problem it solves", `Without a standard framework every team writes its own lists and hash tables. The framework gives tested, optimised data structures with known complexity, common interfaces for interchangeable implementations, and algorithms («Collections.sort», «binarySearch», «unmodifiableList»).`],
["How it works internally", `- **ArrayList**: backing array, O(1) get, amortised O(1) add at end, O(n) insert/remove in middle.
- **LinkedList**: doubly linked nodes, O(1) add/remove at ends, O(n) get(i), poor cache locality — rarely the right choice; use ArrayDeque for queues.
- **HashMap**: array of buckets; index = «(h ^ h>>>16) & (n-1)». Collisions chain in a linked list; when a bucket exceeds 8 entries (and table ≥ 64) it becomes a **red-black tree** (O(log n) worst case). Resizes ×2 at load factor 0.75.
- **TreeMap**: red-black tree, O(log n), sorted keys, navigation («floorKey», «ceilingEntry», «subMap»).
- **LinkedHashMap**: HashMap + doubly linked list; access-order mode + «removeEldestEntry» = simple LRU cache.
- **PriorityQueue**: binary heap in an array; O(log n) offer/poll, O(1) peek.
- Iterators are **fail-fast**: structural modification during iteration → ConcurrentModificationException (best-effort, via modCount).`],
["Architect's view", `Choosing a collection is choosing complexity, ordering and memory:
- Need lookup by key → Map. Need uniqueness → Set. Order matters → Linked*/Tree*. Range queries → TreeMap/NavigableMap.
- Concurrency: use «ConcurrentHashMap» (lock striping/CAS per bin), «CopyOnWriteArrayList» for read-mostly listener lists, «BlockingQueue» for producer-consumer. «Collections.synchronizedX» serialises everything.
- Expose **unmodifiable** collections from domain objects («List.copyOf»), accept the most general interface as parameters.
- Memory: each HashMap entry is ~32–48 bytes plus key/value objects — millions of entries justify primitive collections (Eclipse Collections, fastutil) or off-heap stores.
- Pre-size HashMap/ArrayList when the count is known («HashMap.newHashMap(n)» in Java 19+).`],
["Pitfalls & best practices", `- Mutable keys in HashMap/HashSet: changing a field used in hashCode "loses" the entry.
- Inconsistent equals/hashCode → duplicates in sets, failed lookups.
- Removing in a for-each loop → CME; use «iterator.remove()» or «removeIf».
- «List.of/Map.of» reject nulls and are immutable; «Arrays.asList» is fixed-size.
- HashMap iteration order is not guaranteed — never depend on it (tests that pass by luck).
- TreeMap/TreeSet use «compareTo»; it must be consistent with equals or the set will treat "equal" elements oddly.`]
],
te: [
["ఇది ఏమిటి?", `Objects గుంపులను నిర్వహించడానికి Java ఇచ్చిన interfaces + implementations:
- **List** — క్రమం ఉంటుంది, duplicates అనుమతి (ArrayList, LinkedList).
- **Set** — ప్రత్యేకమైనవి మాత్రమే (HashSet, LinkedHashSet, TreeSet).
- **Queue/Deque** — FIFO, రెండు వైపులా (ArrayDeque, PriorityQueue).
- **Map** — key → value (HashMap, LinkedHashMap, TreeMap, ConcurrentHashMap).`],
["ఏ సమస్యను పరిష్కరిస్తుంది?", `ప్రతి టీమ్ తమ సొంత list, hash table రాసుకోవాల్సిన అవసరం లేదు. Test అయిన, వేగవంతమైన data structures, స్పష్టమైన complexity, ఒకదానికొకటి మార్చుకోగలిగే interfaces లభిస్తాయి.`],
["లోపల ఎలా పనిచేస్తుంది?", `- **ArrayList**: లోపల array; get O(1), చివర add సగటున O(1), మధ్యలో insert O(n).
- **LinkedList**: nodes గొలుసు; get(i) O(n), cache కి మంచిది కాదు — queue కి ArrayDeque మేలు.
- **HashMap**: buckets array. Key యొక్క hash తో bucket ఎంచుకుంటుంది. ఒకే bucket లో 8 కంటే ఎక్కువ entries వస్తే linked list → **red-black tree** గా మారుతుంది. 75% నిండితే size రెట్టింపు (resize).
- **TreeMap**: red-black tree; keys sorted; O(log n).
- **LinkedHashMap**: insertion/access order గుర్తుంచుకుంటుంది — LRU cache కి వాడవచ్చు.
- Iteration మధ్యలో collection మారిస్తే «ConcurrentModificationException» (fail-fast).`],
["ఆర్కిటెక్ట్ దృష్టిలో", `Collection ఎంపిక అంటే complexity, order, memory ఎంపిక:
- Key తో వెతకాలి → Map; ప్రత్యేకత → Set; range queries → TreeMap.
- Multi-threading లో «ConcurrentHashMap», ఎక్కువ reads ఉంటే «CopyOnWriteArrayList», producer-consumer కి «BlockingQueue».
- Domain objects నుంచి unmodifiable collections ఇవ్వండి.
- లక్షల entries ఉంటే memory ఎక్కువ — primitive collections లేదా వేరే storage ఆలోచించండి.
- Size ముందే తెలిస్తే initial capacity ఇవ్వండి.`],
["జాగ్రత్తలు & బెస్ట్ ప్రాక్టీసులు", `- HashMap key ని మార్చితే ఆ entry "కనిపించకుండా" పోతుంది — keys immutable గా ఉండాలి.
- equals/hashCode సరిగా లేకపోతే Set లో duplicates.
- for-each లో remove చేస్తే CME — «removeIf» వాడండి.
- HashMap order పై ఆధారపడకండి.`]
],
ex: [
["Word frequency — Map idioms", `String text = "to be or not to be";
Map<String, Integer> freq = new HashMap<>();
for (String w : text.split(" ")) freq.merge(w, 1, Integer::sum);
System.out.println(freq);                       // {not=1, be=2, or=1, to=2} (order not guaranteed)

// Sorted by count desc using streams
freq.entrySet().stream()
    .sorted(Map.Entry.<String,Integer>comparingByValue().reversed())
    .forEach(e -> System.out.println(e.getKey() + "=" + e.getValue()));

// Grouping in one line
Map<Integer, List<String>> byLength = Arrays.stream(text.split(" "))
    .distinct().collect(Collectors.groupingBy(String::length));`, `«merge», «computeIfAbsent», «getOrDefault» replace error-prone «if (map.containsKey...)» code.`],
["LRU cache with LinkedHashMap", `class LruCache<K, V> extends LinkedHashMap<K, V> {
    private final int capacity;
    LruCache(int capacity) {
        super(16, 0.75f, true);          // accessOrder = true
        this.capacity = capacity;
    }
    @Override protected boolean removeEldestEntry(Map.Entry<K, V> eldest) {
        return size() > capacity;
    }
}
var cache = new LruCache<String, String>(2);
cache.put("a", "1"); cache.put("b", "2");
cache.get("a");                          // a becomes most recent
cache.put("c", "3");                     // evicts b
System.out.println(cache.keySet());      // [a, c]`, `Not thread-safe; for production caching use Caffeine.`],
["Safe removal and fail-fast iterators", `List<Integer> nums = new ArrayList<>(List.of(1, 2, 3, 4, 5, 6));
// for (Integer n : nums) if (n % 2 == 0) nums.remove(n); // ConcurrentModificationException
nums.removeIf(n -> n % 2 == 0);
System.out.println(nums);                // [1, 3, 5]`, null],
["Mutable key bug", `class Key { int id; Key(int id){this.id=id;}
  public boolean equals(Object o){ return o instanceof Key k && k.id == id; }
  public int hashCode(){ return Integer.hashCode(id); } }

Map<Key, String> map = new HashMap<>();
Key k = new Key(1);
map.put(k, "one");
k.id = 2;                                // hash changes, entry is in the wrong bucket
System.out.println(map.get(k));          // null
System.out.println(map.get(new Key(1))); // null (equals fails)
System.out.println(map.size());          // 1  -> memory leak-ish "lost" entry`, `Use immutable keys — records are ideal.`]
],
qa: [
["How does HashMap work internally?", `It keeps an array of buckets (table). put(k,v): compute «hash = h ^ (h >>> 16)», index = «hash & (n-1)». If the bucket is empty, store a node; else walk the chain comparing hash then equals; replace or append. A bucket with >8 nodes (table ≥ 64) is treeified into a red-black tree. When size > capacity × 0.75 it resizes to 2× and splits each bucket into "lo" and "hi" lists without rehashing every key. get follows the same path. Average O(1), worst O(log n) since Java 8.`],
["HashMap vs ConcurrentHashMap vs Hashtable vs synchronizedMap?", `HashMap: not thread-safe, allows one null key. Hashtable: legacy, every method synchronized, no nulls. synchronizedMap: wrapper with one lock — serialises all access, iteration must be manually synchronized. ConcurrentHashMap: lock-free reads, CAS + per-bin synchronization for writes, weakly consistent iterators (no CME), atomic «compute/merge», no nulls (ambiguity of «get» returning null). Use CHM for shared maps.`],
["ArrayList vs LinkedList — which and why?", `Almost always ArrayList: O(1) random access, contiguous memory, cache-friendly, lower per-element overhead. LinkedList's O(1) insert only helps if you already hold the node position (iterator), and its pointer chasing is slow. For queue/stack use ArrayDeque.`],
["What is fail-fast vs fail-safe iteration?", `Fail-fast iterators (ArrayList, HashMap) check a modCount and throw ConcurrentModificationException if the collection is structurally modified outside the iterator. Fail-safe / weakly consistent iterators (ConcurrentHashMap, CopyOnWriteArrayList) work on a snapshot or tolerate concurrent changes and never throw CME.`],
["How would you implement an LRU cache?", `LinkedHashMap with accessOrder=true and «removeEldestEntry» for a simple single-threaded cache. Manually: HashMap<K, Node> + doubly linked list for O(1) get/put/move-to-front. In production use Caffeine (W-TinyLFU, concurrent, size/time eviction, stats).`],
["Comparable vs Comparator?", `Comparable defines a class's *natural* ordering via «compareTo» (one per class, e.g. String, LocalDate). Comparator is an external strategy — many per class, composable: «Comparator.comparing(Emp::dept).thenComparing(Emp::salary, reverseOrder())». Sorted collections and «sort» accept either.`],
["Why are List.of / Map.of collections null-hostile and immutable?", `Immutability makes them safe to share and cache; disallowing nulls removes ambiguity (does «get» return null because absent or because value is null?) and catches bugs early. They also use compact, field-based implementations with randomised iteration order for Set/Map to prevent order dependence.`],
["When would you choose TreeMap over HashMap?", `When you need sorted keys or navigation: range queries («subMap», «headMap»), nearest-key lookups («floorKey»/«ceilingKey» — e.g. tax slabs, time-series lookups, consistent-hashing rings). Cost: O(log n) vs O(1) and more memory per node.`]
]
},

generics: {
title: "Generics and wildcards",
en: [
["What it is", `Generics let classes, interfaces and methods be parameterised by type: «List<String>», «Map<K,V>», «<T> T max(List<T>)». The compiler checks types and inserts casts, so «ClassCastException» from collections becomes a compile-time error. Wildcards («?», «? extends T», «? super T») express flexible relationships between generic types.`],
["The problem it solves", `Before Java 5, collections held «Object»; every read needed a cast, and a wrong element blew up far from where it was inserted. Generics move that error to compile time and document intent («Map<CustomerId, Order>» says far more than «Map»).`],
["How it works internally", `- **Type erasure**: generic type arguments are removed at compile time. «List<String>» and «List<Integer>» are the same class at runtime; T is replaced by its bound (Object or the declared bound). The compiler inserts casts and generates **bridge methods** to keep overriding working.
- Consequences: no «new T()», no «new T[]», no «instanceof List<String>», no primitives as type arguments (yet — Project Valhalla), can't overload «m(List<String>)» and «m(List<Integer>)».
- Generic *declarations* (class signatures, field types) are kept in class-file metadata — that's how Jackson/Spring read «TypeReference<List<Order>>» via reflection.
- **Invariance**: «List<String>» is NOT a «List<Object>». Wildcards add variance: «List<? extends Number>» accepts List<Integer>, List<Double>.`],
["Architect's view", `- **PECS** — Producer «extends», Consumer «super». A method that reads Ts from a parameter takes «? extends T»; one that writes Ts takes «? super T». Example: «Collections.copy(List<? super T> dest, List<? extends T> src)».
- Use wildcards in **method parameters** for flexible APIs; avoid them in return types (they burden callers).
- Bounded types encode rules: «<T extends Comparable<? super T>>» lets sort work for subclasses of comparable types.
- Generic type tokens («Class<T>», «TypeReference<T>») bridge erasure when frameworks need runtime types.
- Don't over-genericise: a generic «Repository<T, ID>» is great; five type parameters on a service class is a smell.`],
["Pitfalls & best practices", `- Raw types («List list») disable checking — never use them in new code.
- Heap pollution with generic varargs → mark safe methods with «@SafeVarargs».
- «List<Object>» ≠ «List<?>»: the former accepts adds of anything, the latter accepts nothing except null.
- Unchecked cast warnings mean the compiler can't prove safety — suppress only with a comment explaining why it's safe, at the smallest scope.`]
],
te: [
["ఇది ఏమిటి?", `Generics వల్ల class, method లను type తో parameterize చేయవచ్చు: «List<String>», «Map<K,V>». Compiler types ని check చేసి casts తానే పెడుతుంది — runtime లో వచ్చే «ClassCastException» compile సమయంలోనే దొరుకుతుంది. Wildcards («?», «? extends T», «? super T») flexibility ఇస్తాయి.`],
["ఏ సమస్యను పరిష్కరిస్తుంది?", `Java 5 ముందు collections లో అన్నీ «Object»; చదివిన ప్రతిసారీ cast చేయాలి, తప్పు element ఎక్కడో పెట్టి వేరే చోట crash అయ్యేది. Generics ఆ తప్పుని compile time కి తెస్తాయి, కోడ్ ఉద్దేశ్యాన్ని కూడా స్పష్టం చేస్తాయి.`],
["లోపల ఎలా పనిచేస్తుంది?", `- **Type erasure**: compile తర్వాత type arguments తొలగిపోతాయి. Runtime లో «List<String>», «List<Integer>» రెండూ ఒకే class. Compiler casts మరియు bridge methods చేర్చుతుంది.
- అందుకే «new T()», «new T[]», «instanceof List<String>» కుదరవు; primitives ని type argument గా వాడలేం.
- **Invariance**: «List<String>» అనేది «List<Object>» కాదు. Wildcards వల్ల flexibility వస్తుంది.`],
["ఆర్కిటెక్ట్ దృష్టిలో", `- **PECS** — Producer extends, Consumer super. Parameter నుంచి చదివితే «? extends T», అందులో రాస్తే «? super T».
- Wildcards ని method parameters లో వాడండి; return types లో వాడకండి.
- Framework లకు runtime type కావాలంటే «Class<T>» లేదా «TypeReference<T>» tokens వాడతారు.
- అతిగా generics వాడకండి — చదవడం కష్టమవుతుంది.`],
["జాగ్రత్తలు & బెస్ట్ ప్రాక్టీసులు", `- Raw types («List list») కొత్త కోడ్ లో వాడకండి.
- «List<?>» లో null తప్ప ఏదీ add చేయలేం.
- Unchecked warnings ని కారణం లేకుండా suppress చేయకండి.`]
],
ex: [
["Generic class and bounded method", `final class Box<T> {
    private final T value;
    Box(T value) { this.value = value; }
    T get() { return value; }
    <R> Box<R> map(Function<? super T, ? extends R> f) { return new Box<>(f.apply(value)); }
}
Box<String> name = new Box<>("asha");
Box<Integer> len = name.map(String::length);    // Box<Integer>

static <T extends Comparable<? super T>> T max(Collection<? extends T> items) {
    Iterator<? extends T> it = items.iterator();
    T best = it.next();
    while (it.hasNext()) { T x = it.next(); if (x.compareTo(best) > 0) best = x; }
    return best;
}
System.out.println(max(List.of(3, 9, 4)));       // 9`, `«Comparable<? super T>» lets «max» work for a subclass whose compareTo is defined in its parent.`],
["PECS in action", `static <T> void copy(List<? super T> dest, List<? extends T> src) {
    for (T item : src) dest.add(item);           // read from producer, write to consumer
}
List<Integer> ints = List.of(1, 2, 3);
List<Number> nums = new ArrayList<>();
List<Object> objs = new ArrayList<>();
copy(nums, ints);   // OK: Integer extends Number
copy(objs, ints);   // OK: Object is super of Integer

List<? extends Number> ro = ints;
Number n = ro.get(0);   // reading OK
// ro.add(5);           // compile error: could be List<Double>`, null],
["Type erasure consequences", `List<String> a = new ArrayList<>();
List<Integer> b = new ArrayList<>();
System.out.println(a.getClass() == b.getClass()); // true — same runtime class

// Getting a generic type at runtime with a "super type token":
abstract class TypeRef<T> {
    final Type type = ((ParameterizedType) getClass().getGenericSuperclass())
                         .getActualTypeArguments()[0];
}
Type t = new TypeRef<Map<String, List<Integer>>>() {}.type;
System.out.println(t);  // java.util.Map<java.lang.String, java.util.List<java.lang.Integer>>`, `This is exactly how Jackson's «TypeReference» and Spring's «ParameterizedTypeReference» work.`]
],
qa: [
["What is type erasure and what limitations does it cause?", `The compiler checks generic types then erases them to their bounds, inserting casts and bridge methods; runtime has no knowledge of «T». Limitations: no «new T()», no generic array creation, no «instanceof» with parameterised types, no primitives as type args, can't overload by type argument, static fields are shared across all parameterisations. It was chosen for backward compatibility with pre-Java-5 bytecode.`],
["Explain PECS with an example.", `Producer Extends, Consumer Super. If a parameter *produces* T values you read, use «? extends T» («addAll(Collection<? extends E>)»). If it *consumes* T values you write, use «? super T» («Comparator<? super T>», «forEach(Consumer<? super T>)»). Both: use exact «T».`],
["Difference between List<?>, List<Object> and raw List?", `«List<Object>»: a list that holds any objects; you can add anything, but a List<String> can't be assigned to it. «List<?>»: a list of *some unknown* type; any List can be assigned, but you can only add null — read as Object. Raw «List»: opts out of generics entirely, unchecked; exists only for legacy compatibility.`],
["What are bridge methods?", `Synthetic methods the compiler generates so overriding still works after erasure. E.g. «class Name implements Comparable<Name> { int compareTo(Name n) }» gets a bridge «int compareTo(Object o) { return compareTo((Name) o); }».`],
["Why are generics invariant while arrays are covariant?", `Covariant arrays need runtime store checks and can fail with ArrayStoreException. Since erased generics can't check at runtime, they're invariant to keep type safety at compile time; wildcards give controlled, safe variance instead.`],
["What is heap pollution and @SafeVarargs?", `A variable of a parameterised type refers to an object not of that type — typically via generic varargs (which creates an array of erased type). «@SafeVarargs» on a final/static/private method asserts the method doesn't store into or expose the varargs array unsafely, suppressing warnings for callers.`]
]
},

exceptions: {
title: "Exception handling",
en: [
["What it is", `Exceptions are objects that signal abnormal conditions and unwind the call stack until a matching «catch». Hierarchy: «Throwable» → «Error» (JVM/environment problems: OutOfMemoryError, StackOverflowError — don't catch) and «Exception» → checked exceptions (IOException, SQLException — must be caught or declared) and «RuntimeException» (unchecked: NullPointerException, IllegalArgumentException, IllegalStateException).
Tools: «try / catch / finally», «throw», «throws», multi-catch («catch (A | B e)»), try-with-resources (Java 7, improved in Java 9 to accept effectively-final variables).`],
["The problem it solves", `Error codes are easy to ignore and clutter every call. Exceptions separate the happy path from error handling, carry a message, a stack trace and a **cause chain**, and can't be silently ignored (checked ones are enforced by the compiler).`],
["How it works internally", `- Creating an exception captures the stack trace («fillInStackTrace») — the expensive part. Throwing is a non-local jump using the method's **exception table** in bytecode, not a cost on the happy path (try blocks are free when nothing is thrown).
- «finally» runs on normal completion, return, or exception (not on «System.exit» or JVM crash). A return in finally swallows exceptions — never do it.
- try-with-resources compiles to code that closes resources in reverse order and attaches close() failures as **suppressed exceptions** («getSuppressed()») to the primary exception.
- JVM may omit stack traces for frequently thrown implicit exceptions («-XX:-OmitStackTraceInFastThrow» to disable) — why prod logs sometimes show NPE with no trace.`],
["Architect's view", `Design exception handling as a **layered policy**, not per-method ad hoc code:
- **Domain layer** throws meaningful exceptions («InsufficientFundsException», «OrderNotFoundException») — usually unchecked, carrying business context.
- **Infrastructure layer** translates low-level ones (SQLException, IOException) into your own types, preserving the cause («throw new RepositoryException("load order " + id, e)»).
- **Boundary layer** (REST controller advice, message listener) maps exceptions to responses (404/409/422/500, RFC 7807 problem details), logs once with correlation ID, and decides retry vs dead-letter.
- Distinguish **retryable** (timeouts, deadlock victim) from **non-retryable** (validation) failures — encode that in the type.
- Never let exceptions leak sensitive data (SQL, stack traces) to clients.`],
["Pitfalls & best practices", `- Don't swallow: «catch (Exception e) {}» hides production failures.
- Log OR rethrow, not both at every layer (log once at the boundary).
- Always keep the cause when wrapping.
- Catch the most specific type; don't catch Throwable/Error.
- Don't use exceptions for normal control flow (they are slow to create and obscure logic).
- Restore the interrupt flag when catching «InterruptedException» («Thread.currentThread().interrupt()»).
- Prefer «IllegalArgumentException» for bad input, «IllegalStateException» for wrong object state.`]
],
te: [
["ఇది ఏమిటి?", `Exception అంటే ఏదో అసాధారణ పరిస్థితిని తెలిపే object. అది సరిపడే «catch» దొరికే వరకు call stack ని వెనక్కి విప్పుతుంది. «Throwable» కింద — «Error» (OutOfMemoryError లాంటివి, catch చేయకూడదు) మరియు «Exception». Exception లో **checked** (IOException — తప్పనిసరిగా catch/declare చేయాలి) మరియు **unchecked** («RuntimeException» — NPE, IllegalArgumentException).`],
["ఏ సమస్యను పరిష్కరిస్తుంది?", `Error codes ని పట్టించుకోకుండా వదిలేయడం సులభం. Exceptions సాధారణ flow ని error handling నుంచి వేరు చేస్తాయి; message, stack trace, **cause chain** అన్నీ వెంట తీసుకెళ్తాయి.`],
["లోపల ఎలా పనిచేస్తుంది?", `- Exception object తయారయ్యేటప్పుడు stack trace capture అవుతుంది — అదే ఖరీదైన భాగం. ఏమీ throw కాకపోతే try block కి ఖర్చు దాదాపు లేదు.
- «finally» ఎప్పుడూ నడుస్తుంది (System.exit తప్ప). Finally లో return పెడితే exception మాయమవుతుంది — అలా చేయకండి.
- try-with-resources resources ని తిరగబడిన క్రమంలో close చేస్తుంది; close లో వచ్చిన errors ని **suppressed** గా జత చేస్తుంది.`],
["ఆర్కిటెక్ట్ దృష్టిలో", `Exception handling ని ఒక **layered policy** గా design చేయాలి:
- **Domain layer** అర్థవంతమైన exceptions విసురుతుంది («InsufficientFundsException»).
- **Infrastructure layer** SQLException లాంటివాటిని మన సొంత types లోకి మార్చి, cause ని ఉంచుతుంది.
- **Boundary layer** (REST controller advice) వాటిని HTTP status (404/409/500) గా మార్చి, ఒక్కసారే log చేస్తుంది.
- Retry చేయదగినవి (timeout) మరియు చేయకూడనివి (validation) వేరు చేయండి.
- Client కి SQL, stack trace లాంటి వివరాలు బయటపెట్టకండి.`],
["జాగ్రత్తలు & బెస్ట్ ప్రాక్టీసులు", `- «catch (Exception e) {}» తో exception మింగేయకండి.
- ప్రతి layer లో log చేసి మళ్ళీ throw చేయకండి — boundary లో ఒక్కసారే log.
- Wrap చేసేటప్పుడు cause ని తప్పకుండా ఇవ్వండి.
- Normal flow కోసం exceptions వాడకండి.
- «InterruptedException» catch చేస్తే interrupt flag ని మళ్ళీ set చేయండి.`]
],
ex: [
["try-with-resources and suppressed exceptions", `record Res(String name) implements AutoCloseable {
    public void close() { throw new IllegalStateException("close failed: " + name); }
}
try (var a = new Res("A"); var b = new Res("B")) {
    throw new RuntimeException("body failed");
} catch (RuntimeException e) {
    System.out.println(e.getMessage());                 // body failed
    for (Throwable s : e.getSuppressed())
        System.out.println(" suppressed: " + s.getMessage());
    // suppressed: close failed: B   (closed in reverse order)
    // suppressed: close failed: A
}

// Java 9: an effectively-final resource can be reused directly
BufferedReader reader = Files.newBufferedReader(Path.of("in.txt"));
try (reader) { System.out.println(reader.readLine()); }`, `The primary exception survives; close failures are preserved, not lost.`],
["Exception translation across layers", `// Infrastructure
class OrderRepository {
    Order find(long id) {
        try {
            return jdbc.queryForObject(SQL, mapper, id);
        } catch (SQLException e) {
            throw new DataAccessFailure("Failed to load order " + id, e); // keep cause!
        }
    }
}
// Domain
class OrderNotFound extends RuntimeException {
    OrderNotFound(long id) { super("Order " + id + " not found"); }
}
// Boundary (Spring example)
@RestControllerAdvice
class Errors {
    @ExceptionHandler(OrderNotFound.class)
    ProblemDetail notFound(OrderNotFound e) {
        return ProblemDetail.forStatusAndDetail(HttpStatus.NOT_FOUND, e.getMessage());
    }
}`, null],
["finally gotchas", `static int f() {
    try { return 1; }
    finally { System.out.println("finally runs"); }
}
static int g() {
    try { throw new RuntimeException("lost!"); }
    finally { return 2; }          // swallows the exception — anti-pattern
}
System.out.println(f());  // finally runs, 1
System.out.println(g());  // 2 (exception silently discarded)`, null],
["Handling InterruptedException correctly", `try {
    queue.put(task);
} catch (InterruptedException e) {
    Thread.currentThread().interrupt();     // restore the flag for callers
    throw new CancellationException("Interrupted while enqueuing");
}`, `Swallowing the interrupt breaks cancellation and graceful shutdown of executors.`]
],
qa: [
["Checked vs unchecked exceptions — when to use which?", `Checked: the caller can reasonably recover and must be forced to think about it (file not found → ask for another file). Unchecked: programming errors or conditions callers usually can't handle locally (invalid argument, illegal state, most infrastructure failures in modern frameworks). Many modern codebases (Spring, most libraries) prefer unchecked exceptions with central boundary handling, because checked exceptions leak implementation details through signatures and don't compose with lambdas.`],
["Does finally always execute?", `It runs after try/catch on normal completion, return, break/continue, or exception. It doesn't run if «System.exit» is called, the JVM crashes/is killed, the thread is a daemon at shutdown, or an infinite loop/deadlock occurs in try. A return/throw in finally overrides the try's result — avoid it.`],
["What are suppressed exceptions?", `When try-with-resources closes resources after an exception in the body, exceptions thrown by «close()» are attached to the primary exception via «addSuppressed» instead of replacing it. Retrieve them with «getSuppressed()».`],
["throw vs throws?", `«throw» is a statement that raises an exception instance. «throws» is part of a method signature declaring checked exceptions it may propagate.`],
["Why should you not catch Exception or Throwable generically?", `You'll catch programming bugs (NPE) and JVM errors (OOM) you can't handle, mask root causes and maybe continue in a corrupted state. Catch specific types; a generic catch belongs only at top-level boundaries (request handler, thread run loop) that log and convert to a safe response.`],
["Are exceptions expensive? How to reduce cost?", `Construction is expensive due to stack-trace capture; the try block itself is free. For high-frequency, expected failures (e.g. validation in a hot loop) return a result type instead. For control-flow exceptions in frameworks, you can override «fillInStackTrace» or use the constructor with «writableStackTrace=false».`],
["How do you design error handling for a microservice?", `Domain-specific exception types; translate infrastructure exceptions at adapters; a global handler mapping to RFC 7807 problem responses with stable error codes; log once with a correlation/trace ID; classify retryable vs non-retryable; use timeouts, retries with backoff and circuit breakers for downstream calls; never expose internals to clients; send poison messages to a dead-letter queue.`]
]
}

});
