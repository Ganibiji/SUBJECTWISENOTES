// Knowledge base: Java 12 – 18 platform / library features
window.K = window.K || {};
Object.assign(K, {

compactnum: {
title: "Compact Number Formatting (Java 12)",
en: [
["What it is", `«NumberFormat.getCompactNumberInstance(locale, style)» formats numbers in short, human-friendly, **locale-aware** forms: 1,200 → "1K" (SHORT) or "1 thousand" (LONG); in Hindi/Telugu locales it uses local conventions (e.g. lakh/crore words in Indian locales where CLDR provides them). Parsing is supported too.`],
["The problem it solves", `Dashboards, social counters and mobile UIs need compact numbers. Hand-written "if > 1_000_000 then M" code ignores locales, rounding rules and pluralisation.`],
["How it works internally", `Patterns come from the **Unicode CLDR** locale data shipped with the JDK. The formatter picks a pattern by magnitude, divides, applies rounding («RoundingMode»), and supports «setMaximumFractionDigits». Like other NumberFormats it is **not thread-safe**.`],
["Architect's view", `Format for display at the presentation edge only — store and transmit raw numbers. Keep locale handling consistent (user preference → Locale) across the UI, emails and reports. For APIs consumed by front-ends, often the client formats (Intl.NumberFormat in browsers).`],
["Pitfalls & best practices", `- Not thread-safe: create per use or use ThreadLocal; don't share a static instance across threads.
- Default rounding may show "1K" for 1,499 — set fraction digits as needed.`]
],
te: [
["ఇది ఏమిటి?", `«NumberFormat.getCompactNumberInstance» సంఖ్యలను చిన్న, locale కి తగ్గ రూపంలో చూపిస్తుంది: 1,200 → "1K" లేదా "1 thousand". Parse కూడా చేయగలదు.`],
["ఏ సమస్యను పరిష్కరిస్తుంది?", `Dashboards, mobile UIs లో "1.2K", "3M" లాంటి సంఖ్యలు కావాలి. మనమే రాసే కోడ్ భాషలు, rounding నియమాలను పట్టించుకోదు.`],
["లోపల ఎలా పనిచేస్తుంది?", `JDK లోని Unicode CLDR data నుంచి patterns. సంఖ్య పరిమాణం బట్టి pattern ఎంచుకుని round చేస్తుంది. Thread-safe కాదు.`],
["ఆర్కిటెక్ట్ దృష్టిలో", `Display సమయంలో మాత్రమే format చేయండి — data ని అసలు సంఖ్యలుగానే దాచండి, పంపండి.`],
["జాగ్రత్తలు & బెస్ట్ ప్రాక్టీసులు", `- Threads మధ్య ఒకే instance పంచుకోకండి.
- Fraction digits సెట్ చేయకపోతే 1,499 కూడా "1K" గా చూపవచ్చు.`]
],
ex: [
["Short and long styles", `NumberFormat shortUs = NumberFormat.getCompactNumberInstance(Locale.US, NumberFormat.Style.SHORT);
NumberFormat longUs  = NumberFormat.getCompactNumberInstance(Locale.US, NumberFormat.Style.LONG);
shortUs.setMaximumFractionDigits(1);
System.out.println(shortUs.format(1_250));        // 1.3K
System.out.println(shortUs.format(3_400_000));    // 3.4M
System.out.println(longUs.format(2_000_000));     // 2 million
System.out.println(NumberFormat.getCompactNumberInstance(Locale.forLanguageTag("en-IN"),
        NumberFormat.Style.SHORT).format(2_500_000)); // locale-specific output (CLDR)`, null]
],
qa: [
["What is compact number formatting?", `A Java 12 NumberFormat that renders numbers in short locale-specific forms like "1K"/"1 thousand" using CLDR data, with configurable rounding and parsing support.`],
["Is NumberFormat thread-safe?", `No. Create instances per use/thread, or use a ThreadLocal. (DateTimeFormatter, by contrast, is thread-safe.)`]
]
},

constantsapi: {
title: "JVM Constants API (Java 12)",
en: [
["What it is", `JEP 334 added «java.lang.constant»: **nominal descriptors** for loadable constants in class files — «ClassDesc», «MethodTypeDesc», «MethodHandleDesc», «DynamicConstantDesc». They describe a class or method *by name* without loading it. «String», «Integer», «Class» etc. implement «Constable» («describeConstable()»).`],
["The problem it solves", `Tools that generate or analyse bytecode (compilers, frameworks, the Class-File API) need to talk about classes and method types that may not be loadable in the current JVM. Using live «Class» objects forces class loading and couples tools to the runtime environment.`],
["How it works internally", `Descriptors are immutable value objects holding symbolic names (e.g. «Ljava/lang/String;»). They can be resolved to live objects later via «resolveConstantDesc(Lookup)». They model condy («CONSTANT_Dynamic», Java 11) and indy bootstrap arguments.`],
["Architect's view", `An enabling API for platform engineers: it's the vocabulary of the **Class-File API** (Java 24) and of bytecode generation in frameworks. Application developers rarely use it directly, but it's part of the JDK's long-term move away from third-party bytecode libraries (ASM) towards standard APIs.`],
["Pitfalls & best practices", `Mostly relevant for library/tool authors; keep descriptor usage at the code-generation layer.`]
],
te: [
["ఇది ఏమిటి?", `Java 12 లో «java.lang.constant» వచ్చింది — classes, method types ని **పేరుతో** (load చేయకుండా) వర్ణించే descriptors: «ClassDesc», «MethodTypeDesc».`],
["ఏ సమస్యను పరిష్కరిస్తుంది?", `Bytecode తయారుచేసే/విశ్లేషించే tools కి ప్రస్తుత JVM లో load కాని classes గురించి మాట్లాడాలి. అసలు «Class» objects వాడితే load చేయాల్సి వస్తుంది.`],
["లోపల ఎలా పనిచేస్తుంది?", `Descriptors symbolic పేర్లను దాచే immutable objects; అవసరమైనప్పుడు అసలు objects గా resolve చేయవచ్చు.`],
["ఆర్కిటెక్ట్ దృష్టిలో", `Platform engineers కోసం — Java 24 Class-File API యొక్క భాష ఇదే. Application developers నేరుగా అరుదుగా వాడతారు.`],
["జాగ్రత్తలు & బెస్ట్ ప్రాక్టీసులు", `Code-generation layer లోనే ఉంచండి.`]
],
ex: [
["Describing types without loading them", `ClassDesc stringDesc = ConstantDescs.CD_String;
ClassDesc orderDesc  = ClassDesc.of("com.acme.Order");        // need not be on the classpath
MethodTypeDesc mt = MethodTypeDesc.of(ConstantDescs.CD_int, stringDesc);
System.out.println(orderDesc.descriptorString());  // Lcom/acme/Order;
System.out.println(mt.descriptorString());         // (Ljava/lang/String;)I`, null]
],
qa: [
["What is the JVM Constants API used for?", `Modelling class-file constants symbolically (ClassDesc, MethodTypeDesc, MethodHandleDesc, DynamicConstantDesc) so bytecode tools and the Class-File API can describe types and methods without loading classes.`]
]
},

hiddenclasses: {
title: "Hidden classes (Java 15)",
en: [
["What it is", `JEP 371: classes defined at runtime with «Lookup.defineHiddenClass(bytes, ...)» that **cannot be discovered by name** by other classes, can't be linked against, and can be **unloaded independently** (when not «STRONG»). They're intended for frameworks that generate classes dynamically — lambdas' proxy classes, dynamic proxies, JSON serialisers, ORMs.`],
["The problem it solves", `Frameworks used «Unsafe.defineAnonymousClass» (internal, unsupported) or custom ClassLoaders to define generated classes. Those classes were visible to everyone, lived as long as their loader, increased metaspace usage and leaked. Hidden classes give a supported, safer mechanism with independent lifecycle.`],
["How it works internally", `A hidden class is defined in the lookup class's nest/package with a non-reusable name (e.g. «Foo$$Lambda/0x...»). It isn't registered in the class loader's dictionary, so «Class.forName» can't find it. With «NESTMATE» option it joins the host's nest (private access). Without «STRONG», it can be GC'd as soon as unreachable. «Unsafe.defineAnonymousClass» was removed in Java 17.`],
["Architect's view", `Invisible to most application code, but important for **metaspace stability** in long-running services using frameworks that generate many classes (lambdas, proxies, scripting). It's part of the JDK's effort to give frameworks supported APIs instead of «sun.misc.Unsafe», alongside method handles, VarHandles, FFM and the Class-File API.`],
["Pitfalls & best practices", `Stack traces show hidden frames only with «-XX:+ShowHiddenFrames»; tooling must treat hidden classes as non-addressable by name.`]
],
te: [
["ఇది ఏమిటి?", `Java 15 hidden classes: runtime లో తయారైన classes — ఇతర classes పేరుతో కనుక్కోలేవు, అవసరం లేనప్పుడు వేరుగా unload అవుతాయి. Lambdas, dynamic proxies, frameworks తయారుచేసే classes కోసం.`],
["ఏ సమస్యను పరిష్కరిస్తుంది?", `Frameworks ముందు internal «Unsafe.defineAnonymousClass» లేదా custom class loaders వాడేవి — classes అందరికీ కనిపించేవి, metaspace leaks వచ్చేవి. Hidden classes supported, సురక్షిత మార్గం.`],
["లోపల ఎలా పనిచేస్తుంది?", `Class loader dictionary లో నమోదు కాదు — «Class.forName» కనుక్కోలేదు. అవసరం లేనప్పుడు GC తొలగించవచ్చు. Java 17 లో పాత Unsafe API తొలగించారు.`],
["ఆర్కిటెక్ట్ దృష్టిలో", `Application కోడ్ కి కనిపించదు, కానీ ఎక్కువ classes generate చేసే frameworks తో నడిచే services లో **metaspace స్థిరత్వానికి** ముఖ్యం.`],
["జాగ్రత్తలు & బెస్ట్ ప్రాక్టీసులు", `Stack traces లో hidden frames చూడాలంటే «-XX:+ShowHiddenFrames».`]
],
ex: [
["Defining a hidden class (framework-level code)", `byte[] bytes = generateClassBytes();                     // e.g. via the Class-File API
MethodHandles.Lookup lookup = MethodHandles.lookup();
Class<?> hidden = lookup.defineHiddenClass(bytes, true, MethodHandles.Lookup.ClassOption.NESTMATE)
                        .lookupClass();
System.out.println(hidden.isHidden());     // true
System.out.println(hidden.getName());      // com.acme.Generated/0x0000000801001234
// Class.forName(hidden.getName())  -> ClassNotFoundException`, null]
],
qa: [
["What are hidden classes?", `Runtime-defined classes (Java 15) that aren't discoverable by name, can't be referenced by other classes' bytecode, and can be unloaded independently — designed for framework-generated code like lambda proxies.`],
["Why were they introduced?", `To replace the unsupported Unsafe.defineAnonymousClass and reduce metaspace leaks and visibility issues of dynamically generated classes, giving frameworks a standard API.`]
]
},

eddsa: {
title: "Edwards-Curve Digital Signature Algorithm (Java 15)",
en: [
["What it is", `JEP 339 added **EdDSA** (Ed25519, Ed448) signatures to the standard security providers: «KeyPairGenerator.getInstance("Ed25519")», «Signature.getInstance("Ed25519")». Java 11 had already added X25519/X448 key agreement (JEP 324) and TLS 1.3.`],
["The problem it solves", `ECDSA requires a high-quality random nonce for every signature — a weak RNG has leaked private keys in real incidents. EdDSA is **deterministic**, faster, has smaller keys/signatures (32-byte keys, 64-byte signatures for Ed25519) and is designed to be resistant to side-channel attacks.`],
["How it works internally", `Signatures are computed over twisted Edwards curves; the nonce is derived deterministically from a hash of the private key and the message, removing RNG dependence. The JDK implementation is constant-time to resist timing attacks.`],
["Architect's view", `Prefer Ed25519 for new signing use cases: service-to-service request signing, signed tokens (JWT «EdDSA» alg), software artifact/release signing, SSH keys, webhooks. Manage keys in a KMS/HSM where possible; plan **crypto agility** (algorithm identifiers in formats) because post-quantum algorithms (ML-DSA, added to the JDK in Java 24) are coming.`],
["Pitfalls & best practices", `- Check interoperability: some older clients/libraries don't support EdDSA.
- Never roll your own crypto or key storage; use standard providers and key stores.`]
],
te: [
["ఇది ఏమిటి?", `Java 15 లో **EdDSA** (Ed25519, Ed448) digital signatures standard గా వచ్చాయి.`],
["ఏ సమస్యను పరిష్కరిస్తుంది?", `ECDSA ప్రతి signature కి మంచి random nonce అవసరం — బలహీనమైన random వల్ల private keys బయటపడిన సందర్భాలు ఉన్నాయి. EdDSA **deterministic**, వేగమైనది, చిన్న keys/signatures, side-channel దాడులకు బలమైనది.`],
["లోపల ఎలా పనిచేస్తుంది?", `Nonce ని private key మరియు message hash నుంచి నిర్ణయాత్మకంగా తయారుచేస్తుంది — RNG పై ఆధారపడదు. JDK implementation constant-time.`],
["ఆర్కిటెక్ట్ దృష్టిలో", `కొత్త signing అవసరాలకు Ed25519 మేలు: service-to-service signing, JWT, release signing, webhooks. Keys ని KMS/HSM లో ఉంచండి; post-quantum algorithms (Java 24 లో ML-DSA) కోసం crypto agility ప్లాన్ చేయండి.`],
["జాగ్రత్తలు & బెస్ట్ ప్రాక్టీసులు", `- పాత clients EdDSA సపోర్ట్ చేస్తాయో check చేయండి.
- సొంత crypto ఎప్పుడూ రాయకండి.`]
],
ex: [
["Sign and verify with Ed25519", `KeyPair kp = KeyPairGenerator.getInstance("Ed25519").generateKeyPair();
byte[] msg = "order:42:amount:999".getBytes(StandardCharsets.UTF_8);

Signature signer = Signature.getInstance("Ed25519");
signer.initSign(kp.getPrivate());
signer.update(msg);
byte[] sig = signer.sign();                       // 64 bytes

Signature verifier = Signature.getInstance("Ed25519");
verifier.initVerify(kp.getPublic());
verifier.update(msg);
System.out.println(verifier.verify(sig));         // true`, null]
],
qa: [
["Why prefer EdDSA over ECDSA?", `Deterministic nonces (no RNG failure risk), faster signing/verification, small keys and signatures, simpler constant-time implementations resistant to side channels.`],
["What's the difference between X25519 and Ed25519?", `X25519 (Java 11) is for key agreement (deriving a shared secret, e.g. in TLS). Ed25519 (Java 15) is for digital signatures (authenticity/integrity).`]
]
},

unixsockets: {
title: "Unix-domain socket channels (Java 16)",
en: [
["What it is", `JEP 380 added «StandardProtocolFamily.UNIX» support to «SocketChannel» and «ServerSocketChannel», using «UnixDomainSocketAddress.of(path)». Works on Linux, macOS and Windows 10+.`],
["The problem it solves", `Processes on the same host often communicate over TCP loopback, which has unnecessary network-stack overhead and exposes a port. Unix-domain sockets are faster, use filesystem permissions for access control, and can't be reached from the network.`],
["How it works internally", `The socket is a filesystem path; the kernel moves data between processes without the TCP/IP stack (no checksums, routing, ports). The existing NIO channel API is reused, so blocking, non-blocking and Selector-based code all work.`],
["Architect's view", `Useful for **sidecar** communication in the same pod (service mesh proxies, local agents), talking to local daemons (Docker «/var/run/docker.sock», PostgreSQL), and high-throughput local IPC. In Kubernetes, containers in a pod can share a socket via an «emptyDir» volume. Security comes from file permissions — set them deliberately.`],
["Pitfalls & best practices", `- Delete stale socket files before binding (bind fails if the file exists).
- Path length is limited (~100 chars).
- Not usable across hosts.`]
],
te: [
["ఇది ఏమిటి?", `Java 16 లో «SocketChannel» Unix-domain sockets ని సపోర్ట్ చేస్తుంది — «UnixDomainSocketAddress.of(path)». Linux, macOS, Windows 10+ లో పనిచేస్తుంది.`],
["ఏ సమస్యను పరిష్కరిస్తుంది?", `ఒకే machine లోని processes TCP loopback ద్వారా మాట్లాడితే network stack ఖర్చు, open port. Unix sockets వేగమైనవి, file permissions తో భద్రత, network నుంచి చేరలేరు.`],
["లోపల ఎలా పనిచేస్తుంది?", `Socket ఒక file path; kernel TCP/IP stack లేకుండా data ని processes మధ్య మారుస్తుంది. అదే NIO API.`],
["ఆర్కిటెక్ట్ దృష్టిలో", `ఒకే pod లోని **sidecars** (service mesh proxies), local daemons (Docker, PostgreSQL) తో మాట్లాడటానికి ఉపయోగం. File permissions ని జాగ్రత్తగా సెట్ చేయండి.`],
["జాగ్రత్తలు & బెస్ట్ ప్రాక్టీసులు", `- Bind చేసే ముందు పాత socket file తీసేయండి.
- వేర్వేరు machines మధ్య పనిచేయదు.`]
],
ex: [
["Server and client", `Path socketPath = Path.of("/tmp/app.sock");
Files.deleteIfExists(socketPath);
var address = UnixDomainSocketAddress.of(socketPath);

try (ServerSocketChannel server = ServerSocketChannel.open(StandardProtocolFamily.UNIX)) {
    server.bind(address);
    // client (another process/thread):
    try (SocketChannel client = SocketChannel.open(address)) {
        client.write(ByteBuffer.wrap("ping".getBytes()));
    }
    try (SocketChannel conn = server.accept()) {
        ByteBuffer buf = ByteBuffer.allocate(16);
        conn.read(buf);
        System.out.println(new String(buf.array(), 0, buf.position()));   // ping
    }
}`, null]
],
qa: [
["When would you use Unix-domain sockets instead of TCP?", `For inter-process communication on the same host: sidecars, local agents, database or Docker daemons — lower latency/overhead than loopback TCP, access controlled by filesystem permissions, not network-exposed.`]
]
},

jpackage: {
title: "jpackage — native installers (Java 16)",
en: [
["What it is", `JEP 392: the «jpackage» tool packages a Java application together with a (jlink-trimmed) runtime into **native installers/app images**: «.msi»/«.exe» on Windows, «.pkg»/«.dmg» on macOS, «.deb»/«.rpm» on Linux — with launchers, icons, file associations, menu shortcuts.`],
["The problem it solves", `Desktop and CLI tools required users to install a matching JRE and run «java -jar». Since there's no separate JRE anymore (Java 11+), shipping a self-contained app with its own runtime is the recommended model.`],
["How it works internally", `It runs «jlink» (or takes a supplied runtime image) to build a minimal runtime, adds a native launcher that starts the JVM with configured options, and uses platform packaging tools (WiX on Windows, pkgbuild on macOS, dpkg/rpmbuild on Linux). It must run on the target OS — no cross-packaging.`],
["Architect's view", `Right tool for desktop apps (JavaFX/Swing), internal developer tools and on-prem agents. For servers, container images are the packaging unit instead. Consider code signing/notarisation (macOS) and an update strategy. For very fast-starting CLIs, also evaluate GraalVM native image.`],
["Pitfalls & best practices", `- Build per OS in CI (matrix builds).
- Keep JVM options in the package config, not hard-coded scripts.`]
],
te: [
["ఇది ఏమిటి?", `Java 16 «jpackage» tool — Java app మరియు చిన్న runtime ని కలిపి native installers గా (.msi, .exe, .dmg, .deb, .rpm) తయారుచేస్తుంది.`],
["ఏ సమస్యను పరిష్కరిస్తుంది?", `ముందు users సరైన JRE install చేసి «java -jar» నడపాలి. ఇప్పుడు app తో పాటు runtime కూడా వస్తుంది — user కి ఒక సాధారణ installer.`],
["లోపల ఎలా పనిచేస్తుంది?", `jlink తో చిన్న runtime తయారు చేసి, native launcher జోడించి, OS packaging tools వాడుతుంది. ఏ OS కోసం package చేస్తున్నామో ఆ OS మీదే నడపాలి.`],
["ఆర్కిటెక్ట్ దృష్టిలో", `Desktop apps, developer tools, on-prem agents కి సరైనది. Servers కి container images. Code signing, update strategy ఆలోచించండి.`],
["జాగ్రత్తలు & బెస్ట్ ప్రాక్టీసులు", `- CI లో ప్రతి OS కి వేరుగా build చేయండి.`]
],
ex: [
["Creating an installer", `jpackage --name InventoryTool \\
         --input target/libs --main-jar inventory.jar \\
         --main-class com.acme.inventory.Main \\
         --app-version 2.3.0 \\
         --java-options "-Xmx512m" \\
         --type msi --win-menu --win-shortcut      # Windows
# macOS: --type dmg   Linux: --type deb / rpm`, null]
],
qa: [
["What does jpackage do?", `Builds platform-native installers or app images containing your application plus a Java runtime (typically jlink-trimmed) and a native launcher, so users don't need a separate Java installation.`]
]
},

strongencap: {
title: "Strong encapsulation of JDK internals (Java 16 / 17)",
en: [
["What it is", `- **Java 9**: modules encapsulate JDK internals, but «--illegal-access=permit» kept old reflective access working with warnings.
- **Java 16 (JEP 396)**: default changed to **deny**.
- **Java 17 (JEP 403)**: the «--illegal-access» option is removed; internals (e.g. «sun.*», «jdk.internal.*», private fields of «java.*» classes) are strongly encapsulated. Only explicit «--add-opens»/«--add-exports» can open them. «sun.misc.Unsafe» remains in «jdk.unsupported» (memory-access methods deprecated for removal since Java 23).`],
["The problem it solves", `Libraries reaching into JDK internals froze the platform — internals couldn't be changed without breaking the ecosystem — and created security risks. Strong encapsulation lets the JDK evolve and improves integrity ("integrity by default").`],
["How it works internally", `Module boundaries are enforced by the JVM: reflective «setAccessible(true)» into non-opened packages throws «InaccessibleObjectException». Static access to non-exported packages fails at compile and link time.`],
["Architect's view", `Upgrading from Java 8/11 to 17+ often fails here first: old versions of Lombok, Spring, Hibernate, Mockito, Groovy, Kryo, etc. used internals. Strategy:
- Upgrade libraries first (most fixed this years ago).
- Use «jdeps --jdk-internals» to find usages.
- Treat «--add-opens» as tracked tech debt with owners, not a permanent fix.
- Prefer supported replacements: VarHandle, MethodHandles, FFM API, Class-File API.`],
["Pitfalls & best practices", `Large lists of --add-opens in startup scripts hide risky dependencies; document why each exists and remove when upgrading.`]
],
te: [
["ఇది ఏమిటి?", `- Java 9: modules JDK internals ని దాచాయి, కానీ పాత access warnings తో పనిచేసేది.
- **Java 16**: default గా **deny**.
- **Java 17**: «--illegal-access» option తొలగించారు — JDK internals పూర్తిగా మూసివేయబడ్డాయి. «--add-opens» తో మాత్రమే తెరవవచ్చు.`],
["ఏ సమస్యను పరిష్కరిస్తుంది?", `Libraries JDK internals ని వాడటం వల్ల JDK ని మార్చలేని పరిస్థితి, security ప్రమాదాలు. Strong encapsulation వల్ల JDK స్వేచ్ఛగా అభివృద్ధి చెందుతుంది.`],
["లోపల ఎలా పనిచేస్తుంది?", `JVM module హద్దులను అమలు చేస్తుంది: తెరవని packages పై «setAccessible(true)» → «InaccessibleObjectException».`],
["ఆర్కిటెక్ట్ దృష్టిలో", `Java 8/11 నుంచి 17+ కి upgrade చేసేటప్పుడు ఇక్కడే మొదట fail అవుతుంది — పాత Lombok, Spring, Hibernate, Mockito versions. వ్యూహం:
- ముందు libraries upgrade చేయండి.
- «jdeps --jdk-internals» తో internal వాడకం కనుక్కోండి.
- «--add-opens» ని tech debt గా track చేయండి.
- VarHandle, FFM API లాంటి supported APIs వాడండి.`],
["జాగ్రత్తలు & బెస్ట్ ప్రాక్టీసులు", `ప్రతి --add-opens ఎందుకు ఉందో document చేసి, upgrade అయినప్పుడు తీసేయండి.`]
],
ex: [
["The typical failure and diagnosis", `// Old library code doing:
Field f = String.class.getDeclaredField("value");
f.setAccessible(true);
// Java 17: java.lang.reflect.InaccessibleObjectException:
//   Unable to make field private final byte[] java.lang.String.value accessible:
//   module java.base does not "opens java.lang" to unnamed module

$ jdeps --jdk-internals --multi-release 17 -cp 'libs/*' app.jar   # find internal API usage
$ java --add-opens java.base/java.lang=ALL-UNNAMED -jar app.jar  # temporary workaround`, null]
],
qa: [
["What changed with JEP 403 in Java 17?", `Strong encapsulation of JDK internals became mandatory: the --illegal-access flag was removed, so reflective access to non-opened internal packages always fails unless explicitly opened with --add-opens.`],
["How do you approach a Java 8 → 17 migration?", `Upgrade build tools and dependencies to Java-17-compatible versions; run jdeps to find internal API usage and removed modules (Java EE modules like JAXB/JAX-WS were removed in 11 — add them as dependencies); fix compile issues; run tests on 17; add temporary --add-opens only where unavoidable; compare GC/performance; roll out gradually.`]
]
},

randomgen: {
title: "Enhanced pseudo-random number generators (Java 17)",
en: [
["What it is", `JEP 356 introduced the «RandomGenerator» interface hierarchy («SplittableGenerator», «JumpableGenerator», «LeapableGenerator», «StreamableGenerator») and new algorithms (LXM family such as «L64X128MixRandom», Xoshiro, Xoroshiro). «Random», «SplittableRandom», «ThreadLocalRandom» and «SecureRandom» now implement «RandomGenerator». Select by name: «RandomGenerator.of("L64X128MixRandom")».`],
["The problem it solves", `Legacy PRNG classes were unrelated, couldn't be swapped, had weak statistical quality («java.util.Random» is a 48-bit LCG) and poor support for parallel streams of random numbers (simulations). The new API makes algorithms interchangeable and provides better-quality, splittable generators.`],
["How it works internally", `LXM generators combine a linear congruential generator with an xor-based generator and a mixing function — good statistical quality, fast, and splittable into statistically independent sub-generators for parallel computations. «RandomGeneratorFactory» lists available algorithms and their properties (period, statistical properties).`],
["Architect's view", `- Code against «RandomGenerator» so you can choose the algorithm per use case (and seed it for reproducible tests).
- Concurrency: «ThreadLocalRandom.current()» for general multi-threaded use; splittable generators for parallel simulations (Monte Carlo).
- **Security**: tokens, passwords, keys, session IDs → always «SecureRandom» — PRNGs are predictable.`],
["Pitfalls & best practices", `- Sharing one «java.util.Random» across threads causes contention.
- Never use «Math.random()»/«Random» for security tokens.`]
],
te: [
["ఇది ఏమిటి?", `Java 17 లో «RandomGenerator» interface మరియు కొత్త algorithms (LXM, Xoshiro) వచ్చాయి. «Random», «ThreadLocalRandom», «SecureRandom» అన్నీ ఈ interface ని implement చేస్తాయి. «RandomGenerator.of("L64X128MixRandom")» తో ఎంచుకోవచ్చు.`],
["ఏ సమస్యను పరిష్కరిస్తుంది?", `పాత random classes ఒకదానికొకటి సంబంధం లేనివి, మార్చుకోలేం, quality తక్కువ, parallel simulations కి సరిపోవు.`],
["లోపల ఎలా పనిచేస్తుంది?", `LXM generators మంచి statistical quality తో వేగంగా పనిచేస్తాయి, parallel పని కోసం స్వతంత్ర sub-generators గా విడగొట్టవచ్చు (split).`],
["ఆర్కిటెక్ట్ దృష్టిలో", `- «RandomGenerator» interface కి కోడ్ రాయండి — algorithm మార్చుకోవచ్చు, tests కి seed ఇవ్వవచ్చు.
- Multi-threaded కోసం «ThreadLocalRandom».
- **Security** (tokens, passwords, keys) కి ఎప్పుడూ «SecureRandom».`],
["జాగ్రత్తలు & బెస్ట్ ప్రాక్టీసులు", `- ఒకే «Random» ని threads మధ్య పంచుకుంటే contention.
- Security tokens కి «Math.random()» ఎప్పుడూ వాడకండి.`]
],
ex: [
["Choosing algorithms through one interface", `RandomGenerator fast = RandomGenerator.of("L64X128MixRandom");
RandomGenerator.SplittableGenerator root =
        (RandomGenerator.SplittableGenerator) RandomGeneratorFactory.of("L64X256MixRandom").create(42); // seeded

double piEstimate = root.splits(8).parallel()                    // independent generators
    .mapToLong(g -> IntStream.range(0, 1_000_000)
        .filter(i -> { double x = g.nextDouble(), y = g.nextDouble(); return x*x + y*y <= 1; })
        .count())
    .sum() * 4.0 / 8_000_000;

String token = HexFormat.of().formatHex(SecureRandom.getInstanceStrong().generateSeed(32)); // security`, null]
],
qa: [
["What did JEP 356 add?", `A common RandomGenerator interface hierarchy, a factory to select algorithms by name, and new high-quality algorithms (LXM, Xoshiro/Xoroshiro), with support for splittable/jumpable generators for parallel use.`],
["Which random generator should you use for session tokens?", `SecureRandom — cryptographically strong and unpredictable. Other PRNGs are fast but predictable from their outputs.`]
]
},

webserver: {
title: "Simple Web Server — jwebserver (Java 18)",
en: [
["What it is", `JEP 408 added a minimal **static-file HTTP/1.1 server**: the «jwebserver» command and the «SimpleFileServer» API (in «com.sun.net.httpserver»). It serves files from a directory, supports only GET/HEAD, has no HTTPS, and by default binds to loopback on port 8000.`],
["The problem it solves", `Developers needed quick ways to serve files for testing, prototyping, teaching, or as a mock endpoint — previously Python's «http.server» or installing a separate server.`],
["How it works internally", `Built on the long-standing JDK «HttpServer» («com.sun.net.httpserver»). «SimpleFileServer.createFileServer(addr, root, outputLevel)» returns an HttpServer with a file handler; «createFileHandler» and «HttpHandlers.of/handleOrElse» (Java 18) let you compose simple handlers and request filters.`],
["Architect's view", `Strictly a **development and testing tool**: serve front-end builds locally, host fixture files for integration tests, stub external endpoints. Not for production — no TLS, no auth, no performance tuning, single directory. For embedded production HTTP use a proper server (Netty, Jetty, Undertow, Helidon, Spring Boot).`],
["Pitfalls & best practices", `- Binding to 0.0.0.0 exposes your files to the network — keep loopback for dev.
- Directory listings are enabled — don't serve sensitive folders.`]
],
te: [
["ఇది ఏమిటి?", `Java 18 లో «jwebserver» command — ఒక folder లోని static files ని HTTP ద్వారా serve చేసే చిన్న server. GET/HEAD మాత్రమే, HTTPS లేదు, default గా localhost:8000.`],
["ఏ సమస్యను పరిష్కరిస్తుంది?", `Testing, prototyping, teaching కోసం files ని త్వరగా serve చేయాలి — ముందు Python «http.server» వాడేవాళ్ళం.`],
["లోపల ఎలా పనిచేస్తుంది?", `JDK లోని పాత «HttpServer» మీద నిర్మించారు. «SimpleFileServer» API తో code నుంచి కూడా వాడవచ్చు.`],
["ఆర్కిటెక్ట్ దృష్టిలో", `కేవలం **development/testing tool** — front-end builds serve చేయడం, tests కి fixture files, external endpoints ని stub చేయడం. Production కి కాదు — TLS, auth లేవు.`],
["జాగ్రత్తలు & బెస్ట్ ప్రాక్టీసులు", `- 0.0.0.0 పై bind చేస్తే network కి files బయటపడతాయి.
- Sensitive folders ని serve చేయకండి.`]
],
ex: [
["CLI and API", `$ jwebserver --directory ./dist --port 8080
Serving /home/asha/app/dist and subdirectories on 127.0.0.1 port 8080

// In an integration test: serve fixtures
HttpServer server = SimpleFileServer.createFileServer(
        new InetSocketAddress(InetAddress.getLoopbackAddress(), 0),   // random free port
        Path.of("src/test/resources/fixtures").toAbsolutePath(),
        SimpleFileServer.OutputLevel.INFO);
server.start();
int port = server.getAddress().getPort();
// ... call http://localhost:port/orders.json ...
server.stop(0);`, null]
],
qa: [
["Is jwebserver suitable for production?", `No. It's a minimal static file server for development, testing and education: HTTP/1.1 only, GET/HEAD, no HTTPS, no authentication, not tuned for performance.`]
]
},

utf8: {
title: "UTF-8 by default (Java 18)",
en: [
["What it is", `JEP 400: the default charset of standard Java APIs is **UTF-8 on all platforms**. APIs like «FileReader», «FileWriter», «InputStreamReader», «PrintStream», «Files» (already UTF-8), «String.getBytes()», «new String(bytes)» and «Formatter» now use UTF-8 when no charset is given. The old behaviour (OS locale-dependent) can be restored with «-Dfile.encoding=COMPAT». «System.out» uses «stdout.encoding» (the console's encoding).`],
["The problem it solves", `Before Java 18 the default charset came from the OS: UTF-8 on Linux/macOS but e.g. windows-1252 on Windows. The same program wrote different bytes on different machines — corrupted Telugu/Hindi/emoji text and "works on my machine" bugs.`],
["How it works internally", `«Charset.defaultCharset()» returns UTF-8 unless «file.encoding=COMPAT». A new property «native.encoding» exposes the OS encoding for code that genuinely needs it. Source files are also compiled as UTF-8 by default («javac -encoding» still overrides).`],
["Architect's view", `Positive change, but plan the upgrade on Windows: existing files written with the old default (e.g. Cp1252) will now be **read incorrectly**. Inventory file/report integrations, legacy batch jobs and CSV exports for Excel. Best practice remains: **always specify the charset explicitly at system boundaries** (files, HTTP, messaging, DB drivers), and use UTF-8 end to end.`],
["Pitfalls & best practices", `- Windows console may still show garbled output — configure the terminal (chcp 65001) or «stdout.encoding».
- Excel opening UTF-8 CSV may need a BOM.`]
],
te: [
["ఇది ఏమిటి?", `Java 18 నుంచి అన్ని platforms పై default charset **UTF-8**. «FileReader», «FileWriter», «getBytes()» charset ఇవ్వకపోతే UTF-8 వాడతాయి. పాత behaviour కావాలంటే «-Dfile.encoding=COMPAT».`],
["ఏ సమస్యను పరిష్కరిస్తుంది?", `ముందు default charset OS మీద ఆధారపడేది: Linux లో UTF-8, Windows లో windows-1252. ఒకే program వేర్వేరు machines పై వేర్వేరు bytes రాసేది — తెలుగు, హిందీ, emoji text పాడయ్యేది.`],
["లోపల ఎలా పనిచేస్తుంది?", `«Charset.defaultCharset()» UTF-8 ఇస్తుంది. OS encoding కావాలంటే «native.encoding» property. Source files కూడా UTF-8 గా compile అవుతాయి.`],
["ఆర్కిటెక్ట్ దృష్టిలో", `మంచి మార్పు, కానీ Windows లో upgrade జాగ్రత్తగా: పాత default తో రాసిన files ఇప్పుడు తప్పుగా చదవబడతాయి. System హద్దుల వద్ద ఎప్పుడూ charset ని స్పష్టంగా ఇవ్వండి; end-to-end UTF-8 వాడండి.`],
["జాగ్రత్తలు & బెస్ట్ ప్రాక్టీసులు", `- Windows console లో ఇంకా garbled output రావచ్చు — terminal ని configure చేయండి.
- Excel లో UTF-8 CSV కి BOM అవసరం కావచ్చు.`]
],
ex: [
["Default vs explicit charset", `System.out.println(Charset.defaultCharset());           // UTF-8 (Java 18+)
System.out.println(System.getProperty("native.encoding")); // e.g. Cp1252 on Windows

// Reading a legacy file produced by an old Windows app:
try (var r = Files.newBufferedReader(Path.of("legacy.csv"), Charset.forName("windows-1252"))) { ... }

// Writing: be explicit anyway
Files.writeString(Path.of("report.txt"), "నమస్తే Java", StandardCharsets.UTF_8);`, null]
],
qa: [
["What changed in Java 18 regarding charsets?", `JEP 400 made UTF-8 the default charset for standard APIs on all OSes, independent of locale; COMPAT mode restores the old behaviour, and native.encoding exposes the OS encoding.`],
["What migration risk does it introduce?", `On systems whose old default wasn't UTF-8 (mainly Windows), reading existing files or exchanging data without explicit charsets can now decode incorrectly. Audit I/O code and specify charsets explicitly.`]
]
},

javadocevo: {
title: "Javadoc evolution: @snippet (Java 18) and Markdown comments (Java 23)",
en: [
["What it is", `- **JEP 413 (Java 18)**: the «{@snippet ...}» tag for code examples in API docs — inline or **external** (from a real source file region), with highlighting, links and markup («@highlight», «@replace», «@link»).
- **JEP 467 (Java 23)**: documentation comments can be written in **Markdown** using «///» line comments, including tables, lists, code fences and «[java.util.List]» style links.`],
["The problem it solves", `«<pre>{@code ...}</pre>» examples were hard to format, couldn't be compiled or tested, and drifted out of date. HTML-heavy Javadoc was painful to write and read in source.`],
["How it works internally", `External snippets reference «@start/@end region» markers in source files that live in a «snippet-files» directory or a configured snippet path — those files can be compiled and tested in the build, so examples stay correct. Markdown comments are parsed with CommonMark plus Javadoc extensions; block tags («@param», «@return») still work.`],
["Architect's view", `Documentation is part of an API's contract. For libraries and platform teams: use compiled external snippets so examples break the build when APIs change ("docs as tests"), and adopt Markdown comments for readability. Publish docs from CI with every release.`],
["Pitfalls & best practices", `- Mixing «/** */» HTML and «///» Markdown styles in a codebase hurts consistency — choose one convention.
- Markdown docs need JDK 23+ javadoc to render.`]
],
te: [
["ఇది ఏమిటి?", `- **Java 18**: «{@snippet}» tag — API docs లో code examples, బయటి source file నుంచి కూడా, highlighting తో.
- **Java 23**: «///» తో **Markdown** లో documentation comments రాయవచ్చు.`],
["ఏ సమస్యను పరిష్కరిస్తుంది?", `పాత «<pre>{@code}</pre>» examples format చేయడం కష్టం, compile/test చేయలేం, త్వరగా పాతబడతాయి. HTML Javadoc చదవడం, రాయడం కష్టం.`],
["లోపల ఎలా పనిచేస్తుంది?", `External snippets source files లోని «@start/@end» regions ని సూచిస్తాయి — ఆ files build లో compile, test అవుతాయి కాబట్టి examples ఎప్పుడూ సరైనవి. Markdown CommonMark తో parse అవుతుంది.`],
["ఆర్కిటెక్ట్ దృష్టిలో", `Documentation కూడా API contract లో భాగం. API మారితే build fail అయ్యేలా compiled snippets వాడండి ("docs as tests"). CI నుంచి ప్రతి release కి docs publish చేయండి.`],
["జాగ్రత్తలు & బెస్ట్ ప్రాక్టీసులు", `- ఒకే codebase లో HTML, Markdown శైలులు కలపకండి.`]
],
ex: [
["@snippet (Java 18)", `/**
 * Calculates the order total.
 * {@snippet :
 *   var calc = new PriceCalculator();
 *   BigDecimal total = calc.total(items);   // @highlight substring="total"
 * }
 * External, compiled example:
 * {@snippet file="PriceCalculatorExamples.java" region="basic-usage"}
 */
public BigDecimal total(List<Item> items) { ... }`, null],
["Markdown doc comment (Java 23)", `/// Returns the **active** customers for a tenant.
///
/// | Status | Included |
/// |--------|----------|
/// | ACTIVE | yes      |
/// | LOCKED | no       |
///
/// See [CustomerRepository#findAll] for the unfiltered list.
///
/// @param tenantId the tenant identifier
/// @return an unmodifiable list, never \`null\`
public List<Customer> activeCustomers(String tenantId) { ... }`, null]
],
qa: [
["What problem does the @snippet tag solve?", `It provides a proper way to include code examples in API docs, including external snippets from real source files that can be compiled and tested, preventing outdated or broken examples.`],
["How do you write Markdown documentation comments?", `Since Java 23, use consecutive «///» line comments; the content is CommonMark with Javadoc extensions (reference links like [String#length], block tags like @param).`]
]
}

});
