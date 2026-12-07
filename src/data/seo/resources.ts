import type { SeoResourceEntry } from "@/types/seo";

export const SEO_RESOURCES: SeoResourceEntry[] = [
  {
    slug: "coffee-brew-ratio-extraction-calculator",
    title: "Coffee Brew Ratio, Extraction Yield & Recipe Scaler",
    seoTitle: "Coffee Brew Ratio & Extraction Yield Calculator",
    metaDescription:
      "Free offline-capable coffee brew ratio, mass-balance extraction yield (EY%), and Hamilton-Hare pour-step scaler based on Coffee Creator math.",
    kind: "tool",
    clusterId: "specialty-coffee-science",
    status: "published",
    indexable: true,
    reviewedAt: "2026-11-26T00:00:00Z",
    readingTimeMinutes: 6,
    directAnswer:
      "Brew ratio equals water mass divided by dry dose (1:W/D), while cup-only Extraction Yield (EY%) equals (Measured Beverage Mass x Measured TDS%) / Dry Dose. For multi-pour V60 recipes, Hamilton-Hare largest-remainder rounding keeps scaled pour steps equal to the exact target water mass.",
    disclosure:
      "First-party engineering reference: equations below mirror CoffeeScienceEngine in the open Coffee Creator Android project.",
    limitations:
      "Cup-only mass balance assumes coffee-derived dissolved solids without milk, sugar, or syrups. Total immersion methods retain dissolved solids in spent grounds, so cup EY% omits retained solubles.",
    toolId: "coffee-extraction-calculator",
    sections: [
      {
        id: "mass-balance-math",
        heading: "1. Cup-Only Mass Balance & TDS Measurement Discipline",
        paragraphs: [
          "Brewers often multiply initial pour water by refractometer Total Dissolved Solids (TDS%) when estimating Extraction Yield, which inflates results because coffee grounds absorb roughly 1.8x to 2.2x their dry mass in liquid.",
          "In CoffeeScienceEngine, percolation extraction yield requires measured beverage weight inside the server rather than inferred kettle water. Every step uses explicit unit guards (mass in grams, concentration in % w/w) and rejects physically impossible results exceeding 100% of dose mass.",
        ],
        bullets: [
          "Brew Ratio = Water Mass (g) / Coffee Dose (g), reported cleanly as 1:R.",
          "Extraction Yield (%) = (Beverage Mass (g) x Measured TDS (%)) / Dose (g).",
          "Upper physical guard rejects inputs where dissolved coffee solids exceed dry dose weight.",
        ],
      },
      {
        id: "hamilton-hare-scaling",
        heading: "2. Why Pour Steps Use Hamilton-Hare Apportionment",
        paragraphs: [
          "Naive per-step rounding when scaling a 250 g pour-over recipe up to 420 g frequently leaves a 0.2 g to 0.5 g cumulative mismatch between individual pour steps and the final target mass.",
          "Applying the Hamilton-Hare largest-remainder method at a 0.1 g quantum allocates fractional remainders to the largest remainders first, preserving monotonic cumulative pour checkpoints on a digital scale.",
        ],
        codeSnippet: {
          caption: "Ported invariant from CoffeeScienceEngine.scaleRecipeSteps",
          language: "kotlin",
          code: "val totalQuantums = targetWater.divide(quantum, 0, RoundingMode.HALF_UP).toInt()\nval deficit = (totalQuantums - allocated).coerceIn(0, items.size)\n// Assign +1 quantum to steps with largest fractional remainders",
        },
      },
    ],
    faq: [
      {
        question: "Why must beverage weight be measured instead of brew water weight?",
        answer:
          "Spent coffee grounds retain water during percolation. Multiplying kettle water by TDS overestimates dissolved mass in the cup.",
      },
      {
        question: "Does this calculator infer extraction yield without a refractometer?",
        answer:
          "No. Without a measured TDS reading, brew ratio calculation remains valid while Extraction Yield requires an explicit optical or oven-dried TDS input.",
      },
      {
        question: "Where does this math run on mobile?",
        answer:
          "Coffee Creator executes the identical BigDecimal engine offline on Android alongside Bluetooth scale timers and CVA sensory sheets.",
      },
    ],
    relatedProjectSlugs: ["coffee-creator"],
    relatedResourceSlugs: ["beanconqueror-and-filtru-alternatives-android"],
    competitorIds: ["beanconqueror", "filtru"],
    sources: [
      "https://github.com/Adrian463588/coffee-creator/blob/main/app/src/main/java/com/coffeecreator/app/core/engine/CoffeeScienceEngine.kt",
      "https://beanconqueror.com",
    ],
  },
  {
    slug: "perfume-concentration-dilution-calculator",
    title: "Perfume Concentration & Dilution Batch Calculator",
    seoTitle: "Perfume Concentration & Batch Dilution Calculator",
    metaDescription:
      "Calculate fragrance oil percentage, EDP/EDT/Extrait concentration bands, target batch weights, and top/heart/base note ratios based on ParfumCreator.",
    kind: "tool",
    clusterId: "perfumery-formulation",
    status: "published",
    indexable: true,
    reviewedAt: "2026-11-26T00:00:00Z",
    readingTimeMinutes: 5,
    directAnswer:
      "Fragrance concentration equals (Non-Solvent Fragrance Oil Mass / Total Formula Weight) x 100%. Standard classification brackets treat >=20% as Parfum Extrait, 15%–20% as Eau de Parfum (EDP), 8%–15% as Eau de Toilette (EDT), 4%–8% as Eau de Cologne (EDC), and <4% as Eau Fraiche.",
    disclosure:
      "First-party engineering reference: equations mirror FormulaCalculationEngine and NativeSecurityBridge in ParfumCreator.",
    limitations:
      "The Scent Profile Level (SPL) metric is an unvalidated structural weight heuristic and does not predict real skin sillage, projection, longevity, or IFRA Category 4 dermal safety limits.",
    toolId: "perfume-concentration-calculator",
    sections: [
      {
        id: "solvent-classification",
        heading: "1. Distinguishing Carrier Solvents From Aromatic Mass",
        paragraphs: [
          "Accurate concentration percentage requires excluding clean carrier solvents (such as ethanol, dipropylene glycol, triethyl citrate, IPM, MCT oil, and distilled water) from the aromatic numerator while keeping them in total solution mass.",
          "In ParfumCreator, diluted aromatic specialties whose exact internal diluent percentage is unknown are intentionally kept in the aromatic mass rather than fabricated, preventing misleading IFRA or yield numbers.",
        ],
        bullets: [
          "Parfum Extrait: >= 20% fragrance oil by weight.",
          "Eau de Parfum (EDP): 15.0% to < 20.0% by weight.",
          "Eau de Toilette (EDT): 8.0% to < 15.0% by weight.",
          "Eau de Cologne (EDC): 4.0% to < 8.0% by weight.",
        ],
      },
      {
        id: "heuristic-spl-boundaries",
        heading: "2. Heuristic Note Balance & Safety Disclaimers",
        paragraphs: [
          "ParfumCreator computes a structural balance score weighting Top notes at 0.5, Middle/Heart notes at 1.0, and Base notes at 1.5 relative to overall concentration. This gives formulators an immediate sanity check when top-heavy citrus accords shift toward amber or woody anchors.",
          "Because vapor pressure, fixative interactions, skin chemistry, and IFRA restricted substances depend on CAS-level molecular data rather than macro note labels, every output treats SPL strictly as a comparative drafting aid.",
        ],
        codeSnippet: {
          caption: "Heuristic note balance implemented in NativeSecurityBridge",
          language: "kotlin",
          code: "val noteWeightFactor = ((normBase * 1.5) + (normMid * 1.0) + (normTop * 0.5)) / 3.0\nval spl = (concentrationPct * noteWeightFactor).coerceIn(0.0, 100.0)",
        },
      },
    ],
    faq: [
      {
        question: "Why convert mL to grams using specific gravity before scaling?",
        answer:
          "Essential oils, resins, and perfumer alcohol differ in density. Weighing ingredients directly in grams avoids volume contraction and density drift across batches.",
      },
      {
        question: "Does this calculator verify IFRA Category 4 compliance?",
        answer:
          "No. You must check CAS-level restricted constituent limits against official IFRA Amendments for every raw oil and specialty base before skin application or sale.",
      },
    ],
    relatedProjectSlugs: ["parfum-creator"],
    relatedResourceSlugs: ["coffee-brew-ratio-extraction-calculator"],
    competitorIds: ["perfumersworld"],
    sources: [
      "https://github.com/Adrian463588/ParfumCreator/blob/main/app/src/main/kotlin/com/parfumecreator/domain/engine/FormulaCalculationEngine.kt",
      "https://github.com/Adrian463588/ParfumCreator/blob/main/app/src/main/kotlin/com/parfumecreator/domain/model/Enums.kt",
    ],
  },
  {
    slug: "automate-plus-vs-selenium-ide-katalon",
    title: "AutomatePlus vs Selenium IDE vs Katalon Studio",
    seoTitle: "AutomatePlus vs Selenium IDE & Katalon Studio",
    metaDescription:
      "Architectural comparison of local code-exporting QA recorders: AutomatePlus SessionIR vs open-source Selenium IDE and commercial Katalon Studio.",
    kind: "comparison",
    clusterId: "qa-devops-automation",
    status: "published",
    indexable: true,
    reviewedAt: "2026-11-26T00:00:00Z",
    readingTimeMinutes: 7,
    directAnswer:
      "Selenium IDE suits quick W3C browser extensions exporting raw WebDriver scripts, Katalon provides an all-in-one commercial IDE spanning Web/Mobile/API under proprietary projects, and AutomatePlus (currently v1.7.1 portable preview) compiles a local SessionIR into clean Web, Android, and API suites using Tauri 2 and Rust without cloud lock-in.",
    disclosure:
      "Disclosure: Adrian Syah Abidin authored AutomatePlus. Claims below distinguish shipped code-export capabilities from disabled preview features.",
    limitations:
      "AutomatePlus v1.7.1 is a portable Windows x64 preview (requires WebView2 Runtime). Unverified live recording/execution runtime bridges remain explicitly gated as disabled or Blocked rather than claimed production-ready.",
    comparisonMatrix: {
      columns: [
        { key: "criterion", label: "Capability" },
        { key: "automateplus", label: "AutomatePlus (v1.7.1 Preview)", isFirstParty: true },
        { key: "selenium-ide", label: "Selenium IDE" },
        { key: "katalon", label: "Katalon Studio / Platform" },
      ],
      rows: [
        {
          criterion: "Architecture & Runtime",
          values: {
            automateplus: "Windows desktop (Tauri 2 + Rust + TypeScript), zero telemetry or cloud control plane",
            "selenium-ide": "Browser extension (Chrome, Firefox, Edge)",
            katalon: "Commercial desktop IDE + optional TestOps SaaS analytics",
          },
        },
        {
          criterion: "Exported Code Targets",
          values: {
            automateplus: "SessionIR compiles into 27 Web (Playwright/Cypress/Selenium/Puppeteer/Robot), Android (Appium/Espresso/Maestro/Robolectric), and API (HTTP/k6) targets",
            "selenium-ide": "C# NUnit, Java JUnit, JS Mocha, Python pytest, Ruby RSpec",
            katalon: "Internal Groovy/Java Manual + Script dual-view inside Katalon project format",
          },
        },
        {
          criterion: "Vendor Lock-In",
          values: {
            automateplus: "None for exported code; standalone Git-friendly project output",
            "selenium-ide": "None; outputs standard Selenium WebDriver calls",
            katalon: "Moderate-high; tied to Katalon runtime & licensing for enterprise CI scale",
          },
        },
        {
          criterion: "Maturity & Production Caveat",
          values: {
            automateplus: "Preview build; code generation tested while live device execution bridges remain gated",
            "selenium-ide": "Mature W3C extension; Web-only scope",
            katalon: "Established enterprise suite across Web, Mobile, API, and Desktop",
          },
        },
      ],
    },
    sections: [
      {
        id: "ir-vs-raw-recording",
        heading: "1. Intermediate Representation (SessionIR) vs Raw Recording",
        paragraphs: [
          "Browser recorders like Selenium IDE excel at rapid click-and-type capture, yet raw WebDriver scripts suffer from selector fragility and remain locked to single-platform browser flows. When QA teams later introduce mobile regression or API stress tests, they maintain separate toolchains.",
          "AutomatePlus models actions as a neutral SessionIR graph first, then passes the verified structure through TypeScript generator packages spanning Playwright, Cypress, Appium, Maestro, HTTP clients, and k6 stress scenarios.",
        ],
        bullets: [
          "Prefer Selenium IDE when you want a zero-install browser extension to draft WebDriver snippets in seconds.",
          "Prefer Katalon Studio when non-coding manual testers need a managed commercial SaaS suite spanning TestOps and device clouds.",
          "Explore AutomatePlus to evaluate local Rust/Tauri SessionIR synthesis outputting idiomatic code across Web, Android, and API repositories.",
        ],
      },
      {
        id: "truthful-boundaries",
        heading: "2. Explicit Preview Limitations in AutomatePlus v1.7.1",
        paragraphs: [
          "Engineering credibility depends on stating what does not work yet alongside what ships cleanly. In AutomatePlus v1.7.1, the contract schemas, capability matrix parsers, and multi-target generators execute under local Vitest contracts, whereas unverified runtime device recorders remain marked Blocked in the UI rather than faked.",
        ],
      },
    ],
    faq: [
      {
        question: "Can AutomatePlus replace Playwright Codegen today?",
        answer:
          "Playwright Codegen remains the fastest production CLI when your team writes exclusively Playwright suites. AutomatePlus focuses on generating multi-stack scaffolds (Web, Android, API, k6) from one shared SessionIR definition.",
      },
      {
        question: "Does Katalon allow completely free commercial CI scaling?",
        answer:
          "While Katalon has free tiers, distributed CI orchestration and TestOps analytics are gated behind paid enterprise licensing per Katalon documentation.",
      },
    ],
    relatedProjectSlugs: ["automate-plus", "demo-evershop-cypress", "saucedemo-cypress-bdd-jenkins"],
    relatedResourceSlugs: [
      "playwright-vs-cypress-cicd-tradeoffs",
      "rust-tauri-kmp-offline-workstation-architecture",
    ],
    competitorIds: ["selenium-ide", "katalon", "playwright", "cypress"],
    sources: [
      "https://github.com/Adrian463588/AutomatePlus",
      "https://www.selenium.dev/selenium-ide/",
      "https://katalon.com",
      "https://playwright.dev",
    ],
  },
  {
    slug: "playwright-vs-cypress-cicd-tradeoffs",
    title: "Playwright vs Cypress in CI/CD & Cross-Origin E2E",
    seoTitle: "Playwright vs Cypress: CI/CD & Cross-Origin Trade-Offs",
    metaDescription:
      "Evidence-based engineering comparison of Playwright and Cypress for parallel CI workers, cross-origin flows, language support, and Jenkins/GitHub Actions pipelines.",
    kind: "comparison",
    clusterId: "qa-devops-automation",
    status: "published",
    indexable: true,
    reviewedAt: "2026-11-26T00:00:00Z",
    readingTimeMinutes: 6,
    directAnswer:
      "Choose Playwright for free cross-machine parallel sharding, WebKit coverage, multi-tab or multi-origin workflows, and multi-language teams (JS/TS, Python, Java, .NET). Choose Cypress when tight in-browser time-travel component debugging inside a single JS/TS frontend repository outweighs multi-tab or paid cloud parallelization limits.",
    disclosure:
      "Independent engineering evaluation comparing third-party frameworks from official Playwright and Cypress documentation alongside live repository pipelines.",
    comparisonMatrix: {
      columns: [
        { key: "dimension", label: "Engineering Dimension" },
        { key: "playwright", label: "Playwright" },
        { key: "cypress", label: "Cypress" },
      ],
      rows: [
        {
          criterion: "Execution Boundary",
          values: {
            playwright: "Out-of-process via DevTools/WebSocket protocols",
            cypress: "In-process inside the browser event loop",
          },
        },
        {
          criterion: "Supported Languages",
          values: {
            playwright: "TypeScript, JavaScript, Python, Java, .NET",
            cypress: "JavaScript and TypeScript only",
          },
        },
        {
          criterion: "Multi-Tab & Cross-Origin",
          values: {
            playwright: "Native multi-tab contexts & cross-origin pages",
            cypress: "Single-tab core; cross-origin requires explicit cy.origin() blocks",
          },
        },
        {
          criterion: "CI Parallel Sharding Cost",
          values: {
            playwright: "Built-in free worker scaling & --shard splitting",
            cypress: "Open-source single-node core; cloud parallel orchestration via Cypress Cloud",
          },
        },
        {
          criterion: "Diagnostic Replay",
          values: {
            playwright: "Trace Viewer (DOM snapshot + network + console timeline)",
            cypress: "In-runner Command Log with live state time-travel",
          },
        },
      ],
    },
    sections: [
      {
        id: "in-process-vs-out-of-process",
        heading: "1. Why Execution Boundaries Decide Flake Patterns",
        paragraphs: [
          "Cypress runs directly alongside application code inside the browser, giving frontend developers synchronous DOM inspection and straightforward XHR interception via cy.intercept(). That design becomes restrictive when payment gateways or OAuth logins open secondary tabs or external origins.",
          "Playwright communicates from outside the browser across isolated BrowserContexts. Each test receives clean cookies, localStorage, and multi-window capabilities with negligible context startup cost—why modern Next.js portfolios and static verification harnesses pair cleanly with Playwright + axe-core.",
        ],
      },
      {
        id: "jenkins-and-bdd-practice",
        heading: "2. Practical Selection in Enterprise & Portfolio Pipelines",
        paragraphs: [
          "For BDD-heavy TypeScript teams integrating Cucumber reports directly into Jenkins pipelines, Cypress remains clean and readable when test flows stay inside one primary domain—as implemented in this portfolio's EverShop and SauceDemo Cypress frameworks.",
          "Once pipelines expand across static audits, multi-viewport matrices (320px to 1920px), WebGL canvas fallback tests, and parallel CI workers without SaaS dashboard cost, Playwright eliminates structural bottlenecks.",
        ],
      },
    ],
    faq: [
      {
        question: "Can Playwright and Cypress both run in headless CI containers?",
        answer:
          "Yes. Both support Docker/Linux CI execution in Jenkins and GitHub Actions; Playwright additionally bundles Chromium, Firefox, and WebKit binaries consistently.",
      },
      {
        question: "Does Playwright auto-wait assertions like Cypress?",
        answer:
          "Yes. Playwright web-first assertions retry actionability checks (attached, visible, stable, enabled) automatically before throwing timeout errors.",
      },
    ],
    relatedProjectSlugs: ["demo-evershop-cypress", "saucedemo-cypress-bdd-jenkins", "automate-plus"],
    relatedResourceSlugs: ["automate-plus-vs-selenium-ide-katalon"],
    competitorIds: ["playwright", "cypress"],
    sources: [
      "https://playwright.dev",
      "https://docs.cypress.io",
      "https://github.com/Adrian463588/demo-evershop-cypress",
    ],
  },
  {
    slug: "beanconqueror-and-filtru-alternatives-android",
    title: "Beanconqueror vs Filtru vs Coffee Creator on Android",
    seoTitle: "Beanconqueror & Filtru Alternatives for Android",
    metaDescription:
      "Comparison of offline coffee brewing trackers: Beanconqueror open-source scale logging, Filtru Apple-centric UX, Brewfather disambiguation, and Coffee Creator Android AI.",
    kind: "alternative",
    clusterId: "specialty-coffee-science",
    status: "published",
    indexable: true,
    reviewedAt: "2026-11-26T00:00:00Z",
    readingTimeMinutes: 6,
    directAnswer:
      "Beanconqueror leads for open-source multi-brand Bluetooth scale telemetry across Android and iOS, Filtru shines for Apple Live Activities and watch haptics, and Coffee Creator serves Android 8+ users wanting native Material 3 timers, SCA CVA cupping forms, offline OCR bag extraction, and precision mass-balance calculators—while Brewfather serves beer homebrewing, not filter coffee.",
    disclosure:
      "Disclosure: Adrian Syah Abidin built Coffee Creator. Comparisons cite verified public websites and repositories.",
    comparisonMatrix: {
      columns: [
        { key: "aspect", label: "Criteria" },
        { key: "beanconqueror", label: "Beanconqueror" },
        { key: "filtru", label: "Filtru Coffee" },
        { key: "coffee-creator", label: "Coffee Creator (v1.14.7)", isFirstParty: true },
      ],
      rows: [
        {
          criterion: "License & Storage",
          values: {
            beanconqueror: "Free open-source, 100% local storage",
            filtru: "Commercial freemium (Filtru Pro)",
            "coffee-creator": "Public Android source repository, 100% offline local DB + ObjectBox vectors",
          },
        },
        {
          criterion: "Primary Platform Focus",
          values: {
            beanconqueror: "Cross-platform Android + iOS",
            filtru: "iOS / Apple Watch flagship UX",
            "coffee-creator": "Native Android (Kotlin, Jetpack Compose, Material 3, API 26–35)",
          },
        },
        {
          criterion: "Bluetooth Scales",
          values: {
            beanconqueror: "Extensive hardware matrix (Decent, Acaia, Felicita, Skale2, pressensor)",
            filtru: "Acaia, Timemore, Felicita, DiFluid scales",
            "coffee-creator": "Manual haptic/alarm pour timers + BLE scale abstraction layer",
          },
        },
        {
          criterion: "Sensory & On-Device AI",
          values: {
            beanconqueror: "30+ structured parameters & roast/water logs",
            filtru: "Step timers & tasting notes",
            "coffee-creator": "SCA CVA cupping evaluation forms, offline Tesseract bag OCR, local Gemma 4 RAG",
          },
        },
      ],
    },
    sections: [
      {
        id: "choosing-right-tracker",
        heading: "1. Choosing Between Scale Telemetry, iOS Polish, and Android CVA Tools",
        paragraphs: [
          "When searching for Android alternatives to Filtru, many baristas evaluate Beanconqueror first because it is open source, ad-free, and supports real-time pressure/flow graphs from wide Bluetooth scale hardware.",
          "Meanwhile, brewers comparing apps sometimes stumble onto Brewfather; per official documentation at brewfather.app, Brewfather targets grain mash pH, IBU bitterness, and beer fermentation rather than filter coffee percolation or CVA sensory evaluation.",
        ],
      },
      {
        id: "where-coffee-creator-fits",
        heading: "2. Where Coffee Creator Fits",
        paragraphs: [
          "Coffee Creator focuses specifically on Android tactile ergonomics (direct alarm-grade haptics tested on Galaxy S20 Ultra), deterministic BigDecimal extraction math, SCA CVA cupping scoring, and local OCR bag capture without uploading bean history to cloud servers.",
        ],
      },
    ],
    faq: [
      {
        question: "Does Brewfather replace Beanconqueror or Filtru for pour-over coffee?",
        answer:
          "No. Brewfather is dedicated craft beer and cider brewing software covering IBU, SRM, and hydrometer telemetry rather than coffee dialing.",
      },
      {
        question: "Can I try Coffee Creator extraction math without installing an APK?",
        answer:
          "Yes. Use our online Coffee Brew Ratio & Extraction Yield Calculator running the same CoffeeScienceEngine formulas in your browser.",
      },
    ],
    relatedProjectSlugs: ["coffee-creator"],
    relatedResourceSlugs: ["coffee-brew-ratio-extraction-calculator"],
    competitorIds: ["beanconqueror", "filtru", "brewfather"],
    sources: [
      "https://beanconqueror.com",
      "https://github.com/graphefruit/Beanconqueror",
      "https://getfiltru.com",
      "https://brewfather.app",
      "https://github.com/Adrian463588/coffee-creator",
    ],
  },
  {
    slug: "quran-plus-vs-quran-com-muslim-pro-tarteel",
    title: "QuranPlus vs Quran.com, Muslim Pro & Tarteel",
    seoTitle: "QuranPlus vs Quran.com, Muslim Pro & Tarteel",
    metaDescription:
      "Comparison of Android Quran study apps: Quran for Android open-source reader, Tarteel AI recitation check, Muslim Pro lifestyle suite, and offline QuranPlus RAG.",
    kind: "alternative",
    clusterId: "offline-first-android",
    status: "published",
    indexable: true,
    reviewedAt: "2026-11-26T00:00:00Z",
    readingTimeMinutes: 6,
    directAnswer:
      "Quran for Android (Quran.com) leads as an open-source, ad-free mushaf reader; Tarteel specializes in cloud AI recitation mistake detection; Muslim Pro provides an all-in-one freemium lifestyle suite with streaming; and QuranPlus unifies 30-Juz word-by-word reading, 9-kitab Hadith FTS5 search, and local on-device RAG Q&A cleanly offline.",
    disclosure:
      "Disclosure: Adrian Syah Abidin authored QuranPlus. Features reflect official documentation verified as of 2026-11-26.",
    comparisonMatrix: {
      columns: [
        { key: "feature", label: "Capability" },
        { key: "quranplus", label: "QuranPlus (v1.0.13)", isFirstParty: true },
        { key: "quran-com", label: "Quran.com (Android)" },
        { key: "tarteel", label: "Tarteel" },
        { key: "muslim-pro", label: "Muslim Pro" },
      ],
      rows: [
        {
          criterion: "Monetization / Ads",
          values: {
            quranplus: "Free open-source APK, zero ads",
            "quran-com": "Free GPL-3.0 open-source, zero ads",
            tarteel: "Freemium AI subscription",
            "muslim-pro": "Ad-supported free tier + Premium subscription",
          },
        },
        {
          criterion: "Offline Corpus Scope",
          values: {
            quranplus: "30 Juz (6,236 ayah), 77k+ word-by-word entries, Kemenag tajwid, 9-kitab Hadith",
            "quran-com": "Downloadable Madani mushaf images, multi-language tafsir, audio",
            tarteel: "Adaptive mushaf & memorization tracking",
            "muslim-pro": "Quran translations (40+ languages), prayer times, Qalbox streaming",
          },
        },
        {
          criterion: "AI Architecture",
          values: {
            quranplus: "On-device LiteRT-LM + ONNX + sqlite-vec local RAG citation",
            "quran-com": "No bundled LLM Q&A",
            tarteel: "AI voice search & live tashkeel/word memorization detection",
            "muslim-pro": "Standard search & content recommendation",
          },
        },
      ],
    },
    sections: [
      {
        id: "matching-study-goal",
        heading: "1. Picking the Right App by Study Workflow",
        paragraphs: [
          "Users comparing Android Quran apps often ask for different strengths: lightweight mushaf page reading without distractions, active memorization audio feedback, or broad prayer and streaming features.",
          "Quran for Android remains unmatched for community-backed multi-language tafsir downloads and GPL transparency. Tarteel targets hifz memorizers needing word-level mistake detection while reciting aloud. Muslim Pro wraps prayer alerts, media streaming, and global onboarding behind a mainstream consumer suite.",
        ],
      },
      {
        id: "local-rag-and-hadith",
        heading: "2. Offline Word-by-Word + 9-Kitab Hadith + Local RAG in QuranPlus",
        paragraphs: [
          "QuranPlus approaches the Android 12+ offline-first boundary differently: bundling Kemenag RI-aligned color Tajwid rendered natively with Jetpack Compose AnnotatedString, SQLite FTS5 indexing across Arabic and Indonesian translation text, plus on-device sqlite-vec embeddings for grounded reference lookup without external telemetry.",
        ],
      },
    ],
    faq: [
      {
        question: "Does QuranPlus replace Tarteel's live audio recitation checker?",
        answer:
          "No. QuranPlus prioritizes local text search, word-by-word Tajwid study, 9-kitab Hadith reference, and local RAG rather than live voice mistake detection during recitation.",
      },
      {
        question: "Does QuranPlus send questions to cloud LLMs by default?",
        answer:
          "No. QuranPlus is built around on-device LiteRT-LM and sqlite-vec vector lookup so text queries stay on the phone.",
      },
    ],
    relatedProjectSlugs: ["quran-plus", "adzan-plus", "chat-buddy"],
    relatedResourceSlugs: [
      "local-rag-on-device-android-architecture",
      "ppg-watch-stress-detection-android-architecture",
    ],
    competitorIds: ["quran-com-android", "muslim-pro", "tarteel"],
    sources: [
      "https://github.com/Adrian463588/QuranPlus",
      "https://github.com/quran/quran_android",
      "https://www.tarteel.ai",
      "https://www.muslimpro.com",
    ],
  },
  {
    slug: "ppg-watch-stress-detection-android-architecture",
    title: "Wear OS PPG Stress Detection Architecture on Android",
    seoTitle: "Wear OS PPG Stress Detection Android Architecture",
    metaDescription:
      "Technical architecture breakdown of single-channel Green/IR PPG inference on Galaxy Watch and Android versus ECG research validation, plus non-diagnostic AI guardrails.",
    kind: "guide",
    clusterId: "biosignal-mobile-ai",
    status: "published",
    indexable: true,
    reviewedAt: "2026-11-26T00:00:00Z",
    readingTimeMinutes: 7,
    directAnswer:
      "In the Android Stress Detection architecture, a Wear OS watch streams single-channel Green and IR PPG waveforms to an Android phone for local feature extraction and inference (run 20260916T132736Z), while ECG serves strictly as offline research ground-truth validation inside the training pipeline—never as an app runtime input.",
    limitations:
      "Outputs are explicitly non-diagnostic decision-support indicators for engineering evaluation only—not clinical diagnosis, medical advice, or lie detection.",
    sections: [
      {
        id: "sensor-separation",
        heading: "1. Separating Watch Acquisition, Phone Inference & ECG Ground Truth",
        paragraphs: [
          "Consumer smartwatches measure photoplethysmography (PPG) through optical LEDs rather than continuous clinical ECG leads. Confusing research-lab ECG features with watch deployment leads to unrunnable mobile models.",
          "Our paired repositories split responsibilities cleanly: the offline biosignal training pipeline aligns PPG channels against ECG reference labels during cross-validation, while the production Android and Wear OS apps evaluate Green and IR PPG channels separately (keeping Red strictly diagnostic).",
        ],
        bullets: [
          "Watch companion (Wear OS v0.1.1): interfaces with Samsung Health Sensor SDK locally without bundling proprietary AARs inside public Git history.",
          "Phone core (v0.1.5): runs signal quality checks, local model inference locked to run 20260916T132736Z, history storage, and offline Verbatim+ speech via Sherpa-ONNX v1.13.4.",
          "Automated DevSecOps gates (Gitleaks + checksum verification) enforce zero exposed participant metadata or unsigned binary misuse before publication.",
        ],
      },
      {
        id: "decision-support-contract",
        heading: "2. Why Non-Diagnostic Disclaimers Are Architectural Requirements",
        paragraphs: [
          "Optical wrist PPG degrades under motion artifacts, ambient light leaks, strap looseness, and skin perfusion shifts. Surfacing calibrated signal-quality warnings and explicit non-clinical copy protects end users from misinterpreting autonomic arousal heuristics as medical diagnoses.",
        ],
      },
    ],
    faq: [
      {
        question: "Does the Android phone app require live ECG chest straps?",
        answer:
          "No. ECG was used solely as validation reference during offline model training; phone inference operates on single-channel PPG streams from the watch.",
      },
      {
        question: "Why is Samsung Health Sensor SDK not committed directly to Git?",
        answer:
          "Distributor licensing prohibits redistributing vendor proprietary SDK AAR artifacts in public version control; Gradle resolves verified local/upstream checksums cleanly during build.",
      },
    ],
    relatedProjectSlugs: ["android-stress-detection", "biosignal-stress-pipeline", "heart-rate-monitor"],
    relatedResourceSlugs: ["quran-plus-vs-quran-com-muslim-pro-tarteel"],
    competitorIds: [],
    sources: [
      "https://github.com/Adrian463588/android-stress-detection",
      "https://github.com/Adrian463588/biosignal-stress-pipeline",
    ],
  },
  {
    slug: "local-rag-on-device-android-architecture",
    title: "Local RAG & On-Device AI Architecture for Android",
    seoTitle: "Local RAG & On-Device AI Architecture for Android",
    metaDescription:
      "Offline Android AI architecture using llama.cpp JNI, LiteRT-LM, sqlite-vec, and SQLCipher across ChatBuddy, QuranPlus, NotifPlus, and RemotePlus.",
    kind: "guide",
    clusterId: "offline-first-android",
    status: "published",
    indexable: true,
    publishedAt: "2026-12-07T00:00:00Z",
    reviewedAt: "2026-12-07T00:00:00Z",
    readingTimeMinutes: 7,
    directAnswer:
      "Running document retrieval and quantized models directly on Android pairs bounded streaming parsers with local vector search (sqlite-vec or Room exact-cosine fallback), fail-closed SHA-256 model checks, and strict manifest permission boundaries such as omitting INTERNET where zero network calls are expected.",
    disclosure:
      "Architectural summary derived directly from verified first-party Android repositories (ChatBuddy, QuranPlus, MedBot, EnglishPrepAI, NotifPlus, and RemotePlus).",
    sections: [
      {
        id: "runtime-stack-choices",
        heading: "1. Choosing Between llama.cpp JNI, LiteRT-LM, and ONNX Runtime",
        paragraphs: [
          "Mobile devices differ widely in available RAM, thermal headroom, and NPU acceleration. Rather than coupling every Android project to a single inference runtime, our active repositories assign each runtime to the workload where its binary footprint and memory control fit best.",
          "ChatBuddy runs Gemma 4 E2B IT through llama.cpp JNI for token-by-token chat streaming with mid-stream cancellation, paired with Silero VAD and Whisper speech pipelines. QuranPlus, MedBot, EnglishPrepAI, and RemotePlus use LiteRT-LM (with AUTO, GPU, or CPU delegation) or ONNX Runtime to answer domain queries without remote API dependencies.",
        ],
        bullets: [
          "ChatBuddy indexes PDF, DOCX, and TXT files up to 200 MB via bounded streaming using all-MiniLM-L6-v2 ONNX embeddings stored in sqlite-vec, falling back to exact-cosine lookup inside Room when native extensions are unavailable.",
          "MedBot keeps .litertlm model packs isolated inside user-selected Android Storage Access Framework (SAF) folders and validates exact byte length and SHA-256 digests before loading.",
          "RemotePlus executes fast deterministic commands on-device for Indonesian and English appliances before handing conversational follow-ups to optional local Gemma 4 E2B IT.",
        ],
      },
      {
        id: "storage-isolation-security",
        heading: "2. Manifest Boundaries, SQLCipher Encryption, and Grounded Citation",
        paragraphs: [
          "Zero-network guarantees only hold when enforced in AndroidManifest.xml and verified in CI. EnglishPrepAI and NotifPlus declare no INTERNET permission at all, making background exfiltration impossible at the OS layer.",
          "NotifPlus captures Android NotificationListenerService alerts as immutable snapshots encrypted at rest with SQLCipher AES-256. Similarly, QuranPlus retrieves passages from verified local 30 Juz and 9-kitab databases so model outputs stay tethered to visible text sources instead of synthetic citations.",
        ],
      },
    ],
    faq: [
      {
        question: "Why keep an exact-cosine fallback next to sqlite-vec?",
        answer:
          "Device ABIs and custom ROM environments occasionally fail native sqlite-vec loading; falling back to Room-backed cosine scoring preserves document search without crashing the app.",
      },
      {
        question: "How does RemotePlus split rule parsing from local LLM inference?",
        answer:
          "Simple bilingual appliance phrases resolve immediately in local deterministic parsers to avoid LLM startup latency, while open-ended conversation routes optionally to Gemma 4 E2B IT.",
      },
    ],
    relatedProjectSlugs: [
      "chat-buddy",
      "quran-plus",
      "notif-plus",
      "remote-plus",
      "med-bot",
      "english-prep-ai",
    ],
    relatedResourceSlugs: [
      "quran-plus-vs-quran-com-muslim-pro-tarteel",
      "rust-tauri-kmp-offline-workstation-architecture",
      "offline-first-engineering-glossary",
    ],
    competitorIds: [],
    sources: [
      "https://github.com/Adrian463588/ChatBuddy",
      "https://github.com/Adrian463588/QuranPlus",
      "https://github.com/Adrian463588/NotifPlus",
      "https://github.com/Adrian463588/RemotePlus",
      "https://github.com/Adrian463588/MedBot",
      "https://github.com/Adrian463588/EnglishPrepAI",
    ],
  },
  {
    slug: "rust-tauri-kmp-offline-workstation-architecture",
    title: "Shared Rust Cores for Tauri v2, Iced & Kotlin Multiplatform",
    seoTitle: "Shared Rust Cores for Tauri v2 & Kotlin Multiplatform",
    metaDescription:
      "How Market Plus, GenomePlus, FinancePlus Indonesia, ShieldPlus, and AutomatePlus share Rust cores across Tauri v2, UniFFI, Iced, and SQLite WAL.",
    kind: "guide",
    clusterId: "local-first-workstations",
    status: "published",
    indexable: true,
    publishedAt: "2026-12-07T00:00:00Z",
    reviewedAt: "2026-12-07T00:00:00Z",
    readingTimeMinutes: 7,
    directAnswer:
      "Placing domain calculations, SQLite WAL migrations, and security invariants in a single Rust core allows Windows desktop shells (Tauri v2 or Iced) and Android apps (Kotlin Multiplatform / Jetpack Compose via UniFFI) to execute identical logic offline without duplicating business rules.",
    disclosure:
      "Grounded strictly in first-party implementation details across Market Plus (v2.5.0), GenomePlus (v0.2.1), FinancePlus Indonesia (v0.3.0), ShieldPlus (v0.1.0-alpha.7), and AutomatePlus (v1.7.1).",
    sections: [
      {
        id: "shared-core-topology",
        heading: "1. Desktop + Mobile Topology: Tauri v2, Iced, and UniFFI",
        paragraphs: [
          "Rewriting numerical engines in both TypeScript and Kotlin introduces divergence between desktop and phone builds. Market Plus and FinancePlus Indonesia resolve that drift by compiling mathematical rules, database persistence, and validation guards inside shared Rust crates.",
          "On Windows, Market Plus and GenomePlus pair Rust with Tauri v2 and React 19 + TypeScript (and Iced on FinancePlus Indonesia's desktop target), while Android clients call the same Rust libraries over Mozilla UniFFI bindings directly from Kotlin and Jetpack Compose.",
        ],
        bullets: [
          "Market Plus enforces point-in-time SQL queries (available_ts <= decision_ts) and append-only recommendation_log tables in SQLite WAL, while rejecting any API key with trade or withdrawal scopes.",
          "GenomePlus combines Rust Edition 2024, Tauri v2, SeaORM, and SQLite WAL + FTS5 to store FASTQ QC, indexed variant tracks, and GRM/GBLUP calculations alongside optional local Ollama runtimes.",
          "FinancePlus Indonesia mirrors Windows desktop packages (.exe and portable .zip) and Android APKs in synchronized v0.3.0 releases with double-entry ledger invariants and local receipt OCR.",
        ],
      },
      {
        id: "workstation-preflight-boundaries",
        heading: "2. Guardrails, Process Lifecycle, and Honest Alpha Boundaries",
        paragraphs: [
          "Local desktop workstations often invoke external command-line binaries or inspect OS services. Both AutomatePlus and ShieldPlus isolate native execution in the Rust layer so the UI renders explicit preflight status instead of failing silently.",
          "ShieldPlus runs alongside Microsoft Defender and Windows Firewall as an experimental local companion in v0.1.0-alpha.7, whereas GenomePlus explicitly flags every genomic estimation view as research-only and never a clinical diagnostic tool.",
        ],
      },
    ],
    faq: [
      {
        question: "Why combine SQLite WAL with SeaORM or raw Rust migrations instead of client-only IndexedDB?",
        answer:
          "Desktop bioinformatics files, order-flow series, and double-entry accounting ledgers benefit from transactional ACID guarantees, deterministic file portability, and single-file checksum verification that WAL-mode SQLite provides cleanly.",
      },
      {
        question: "Does Market Plus execute live brokerage trades?",
        answer:
          "No. Market Plus explicitly forbids order routing or custody and rejects imported exchange or broker credentials containing trade, transfer, or withdrawal permissions.",
      },
    ],
    relatedProjectSlugs: [
      "market-plus",
      "genomeplus",
      "financeplus-indonesia",
      "shield-plus",
      "automate-plus",
    ],
    relatedResourceSlugs: [
      "automate-plus-vs-selenium-ide-katalon",
      "local-rag-on-device-android-architecture",
      "offline-first-engineering-glossary",
    ],
    competitorIds: [],
    sources: [
      "https://github.com/Adrian463588/market-plus",
      "https://github.com/Adrian463588/genomeplus",
      "https://github.com/Adrian463588/financeplus-indonesia",
      "https://github.com/Adrian463588/ShieldPlus",
      "https://github.com/Adrian463588/AutomatePlus",
    ],
  },
  {
    slug: "offline-first-engineering-glossary",
    title: "Offline-First Engineering Glossary: WAL, UniFFI, sqlite-vec & SessionIR",
    seoTitle: "Offline-First Engineering Glossary: WAL, UniFFI & RAG",
    metaDescription:
      "Technical definitions for SQLite WAL, sqlite-vec, UniFFI, LiteRT-LM, SessionIR, and GBLUP as used across Adrian Syah Abidin's open-source repositories.",
    kind: "guide",
    clusterId: "local-first-workstations",
    status: "published",
    indexable: true,
    publishedAt: "2026-12-07T00:00:00Z",
    reviewedAt: "2026-12-07T00:00:00Z",
    readingTimeMinutes: 5,
    directAnswer:
      "A concise technical glossary explaining the storage engines, cross-language FFI bridges, vector indexes, and verification schemas shared across this portfolio's Windows workstations and offline-first Android applications.",
    disclosure:
      "Every term below maps to concrete modules verified inside public repositories on GitHub under github.com/Adrian463588.",
    sections: [
      {
        id: "storage-and-ffi-terms",
        heading: "1. Local Persistence & Cross-Language Bindings",
        paragraphs: [
          "Across desktop and mobile tools, consistent storage modes and deterministic FFI bindings prevent UI layers from duplicating parsing or math logic.",
        ],
        bullets: [
          "SQLite WAL (Write-Ahead Logging): journal mode enabled in Market Plus and GenomePlus allowing concurrent local reads while appending verified market bars or indexed genomic tracks.",
          "SQLCipher AES-256: encrypted SQLite wrapper used in NotifPlus to keep locally captured notification snapshots encrypted at rest with zero network permissions.",
          "UniFFI: multi-language bindings generator from Rust crates into Kotlin/Android UIs, sharing identical double-entry accounting (FinancePlus Indonesia) and analytical engines (Market Plus).",
          "Point-in-Time Query Constraint (available_ts <= decision_ts): temporal guard enforced in Market Plus backtests so indicators never peek at future bar revisions or delayed releases.",
        ],
      },
      {
        id: "ai-and-automation-terms",
        heading: "2. On-Device AI, IR & Verification Primitives",
        paragraphs: [
          "Offline inference and automated test synthesis rely on compact runtime formats, bounded retrieval indexes, and explicit state contracts.",
        ],
        bullets: [
          "sqlite-vec: embedded vector search extension inside SQLite paired with all-MiniLM-L6-v2 embeddings in ChatBuddy and local text corpora in QuranPlus.",
          "LiteRT-LM & llama.cpp JNI: local inference runtimes routing quantized models across CPU/GPU on Android in MedBot, EnglishPrepAI, RemotePlus, and ChatBuddy.",
          "SessionIR: typed intermediate automation format inside AutomatePlus that compiles one recorded or authored workflow into Playwright, Selenium, Appium, or k6 scripts.",
          "GRM / GBLUP: Genomic Relationship Matrix and Best Linear Unbiased Prediction quantitative genetics estimators implemented inside GenomePlus strictly for offline research exploration.",
        ],
      },
    ],
    faq: [
      {
        question: "Why build a portfolio glossary tied to repository primitives?",
        answer:
          "Shared terms like WAL, UniFFI, sqlite-vec, and SessionIR appear across multiple independent apps; documenting their exact roles connects cross-domain case studies cleanly.",
      },
      {
        question: "Do any of these local primitives require paid cloud APIs to function?",
        answer:
          "No. SQLite WAL, SQLCipher, sqlite-vec, UniFFI, SessionIR, and on-device LiteRT-LM or llama.cpp run completely locally once installed.",
      },
    ],
    relatedProjectSlugs: [
      "market-plus",
      "genomeplus",
      "chat-buddy",
      "quran-plus",
      "notif-plus",
    ],
    relatedResourceSlugs: [
      "local-rag-on-device-android-architecture",
      "rust-tauri-kmp-offline-workstation-architecture",
      "coffee-brew-ratio-extraction-calculator",
    ],
    competitorIds: [],
    sources: [
      "https://github.com/Adrian463588/market-plus",
      "https://github.com/Adrian463588/genomeplus",
      "https://github.com/Adrian463588/ChatBuddy",
      "https://github.com/Adrian463588/NotifPlus",
      "https://github.com/Adrian463588/AutomatePlus",
    ],
  },
  {
    slug: "market-plus-offline-multi-asset-research-workstation",
    title: "Market Plus: Offline Multi-Asset Market Intelligence & Backtesting Workstation",
    seoTitle: "Market Plus: Offline Multi-Asset Research & Backtesting",
    metaDescription:
      "Market Plus v2.5.0 combines a shared Rust engine, SQLite WAL storage, Tauri v2 charts, and Android KMP UI for local-first IDX & crypto analysis.",
    kind: "guide",
    clusterId: "local-first-workstations",
    status: "published",
    indexable: true,
    publishedAt: "2026-12-07T00:00:00Z",
    reviewedAt: "2026-12-07T00:00:00Z",
    readingTimeMinutes: 6,
    directAnswer:
      "Market Plus (v2.5.0) unifies multi-asset charting, order-flow inspection, walk-forward backtesting, and an append-only recommendation ledger across Windows (Tauri 2 + React + TradingView Lightweight Charts) and Android (Kotlin Multiplatform + Jetpack Compose) atop a shared Rust core and SQLite WAL database without brokerage custody or order execution.",
    disclosure:
      "First-party product and architecture overview derived directly from the verified Market Plus repository (v2.5.0) on GitHub.",
    sections: [
      {
        id: "market-plus-workstation-overview",
        heading: "1. Unified Charting, Walk-Forward Testing & Immutable Track Record",
        paragraphs: [
          "Retail equity and crypto researchers frequently scatter watchlists, indicator scripts, delayed price feeds, and setup logs across separate tools where lookahead leakage or post-hoc screenshot edits distort strategy evaluation. Market Plus consolidates charting, fundamental multiples, broker concentration reads, and logged setups inside a single offline-capable local SQLite WAL workspace.",
          "One shared Rust analytical crate drives both the Windows desktop application and the Android KMP client through UniFFI bindings so technical indicators, risk calculations, and temporal backtest guards behave identically across desktop and phone.",
        ],
        bullets: [
          "Causal evaluation discipline: point-in-time SQL queries (available_ts <= decision_ts) prevent future bar revisions from leaking into historical signals.",
          "Honest data states: unavailable metrics display explicit N/A labels (for example, Spread N/A on public M5 bars) with feed freshness timestamps, and optional AI summaries abstain when supporting evidence is missing.",
          "Append-only recommendation_log table tracks logged setups against subsequent bars rather than editable screenshots.",
        ],
      },
      {
        id: "market-plus-execution-guardrail",
        heading: "2. Strict Read-Only Security & API Permission Boundaries",
        paragraphs: [
          "Market Plus never executes orders, connects to funded execution accounts, or holds custody of assets. Its credential validator programmatically rejects API keys that carry trade, withdrawal, or transfer permissions so market research stays cleanly isolated from exchange execution keys.",
        ],
      },
    ],
    faq: [
      {
        question: "Which platforms does Market Plus v2.5.0 support?",
        answer:
          "Windows desktop builds run on Tauri 2 + React with TradingView Lightweight Charts, while Android builds (versionCode 250 in v2.5.0) pair Kotlin Multiplatform and Jetpack Compose over UniFFI bindings to the shared Rust engine.",
      },
      {
        question: "Can Market Plus place live trades or transfer funds?",
        answer:
          "No. Market Plus is strictly a local-first research and journaling workstation and automatically rejects API credentials with trade, withdrawal, or transfer scopes.",
      },
    ],
    relatedProjectSlugs: ["market-plus", "ledger-scope", "financeplus-indonesia"],
    relatedResourceSlugs: [
      "rust-tauri-kmp-offline-workstation-architecture",
      "financeplus-indonesia-offline-double-entry-accounting",
      "offline-first-engineering-glossary",
    ],
    competitorIds: [],
    sources: [
      "https://github.com/Adrian463588/market-plus",
      "https://github.com/Adrian463588/market-plus/releases/tag/v2.5.0",
    ],
  },
  {
    slug: "genomeplus-offline-windows-bioinformatics-workbench",
    title: "GenomePlus: Offline Windows Bioinformatics & Quantitative Breeding Workbench",
    seoTitle: "GenomePlus: Offline Windows Bioinformatics & Breeding",
    metaDescription:
      "GenomePlus v0.2.1 runs sequencing QC, variant inspection, sparse single-cell exploration, and GRM/GBLUP math offline on Windows via Rust and Tauri v2.",
    kind: "guide",
    clusterId: "local-first-workstations",
    status: "published",
    indexable: true,
    publishedAt: "2026-12-07T00:00:00Z",
    reviewedAt: "2026-12-07T00:00:00Z",
    readingTimeMinutes: 6,
    directAnswer:
      "GenomePlus (v0.2.1) keeps sequencing quality control, chromosome/variant browsing, sparse single-cell count exploration, and Genomic Relationship Matrix (GRM / GBLUP) quantitative breeding computations on a single Windows x64 workstation powered by Rust Edition 2024, Tauri v2, SeaORM, SQLite WAL + FTS5, and React 19.",
    disclosure:
      "Research software summary verified directly from the GenomePlus repository and v0.2.1 release artifacts on GitHub. Research use only — not a medical device.",
    sections: [
      {
        id: "genomeplus-local-compute",
        heading: "1. Local-First Sequencing QC & Quantitative Genetics Without Cloud Uploads",
        paragraphs: [
          "Working with raw FASTQ sequence files, pedigree tables, and variant catalogs often pushes research groups either toward uploading sensitive datasets to remote portals or juggling brittle shell scripts across mismatched toolchains. GenomePlus keeps both checksummed inputs and downstream analyses inside one local SQLite WAL and FTS5 workspace.",
          "Students learning genomics and breeding researchers can inspect offline demo workspaces, examine indexed tracks in the Genome Browser, verify taxonomic and ploidy checks in Precision Breeding, and review side-by-side bilingual (English and Indonesian) methodology notes.",
        ],
        bullets: [
          "Core stack: Rust (Edition 2024), Tauri v2 desktop runtime, SeaORM over SQLite WAL + FTS5, and React 19 + TypeScript UI.",
          "Isolated local integrations: optional Ollama, PyDESeq2, anndata/h5py, and WSL2 alignment or calling tools remain isolated on the same workstation.",
          "Release verification: binary installers ship with SHA256SUMS.txt checksums for independent verification.",
        ],
      },
      {
        id: "genomeplus-research-boundary",
        heading: "2. Research-Only Boundaries & Non-Clinical Positioning",
        paragraphs: [
          "GenomePlus explicitly restricts all genomic breeding value outputs and variant views to educational and quantitative research exploration. The interface never performs clinical diagnosis, medical treatment guidance, or automated mate prescription.",
        ],
      },
    ],
    faq: [
      {
        question: "Does GenomePlus send sequencing files or pedigree records to external servers?",
        answer:
          "No. All core QC, Genome Browser indexing, single-cell exploration, and GRM/GBLUP calculations run locally inside the Windows workstation SQLite database; optional external runtimes like Ollama or WSL2 tools also execute locally.",
      },
      {
        question: "Is GenomePlus intended for clinical or medical diagnosis?",
        answer:
          "No. GenomePlus is strictly a research and educational workbench and is explicitly documented as not a medical device.",
      },
    ],
    relatedProjectSlugs: ["genomeplus", "biosignal-stress-pipeline", "market-plus"],
    relatedResourceSlugs: [
      "rust-tauri-kmp-offline-workstation-architecture",
      "offline-first-engineering-glossary",
      "ppg-watch-stress-detection-android-architecture",
    ],
    competitorIds: [],
    sources: [
      "https://github.com/Adrian463588/genomeplus",
      "https://github.com/Adrian463588/genomeplus/releases/tag/v0.2.1",
    ],
  },
  {
    slug: "shield-plus-local-first-windows-security-companion",
    title: "ShieldPlus: Open-Source Local-First Windows Endpoint Security Companion",
    seoTitle: "ShieldPlus: Local-First Windows 10/11 Security Companion",
    metaDescription:
      "ShieldPlus is an open-source GPL-3.0 Windows 10/11 security companion built with Rust, Tauri v2, and React to work alongside Microsoft Defender.",
    kind: "guide",
    clusterId: "local-first-workstations",
    status: "published",
    indexable: true,
    publishedAt: "2026-12-07T00:00:00Z",
    reviewedAt: "2026-12-07T00:00:00Z",
    readingTimeMinutes: 5,
    directAnswer:
      "ShieldPlus (GPL-3.0-or-later) is an open-source Windows 10/11 x64 security suite built with Rust, Tauri v2, and React that runs alongside Microsoft Defender and Windows Firewall for local file inspection, canary alerts, feed freshness checks, and background service controls without accounts, VPN bundles, or mandatory cloud uploads.",
    disclosure:
      "Technical overview verified from the public ShieldPlus GitHub repository and Revision 21 acceptance notes. Experimental alpha release.",
    sections: [
      {
        id: "shieldplus-architecture",
        heading: "1. Running Alongside Microsoft Defender Without Telemetry or Cloud Lock-In",
        paragraphs: [
          "Consumer antivirus suites commonly inject subscription upsells, telemetry collectors, and kernel conflicts that disable built-in operating system protections. ShieldPlus takes a companion architecture instead: Rust handles local scan engines, canary alerts, feed expiration validation, and Windows service lifecycle checks while Microsoft Defender and Windows Firewall stay active.",
          "Prebuilt Windows 10/11 x64 packages are distributed both as an NSIS installer (.exe) and a no-install portable archive (.zip) backed by GitHub Actions Foundation CI.",
        ],
        bullets: [
          "Zero account login, zero bundled VPN promotions, and zero mandatory cloud file submission.",
          "Active v0.1.0-alpha.8 candidate work focuses on scan engine inspection, safer canary alerts, feed expiration validation, and upgrade safety checks while background services run.",
          "Transparent source licensing under GPL-3.0-or-later lets engineers inspect every native Windows inspection routine.",
        ],
      },
      {
        id: "shieldplus-alpha-scope",
        heading: "2. Experimental Alpha Expectations & Responsible Positioning",
        paragraphs: [
          "ShieldPlus is openly labeled an alpha security companion (`v0.1.0-alpha.7` public binary, `0.1.0-alpha.8` candidate in progress) meant to audit endpoint state and local artifacts alongside Windows native defenses rather than replace enterprise EDR agents.",
        ],
      },
    ],
    faq: [
      {
        question: "Does ShieldPlus disable Microsoft Defender?",
        answer:
          "No. ShieldPlus is designed specifically to run alongside Microsoft Defender and Windows Firewall rather than overriding native Windows security controls.",
      },
      {
        question: "Is ShieldPlus open-source and free of user accounts?",
        answer:
          "Yes. It is licensed under GPL-3.0-or-later and runs locally on Windows 10/11 x64 with no mandatory cloud uploads or user registration.",
      },
    ],
    relatedProjectSlugs: ["shield-plus", "automate-plus", "signal-booster"],
    relatedResourceSlugs: [
      "rust-tauri-kmp-offline-workstation-architecture",
      "automate-plus-vs-selenium-ide-katalon",
      "offline-first-engineering-glossary",
    ],
    competitorIds: [],
    sources: [
      "https://github.com/Adrian463588/ShieldPlus",
      "https://github.com/Adrian463588/ShieldPlus/releases/tag/v0.1.0-alpha.7",
    ],
  },
  {
    slug: "financeplus-indonesia-offline-double-entry-accounting",
    title: "FinancePlus Indonesia: Offline Double-Entry Accounting for Windows & Android",
    seoTitle: "FinancePlus Indonesia: Offline Double-Entry Accounting",
    metaDescription:
      "FinancePlus Indonesia v0.3.0 provides offline double-entry bookkeeping, budgets, and local OCR for Windows and Android using Rust, UniFFI, and SQLite.",
    kind: "guide",
    clusterId: "local-first-workstations",
    status: "published",
    indexable: true,
    publishedAt: "2026-12-07T00:00:00Z",
    reviewedAt: "2026-12-07T00:00:00Z",
    readingTimeMinutes: 5,
    directAnswer:
      "FinancePlus Indonesia (v0.3.0) delivers offline double-entry bookkeeping—tracking income, expenses, budgets, receivables/payables, local receipt OCR, and financial statements—using a shared Rust accounting engine compiled for Windows desktop and Android via UniFFI and SQLite with zero cloud accounts or subscriptions.",
    disclosure:
      "First-party product guide verified against the public FinancePlus Indonesia repository and v0.3.0 releases (.exe, portable .zip, and Android .apk).",
    sections: [
      {
        id: "financeplus-accounting-core",
        heading: "1. Shared Double-Entry Ledger Across Windows Desktop and Android",
        paragraphs: [
          "Small businesses and households tracking cash flow in Indonesian Rupiah frequently switch between mobile entry on the go and larger spreadsheet reviews on desktop, often forced onto SaaS accounting subscriptions that lock financial history behind cloud logins.",
          "FinancePlus Indonesia implements strict double-entry journal invariants inside a shared Rust crate so balanced debits, credits, budgets, and payables/receivables follow identical rules in both Windows desktop and Android Material 3 builds.",
        ],
        bullets: [
          "Aligned v0.3.0 release deliverables: Windows 10/11 64-bit setup installer (.exe, includes Mode Contoh sample workspace), portable Windows ZIP, and Android 8.0+ APK (arm64-v8a / x86_64).",
          "Local storage privacy: accounting journals and on-device receipt OCR records remain inside SQLite on user devices with zero mandatory network sync.",
          "Shared Rust-to-Kotlin UniFFI bridge keeps financial statement computation deterministic between platforms.",
        ],
      },
      {
        id: "financeplus-example-mode",
        heading: "2. Built-In Sample Workspace (Mode Contoh) for Safe Evaluation",
        paragraphs: [
          "Users evaluating double-entry bookkeeping workflows can launch the dedicated Mode Contoh shortcut included in the Windows installer to explore ledgers, budget thresholds, and report views on sample data before entering real business transactions.",
        ],
      },
    ],
    faq: [
      {
        question: "Does FinancePlus Indonesia require an account or monthly subscription?",
        answer:
          "No. FinancePlus Indonesia runs offline on Windows and Android with local SQLite storage and no cloud accounts or recurring subscription tiers.",
      },
      {
        question: "How does Android share logic with the Windows desktop build?",
        answer:
          "The double-entry accounting logic lives in a shared Rust core exposed to Android Jetpack Compose through UniFFI bindings, ensuring matching ledger behavior on both platforms.",
      },
    ],
    relatedProjectSlugs: ["financeplus-indonesia", "market-plus", "ledger-scope"],
    relatedResourceSlugs: [
      "rust-tauri-kmp-offline-workstation-architecture",
      "market-plus-offline-multi-asset-research-workstation",
      "offline-first-engineering-glossary",
    ],
    competitorIds: [],
    sources: [
      "https://github.com/Adrian463588/financeplus-indonesia",
      "https://github.com/Adrian463588/financeplus-indonesia/releases/tag/v0.3.0",
    ],
  },
  {
    slug: "remote-plus-offline-android-ir-remote-tuya-lan-hub",
    title: "RemotePlus: Offline Android Universal IR Remote, Tuya LAN Hub & Local AI",
    seoTitle: "RemotePlus: Offline Android IR Remote & Tuya LAN Hub",
    metaDescription:
      "RemotePlus pairs 12,124 offline infrared profiles, 20 stateful AC engines, 9,097 local Tuya LAN schemas, and bilingual EN/ID parsing on Android.",
    kind: "guide",
    clusterId: "offline-first-android",
    status: "published",
    indexable: true,
    publishedAt: "2026-12-07T00:00:00Z",
    reviewedAt: "2026-12-07T00:00:00Z",
    readingTimeMinutes: 6,
    directAnswer:
      "RemotePlus combines a native Rust signal engine and Jetpack Compose Material UI on Android 8.0+ (16 KB page-size ready) to control TVs via 12,124 offline infrared profiles, air conditioners via 20 stateful AC engines, and 9,097 Wi-Fi LAN smart-home device schemas with bilingual Indonesian/English command parsing and optional on-device Gemma 4 E2B IT.",
    disclosure:
      "First-party engineering breakdown verified against the public RemotePlus GitHub repository (GPL-3.0).",
    sections: [
      {
        id: "remote-plus-ir-and-lan",
        heading: "1. Offline Infrared Transmission, Stateful AC Engines & Local Tuya LAN",
        paragraphs: [
          "Most smart remote and home-automation apps either fill screens with ads or stop working whenever cloud relays drop. RemotePlus embeds 12,124 infrared device profiles alongside 20 stateful AC protocol engines—including LG Energy Control modes (`80%`, `60%`, `40%`, `OFF`), Quiet, and legacy `e-Saver`—directly in local app storage.",
          "For Wi-Fi smart plugs, color bulbs, curtains, switches, and power meters, RemotePlus communicates directly across local LAN subnets using 9,097 community device schemas with live Watt and kWh monitoring and zero external cloud accounts.",
        ],
        bullets: [
          "Native Rust core + Jetpack Compose Clean Crayon interface tested for Android 8.0+ (API 26–36) including 16 KB ELF alignment.",
          "Bilingual Indonesian and English deterministic command parser handles high-frequency actions (such as 'nyalakan ac lg' or 'turunkan suhu ac') with zero LLM warm-up delay.",
          "Optional local Gemma 4 E2B IT runtime via LiteRT-LM or localhost endpoint supports open-ended natural control phrases.",
        ],
      },
      {
        id: "remote-plus-reliability",
        heading: "2. Separating Deterministic Commands from Optional On-Device LLM Routing",
        paragraphs: [
          "Routing routine appliance toggles through fast rule-based parsing avoids waking an on-device language model for everyday button equivalents, reserving optional Gemma 4 inference strictly for conversational or scheduled requests.",
        ],
      },
    ],
    faq: [
      {
        question: "Does RemotePlus require cloud smart-home servers or user logins?",
        answer:
          "No. Infrared blasting works completely offline from local device profiles, and Wi-Fi smart-home control runs over local LAN sockets without cloud accounts.",
      },
      {
        question: "Is local LLM setup mandatory before controlling TVs or AC units?",
        answer:
          "No. All IR profiles, stateful AC controls, Tuya LAN device panels, and fast deterministic ID/EN voice-text commands operate without downloading Gemma 4.",
      },
    ],
    relatedProjectSlugs: ["remote-plus", "chat-buddy", "notif-plus"],
    relatedResourceSlugs: [
      "local-rag-on-device-android-architecture",
      "rust-tauri-kmp-offline-workstation-architecture",
      "offline-first-engineering-glossary",
    ],
    competitorIds: [],
    sources: [
      "https://github.com/Adrian463588/RemotePlus",
      "https://github.com/Adrian463588/RemotePlus/releases/tag/v0.7.0",
    ],
  },
  // Intentionally gated review/draft records proving exclusion from sitemap & static HTML output
  {
    slug: "adzan-plus-vs-al-azan-offline-prayer",
    title: "AdzanPlus vs Al-Azan Offline Prayer Timing Architecture",
    seoTitle: "AdzanPlus vs Al-Azan Prayer App Comparison",
    metaDescription:
      "Pending comparative audit of AdzanPlus Kotlin Multiplatform astronomy engine versus Al-Azan no-internet-permission architecture.",
    kind: "alternative",
    clusterId: "offline-first-android",
    status: "review",
    indexable: false,
    reviewedAt: "2026-11-26T00:00:00Z",
    readingTimeMinutes: 4,
    directAnswer: "Pending full feature parity verification across notification scheduling and calculation methods.",
    disclosure: "Draft comparison pending complete verification; excluded from production indexing.",
    sections: [
      {
        id: "draft-pending",
        heading: "Pending Editorial Verification",
        paragraphs: ["This entry remains gated in review status until direct benchmark and code checks conclude."],
      },
    ],
    faq: [],
    relatedProjectSlugs: ["adzan-plus"],
    relatedResourceSlugs: [],
    competitorIds: ["al-azan-compose"],
    sources: ["https://github.com/meypod/al-azan-compose", "https://github.com/Adrian463588/AdzanPlus"],
  },
  {
    slug: "parfum-creator-vs-perfumers-world-comparison",
    title: "ParfumCreator vs PerfumersWorld Software Workflow",
    seoTitle: "ParfumCreator vs PerfumersWorld Comparison",
    metaDescription:
      "Pending comparison of ParfumCreator offline Android C++ formulation engine against PerfumersWorld commercial workbook suites.",
    kind: "comparison",
    clusterId: "perfumery-formulation",
    status: "draft",
    indexable: false,
    reviewedAt: "2026-11-26T00:00:00Z",
    readingTimeMinutes: 4,
    directAnswer: "Pending independent verification of commercial PerfumersWorld licensing tiers and desktop exports.",
    disclosure: "Draft comparison blocked from publication until commercial specs are verified.",
    sections: [
      {
        id: "draft-pending",
        heading: "Draft Status Notice",
        paragraphs: ["Unverified commercial tiers are never published without primary source confirmation."],
      },
    ],
    faq: [],
    relatedProjectSlugs: ["parfum-creator"],
    relatedResourceSlugs: [],
    competitorIds: ["perfumersworld"],
    sources: ["https://www.perfumersworld.com", "https://github.com/Adrian463588/ParfumCreator"],
  },
];
