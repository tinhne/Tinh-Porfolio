/**
 * Single source of truth for portfolio content.
 *
 * Everything here is backed by the CV in /public, the public GitHub repos
 * under github.com/tinhne, or details Tinh supplied directly. Items marked
 * `CONFIRM:` still need a final check from Tinh before they are treated as fact.
 */

export const site = {
  name: "Le Van Trung Tinh",
  shortName: "Trung Tinh",
  role: "Software Engineer",
  title: "Software Engineer · AI Product Builder",
  statement:
    "Building full-stack applications, AI-powered products, and practical software solutions.",
  url: "https://trungtinh.site",
  city: "Hanoi",
  location: "Hanoi, Vietnam",
  coords: "21.03°N 105.85°E",
  timezone: "Asia/Ho_Chi_Minh",
  // CONFIRM: the latest CV prints levantrungtinh@gmail.com, but the site, the
  // older CV's mailto link and the git author all use this address.
  email: "levantrungtinh13@gmail.com",
  github: "https://github.com/tinhne",
  linkedin:
    "https://www.linkedin.com/in/trung-t%C3%ADnh-l%C3%AA-v%C4%83n-b72669297/",
  resume: "/LeVanTrungTinh_CV.pdf",
  resumeFileName: "LeVanTrungTinh_CV.pdf",
  // Shown in the hero only when set. Set to null once no longer looking.
  availability: "Open to roles · Hanoi or remote" as string | null,
} as const;

/**
 * Numbered page sections, in page order. Section headers, the nav, the
 * mobile menu and the side rail all read from here so numbers never drift.
 */
export const sections = [
  { id: "about", label: "About", index: "01" },
  { id: "experience", label: "Experience", index: "02" },
  { id: "projects", label: "Projects", index: "03" },
  { id: "ai", label: "AI & Product", index: "04" },
  { id: "skills", label: "Skills", index: "05" },
  { id: "recognition", label: "Achievements", index: "06" },
  { id: "contact", label: "Contact", index: "07" },
] as const;

/** Every observable region of the home page, hero first. */
export const pageSectionIds = ["home", ...sections.map((s) => s.id)] as const;

/* ------------------------------------------------------------------ */
/* Evidence references — where a skill or capability was actually used */
/* ------------------------------------------------------------------ */

export type RefId =
  | "retailops"
  | "meet-ai"
  | "book-review"
  | "vehicle-telemetry"
  | "margick"
  | "tomosia"
  | "devhelp"
  | "clinic"
  | "blog-api"
  | "mazabank"
  | "medical-chatbot";

export const refs: Record<RefId, { label: string; href: string }> = {
  retailops: { label: "RetailOps Intelligence", href: "/work/retailops-intelligence" },
  "meet-ai": { label: "Meet.AI", href: "/work/meet-ai" },
  "book-review": { label: "Book Review", href: "/work/book-review" },
  "vehicle-telemetry": {
    label: "Vehicle Telemetry",
    href: "/work/vehicle-telemetry",
  },
  margick: { label: "Margick", href: "/#experience" },
  tomosia: { label: "Tomosia", href: "/#experience" },
  devhelp: { label: "Devhelp Bot", href: "https://github.com/tinhne/Devhelp-mezon" },
  clinic: { label: "Clinic Booking", href: "https://github.com/tinhne/Clinic-Management" },
  "blog-api": { label: "Blog API", href: "https://github.com/tinhne/blogFinalProject" },
  mazabank: { label: "MazaBank", href: "https://github.com/tinhne/MazaBank" },
  "medical-chatbot": {
    label: "Medical Chatbot",
    href: "https://github.com/tinhne/capstons2",
  },
};

/* ------------------------------------------------------------------ */
/* About                                                               */
/* ------------------------------------------------------------------ */

export const about = {
  heading: "Engineering ideas into real products.",
  paragraphs: [
    "I'm Tinh, a software engineer based in Hanoi. I studied Information Technology at Duy Tan University in Da Nang, interned on production backend services at Tomosia, and now work on product engineering at Margick, a startup building a SaaS website builder.",
    "Most of my work sits where backend systems meet the product: APIs, data models, background jobs, and the interface that makes them useful. Lately that includes AI — putting models like Gemini and OpenAI behind real features, and using coding agents to move faster without lowering the bar on review and testing.",
  ],
  facts: [
    { label: "Based in", value: "Hanoi, Vietnam · GMT+7" },
    { label: "Education", value: "B.IT, Duy Tan University, 2025" },
    { label: "Builds with", value: "TypeScript, Java, PostgreSQL" },
    { label: "AI in use", value: "Gemini, OpenAI, Claude Code" },
    { label: "Code", value: "github.com/tinhne" },
  ],
};

export const approach = [
  {
    title: "Understand",
    body: "Start from the user and the constraint, not the stack. Agree on what “done” means before writing code.",
  },
  {
    title: "Design",
    body: "Sketch the data model and the boundaries first — what must be consistent, what can run in the background.",
  },
  {
    title: "Build",
    body: "Small, typed, reviewable increments. AI agents speed up the typing; the decisions stay mine.",
  },
  {
    title: "Verify",
    body: "Reproduce a bug before fixing it. Test the paths that can lose data, money or trust.",
  },
  {
    title: "Improve",
    body: "Ship, watch how it's actually used, then fix what hurts most — not what's most fun.",
  },
];

export const exploring = [
  {
    topic: "AI application engineering",
    detail: "Agent workflows, tool calling, evaluating output quality",
  },
  {
    topic: "LLM-powered products",
    detail: "Retrieval, structured output, cost and latency trade-offs",
  },
  {
    topic: "Backend architecture",
    detail: "Event-driven design, queues, idempotent jobs",
  },
  {
    topic: "Software quality",
    detail: "Testing strategy, observability, readable code at scale",
  },
  {
    topic: "Automation",
    detail: "Connecting APIs into workflows that remove manual steps",
  },
];

/* ------------------------------------------------------------------ */
/* Experience                                                          */
/* ------------------------------------------------------------------ */

export type Experience = {
  company: string;
  url?: string;
  role: string;
  period: string;
  current?: boolean;
  location: string;
  kind: string;
  context: string;
  contributions: string[];
  tech: string[];
};

export const experience: Experience[] = [
  {
    company: "Margick",
    url: "https://margick.com",
    // CONFIRM: exact title and start date.
    role: "Software Engineer · Product Engineering",
    period: "Present",
    current: true,
    location: "Vietnam",
    kind: "Startup",
    context:
      "Margick builds a multi-tenant SaaS website builder with AI-assisted site creation, on top of the WordPress / WooCommerce ecosystem.",
    // CONFIRM: these describe Tinh's own contributions, not the whole product.
    contributions: [
      "Build and maintain website features and templates inside the multi-tenant website builder.",
      "Turn Figma designs into responsive, production-ready pages across desktop, tablet and mobile.",
      "Use AI coding agents (Claude Code) daily for implementation, refactoring, debugging and documentation — every change still goes through my own review.",
      "Debug site functionality and fix layout, performance and quality issues before release.",
    ],
    tech: ["WordPress", "WooCommerce", "Elementor", "PHP", "JavaScript", "Claude Code"],
  },
  {
    company: "Tomosia Vietnam",
    url: "https://tomosia.com",
    role: "Backend Developer Intern",
    period: "Mar 2025 — Oct 2025",
    location: "Da Nang",
    kind: "Internship",
    context:
      "Six months on a product team building backend services that ran in production.",
    contributions: [
      "Built and maintained backend services with Node.js (Fastify) and TypeScript, structured with Clean Architecture.",
      "Designed REST and tRPC APIs, paying attention to query efficiency and consistent error handling.",
      "Containerized services with Docker and wrote Bash scripts to automate deployment steps.",
      "Contributed Next.js and shadcn/ui components to internal tools.",
    ],
    tech: ["TypeScript", "Node.js", "Fastify", "tRPC", "Docker", "Bash", "Next.js"],
  },
  {
    company: "Hoc Cung Chuyen Gia",
    url: "https://hoccungchuyengia.com",
    role: "Power BI Tutor · Part-time",
    period: "Jan 2025 — May 2025",
    location: "Da Nang",
    kind: "Part-time",
    context: "One-to-one tutoring in data visualization and reporting.",
    contributions: [
      "Taught data modeling, DAX and dashboard design to individual learners.",
      "Learned to explain technical decisions clearly to people without an engineering background.",
    ],
    tech: ["Power BI", "DAX", "Data modeling"],
  },
];

/* ------------------------------------------------------------------ */
/* Projects                                                            */
/* ------------------------------------------------------------------ */

export type Shot = {
  src: string;
  alt: string;
  width: number;
  height: number;
  caption?: string;
};

export type Project = {
  slug: string;
  index: string;
  title: string;
  tagline: string;
  summary: string;
  year: string;
  status: "Live demo" | "Source available" | "Private beta";
  kind: string;
  role: string;
  focus: string;
  tags: string[];
  image: Shot;
  gallery: Shot[];
  links: { label: string; href: string; kind: "github" | "live" | "demo" }[];
  linksNote?: string;
  overview: string[];
  problem: string;
  solution: string;
  contributions: string[];
  architecture: {
    layers: { name: string; nodes: string[] }[];
    flows: string[];
    notes: string[];
  };
  stack: { group: string; items: string[] }[];
  features: { title: string; body: string }[];
  challenges: { title: string; problem: string; approach: string }[];
};

export const projects: Project[] = [
  {
    slug: "retailops-intelligence",
    index: "01",
    title: "RetailOps Intelligence",
    tagline: "An operations inbox for online stores: tested rules find the problems, an AI copilot explains them.",
    summary:
      "A B2B SaaS that imports a store's products, orders and stock from CSV, detects oversold SKUs, late shipments, refunds owed and inconsistent data with nine deterministic rules, and gives the team a prioritised inbox where every fix is verified by the next data import.",
    year: "2026",
    status: "Source available",
    kind: "Full-stack B2B SaaS · Personal project",
    role: "Solo developer — product discovery, domain design, full stack, AI, testing, Docker and CI",
    focus: "Domain modelling and grounded AI",
    tags: ["FastAPI", "PostgreSQL", "Next.js", "TypeScript", "Playwright", "Docker", "Gemini"],
    image: {
      src: "/projects/retailops-overview.webp",
      alt: "RetailOps Intelligence overview: KPI tiles, a priority-ranked attention list and value at risk per category",
      width: 1440,
      height: 900,
    },
    gallery: [
      {
        src: "/projects/retailops-overview.webp",
        alt: "Operations overview with KPIs and the attention list",
        width: 1440,
        height: 900,
        caption: "Overview of the fictional demo store, signed in as the read-only demo viewer",
      },
      {
        src: "/projects/retailops-exception-detail.webp",
        alt: "Exception page with the priority breakdown and the recommended action",
        width: 1440,
        height: 900,
        caption: "One exception: why it ranks P1 (score breakdown), the rule's recommended action and the lifecycle actions",
      },
      {
        src: "/projects/retailops-copilot.webp",
        alt: "Copilot answer split into facts and metrics, each with a record reference",
        width: 1440,
        height: 900,
        caption: "Copilot answer: labelled facts and metrics, each linked to the record it rests on",
      },
      {
        src: "/projects/retailops-exceptions-inbox.webp",
        alt: "Exceptions inbox with triage views, filters and search",
        width: 1440,
        height: 900,
        caption: "The exceptions inbox with triage views and filters",
      },
    ],
    links: [{ label: "GitHub", href: "https://github.com/tinhne/retailops-intelligence", kind: "github" }],
    linksNote:
      "No hosted demo yet. One docker compose command runs the whole stack with a fictional demo store; the repository also ships ten fictional Vietnamese sample shops.",
    overview: [
      "Small online shops run on exports and spreadsheets, so problems surface late: a SKU sold more times than it exists, a paid order past its handling deadline, a cancelled order that was never refunded.",
      "RetailOps Intelligence imports the store's data, runs nine rules that each produce structured evidence, and turns every finding into one exception with a transparent 0–100 priority, an owner, a due date and a lifecycle. When someone marks it resolved, the next evaluation checks the data again and reopens it if the problem is still there.",
    ],
    problem:
      "An operations tool is only useful if its numbers can be trusted: stock must not be double-counted when imports arrive late, an order's payment and fulfillment must not be collapsed into one status, and an AI assistant must never invent a fact or change data.",
    solution:
      "Keep every business calculation deterministic and tested, and let AI explain on top of it. A modular FastAPI monolith owns the domain rules, an append-only inventory ledger and the exception engine; the copilot only reads through allowlisted, permission-checked tools, and its answers carry references to the records they use.",
    contributions: [
      "Wrote the product discovery, business workflows, domain contracts (state machines, business rules, exception catalog, priority model) and 13 architecture decision records before building.",
      "Modelled orders with three independent status axes (lifecycle, payment, fulfillment) and an import sync that only moves an order to a reachable state.",
      "Built an append-only inventory ledger with reservations, available = on hand − reserved, and stock counts applied as of the time they were taken so a late import cannot double-count shipments.",
      "Implemented the exception engine: nine pure rules, deduplication, auto-resolve, supersede, verification of manual fixes and a per-store lock for scheduled, manual and import-triggered evaluations.",
      "Built the CSV import pipeline: validation with issue codes, a preview of expected changes, strict or valid-rows-only apply in one transaction, idempotency and a formula-safe issues export.",
      "Built the Next.js app (overview, exception inbox and investigation, orders, inventory, imports, copilot, admin) and an AI copilot with a deterministic fallback, so it works without an LLM key; free-tier Gemini or any OpenAI-compatible model can be plugged in.",
      "Covered it with 887 backend tests against real PostgreSQL, 268 component tests, and a Playwright suite (the 12-step operations journey, a 375 px pass and axe WCAG 2.1 AA scans) that runs in GitHub Actions against the Docker Compose stack.",
    ],
    architecture: {
      layers: [
        { name: "Client", nodes: ["Next.js App Router", "TanStack Query", "Generated API types (OpenAPI)"] },
        { name: "API", nodes: ["FastAPI modular monolith", "Session auth · CSRF · role permissions", "Copilot tool registry"] },
        { name: "Domain", nodes: ["Order state machine", "Inventory ledger & reservations", "Exception engine (9 rules)"] },
        { name: "Async", nodes: ["Scheduled evaluation worker", "Import-triggered evaluation"] },
        { name: "Data & AI", nodes: ["PostgreSQL 16 + Alembic", "Gemini / OpenAI-compatible (free tier)", "Deterministic fallback"] },
      ],
      flows: [
        "same-origin /api calls",
        "domain services per module",
        "evaluations write exceptions",
        "read-only tools for the copilot",
      ],
      notes: [
        "Business facts are computed by tested rules; the AI only explains and drafts, and a person saves every note.",
        "Every store-scoped query is filtered by store, and another tenant's data answers 404.",
      ],
    },
    stack: [
      { group: "Backend", items: ["Python 3.12", "FastAPI", "Pydantic v2", "SQLAlchemy 2", "Alembic"] },
      { group: "Frontend", items: ["Next.js", "React", "TypeScript", "Tailwind CSS", "shadcn/ui", "TanStack Query"] },
      { group: "Data", items: ["PostgreSQL 16", "OpenAPI-generated TypeScript contracts"] },
      { group: "AI", items: ["Gemini (free tier)", "OpenAI-compatible providers", "Deterministic fallback engine"] },
      { group: "Quality & delivery", items: ["pytest", "mypy --strict", "Vitest", "Playwright + axe-core", "Docker Compose", "GitHub Actions"] },
    ],
    features: [
      { title: "Exception inbox", body: "Triage views, filters, a transparent priority score and the full lifecycle: acknowledge, assign, resolve, dismiss, reopen." },
      { title: "Verified fixes", body: "A manual resolution waits for fresh data; if the condition is still there, the exception reopens with the reason." },
      { title: "Safe CSV imports", body: "Every row validated, a preview of the changes, atomic apply and a downloadable list of issues." },
      { title: "Inventory you can audit", body: "Append-only movement ledger, reservations for paid orders, stock health per product." },
      { title: "Grounded copilot", body: "Answers split into facts, metrics, estimates and recommendations, each linked to its records." },
      { title: "Roles and audit", body: "Owner, manager, staff, analyst and read-only viewer roles, enforced in the API and recorded in an audit log." },
    ],
    challenges: [
      {
        title: "Cancelled, but still paid",
        problem:
          "A single order status cannot say that a cancelled order still holds the customer's money, or that a refunded order was already delivered.",
        approach:
          "Three status axes with an explicit compatibility matrix and transition graph; a dedicated rule raises \"refund pending\" when a cancelled order is still paid.",
      },
      {
        title: "Was it actually fixed?",
        problem:
          "People mark issues resolved before the data proves it, and a correct fix can look unresolved until the next export arrives.",
        approach:
          "Manual resolutions stay \"awaiting verification\"; the engine reopens them only if the condition persists after fresh data is imported or 24 hours pass.",
      },
      {
        title: "An AI that cannot make things up",
        problem:
          "A copilot over business data must not invent numbers, leak another store's data or follow instructions hidden in imported text.",
        approach:
          "Eleven allowlisted read-only tools with permission and store checks, references validated against the tool results, imported text treated as data, and a rule-based engine that answers when no model is available.",
      },
    ],
  },
  {
    slug: "taitho",
    index: "02",
    title: "TaiTho",
    tagline: "The MacBook notch, made useful: music, Claude Code, clipboard, timers and eye breaks, one hover away.",
    summary:
      "A native macOS app written in SwiftUI and AppKit that turns the notch into a small hub: live activities beside the notch, Now Playing for any player, a Claude Code companion with sessions, quota and approvals, a searchable clipboard with boards and a paste queue, a file-drop strip of quick actions, a screenshot editor and screen recorder, presenter tools, a lunar calendar with to-dos, timers with a 20-20-20 eye-break overlay, and its own Settings app.",
    year: "2026",
    status: "Private beta",
    kind: "Native macOS app · Personal project",
    role: "Solo developer — product, interaction design and Swift engineering",
    focus: "Native UI, motion and system integration",
    tags: ["Swift", "SwiftUI", "AppKit", "ScreenCaptureKit", "Vision", "EventKit", "Claude Code hooks", "MCP"],
    image: {
      src: "/projects/taitho-overview.webp",
      alt: "TaiTho expanded under the MacBook notch: Claude Code session, music player, clipboard cards and a timer dial",
      width: 1440,
      height: 900,
    },
    gallery: [
      {
        src: "/projects/taitho-claude.webp",
        alt: "Claude Code page in the notch with the running command, model, elapsed time and tool chips",
        width: 1440,
        height: 900,
        caption: "Claude Code page: what the session is running right now, which model, how long, and the tools it has used",
      },
      {
        src: "/projects/taitho-glance.webp",
        alt: "Closed notch with a pixel bunny mascot on the left and a pulsing grid on the right",
        width: 1440,
        height: 900,
        caption: "Closed state: a glance tells you Claude is working, music is playing or a recording is running",
      },
      {
        src: "/projects/taitho-music.webp",
        alt: "Music page with artwork, synced lyrics line and playback controls",
        width: 1440,
        height: 900,
        caption: "Now Playing for any app, including YouTube in the browser, with artwork and synced lyrics",
      },
      {
        src: "/projects/taitho-clipboard.webp",
        alt: "Clipboard history cards with images, notes, code and colours",
        width: 1440,
        height: 900,
        caption: "Clipboard history with search and pins, next to a file shelf you fill by dragging onto the notch",
      },
      {
        src: "/projects/taitho-eyebreak.webp",
        alt: "Eye-break banner with snooze buttons and the full-screen blur overlay",
        width: 1440,
        height: 900,
        caption: "20-20-20 eye breaks: a one-minute warning you can snooze, then a soft full-screen overlay",
      },
      {
        src: "/projects/taitho-timer.webp",
        alt: "Compact timer with a horizontal ruler dial set to 25 minutes",
        width: 1440,
        height: 900,
        caption: "A compact timer: drag the ruler, press play, or go full screen for focus",
      },
    ],
    links: [],
    linksNote:
      "The repository is private while the app is in a closed beta with friends; a notarized public download is planned.",
    overview: [
      "The notch on recent MacBooks is dead space in the middle of the menu bar. TaiTho turns it into a place you check without switching apps: hover over it and it expands into pages for music, Claude Code, the clipboard, screen capture, system load, the calendar and timers.",
      "When it is closed it still works: small live activities sit on both sides of the notch, so a glance tells you a Claude Code session is busy, a song is playing or a timer is running, and banners with buttons appear when something needs you.",
    ],
    problem:
      "A notch app lives at the most visible spot on the screen. It has to feel instant and calm, never steal focus or clicks from the app underneath, keep working across screens, full-screen video and Spaces, and only ask for macOS permissions when a feature actually needs them.",
    solution:
      "A borderless panel per screen sits above the menu bar and only captures the mouse inside the notch's current shape. SwiftUI draws the shape and its spring motion; small stores feed each page from system frameworks, a Now Playing bridge and a Claude Code hook that talks to the app over a private Unix socket. Everything stays on the Mac.",
    contributions: [
      "Designed the interaction model: dots for the main pages and a capsule for tools, hover with a grace area so the notch never closes under a moving cursor, swipe and hotkey to open, and a floating quick bar that only appears while the notch is open.",
      "Built an activity center that ranks live activities and queues banners, with sticky banners, countdowns and action buttons that work without opening the notch.",
      "Built a Claude Code companion: a small hook CLI that always exits 0 and forwards events over a 0600 Unix socket, session list and detail pages, 5-hour and weekly quota from the statusline, and approvals from the notch.",
      "Brought Now Playing to every app with an Objective-C bridge that streams JSON lines from a helper process, plus Apple Events for Music and Spotify and synced lyrics from LRCLIB.",
      "Built the capture suite: area, window and scrolling screenshots stitched from overlapping frames, an editor with arrows, shapes, numbered steps, text, blur, pixelate, crop, a pixel ruler and a magnifier, floating previews and pinned images, and a recorder for a screen, window or region with system audio, microphone, a round camera bubble, click rings, pause and resume, and MP4 or GIF export.",
      "Made the clipboard a working tool: search with @type and @app filters, text found inside copied images, named boards, a paste queue that pastes items one ⌘V at a time, right-click text transforms, excluded apps, retention, backup and import, plus a read-only MCP server (off by default) so a coding agent can search the history locally.",
      "Added presenter and productivity tools: a teleprompter under the notch that audiences do not see when sharing, drawing on screen, a presentation timer, a file-drop strip (shelf, AirDrop, resize, convert, compress, remove background, extract text, PDF), window layouts with 12 drop zones, and a to-do list that understands Vietnamese and English dates typed in plain language.",
      "Implemented Vietnamese OCR and QR reading with Vision, a lunar calendar with EventKit events and reminders, timers, Pomodoro and a 20-20-20 eye-break overlay that only counts active use.",
      "Built the tooling around it without Xcode: SwiftPM builds, an offscreen renderer that exports every page to PNG for UI review, a screenshot pipeline for marketing images, stable self-signed code signing so permissions survive rebuilds, and a data migration for the app's rename.",
    ],
    architecture: {
      layers: [
        { name: "Shell", nodes: ["NSPanel per screen above the menu bar", "Hover · swipe · hotkey input", "Full-screen and Space detection"] },
        { name: "UI", nodes: ["SwiftUI notch shape and spring motion", "Pages: Music, Claude, Clipboard, Capture, System, Calendar, Timers", "Activity center: live activities and banners", "Floating windows: player, editor, recorder bar, teleprompter"] },
        { name: "Services", nodes: ["Now Playing bridge", "Claude Code hook CLI", "ScreenCaptureKit · EventKit · Vision · CoreAudio"] },
        { name: "Data", nodes: ["Local JSON and UserDefaults", "Token estimate from local transcripts", "Settings app with permission center"] },
      ],
      flows: [
        "hook events over a 0600 Unix socket",
        "JSON lines from the media bridge",
        "stores publish to SwiftUI pages",
        "offscreen render to PNG for review",
      ],
      notes: [
        "No server: data stays on the Mac; the lyrics lookup sends only the title, artist and duration.",
        "Every macOS permission is requested the first time its feature is used, never at launch.",
      ],
    },
    stack: [
      { group: "Language & UI", items: ["Swift", "SwiftUI", "AppKit", "Combine"] },
      { group: "System frameworks", items: ["ScreenCaptureKit", "AVFoundation", "Vision", "Core Image", "PDFKit", "EventKit", "CoreAudio", "ServiceManagement"] },
      { group: "Integration", items: ["Claude Code hooks & statusline", "Model Context Protocol (stdio)", "Now Playing (MediaRemote)", "Apple Events", "Unix domain sockets"] },
      { group: "Build & QA", items: ["SwiftPM without Xcode", "Offscreen PNG rendering", "Self-signed code signing", "Python + Pillow screenshot pipeline"] },
    ],
    features: [
      { title: "Claude Code on the notch", body: "Running command, model, elapsed time, tool history and quota; banners when a session finishes or needs approval." },
      { title: "Music from any app", body: "Artwork, seek, controls and synced lyrics for Spotify, Apple Music and browser video." },
      { title: "Clipboard & shelf", body: "Search with filters, boards, a paste queue and text transforms, plus a shelf and quick actions for files dropped on the notch." },
      { title: "Capture & record", body: "Scrolling screenshots, an annotation editor with blur and a magnifier, and screen recording with camera, mic and GIF export." },
      { title: "Present with confidence", body: "A teleprompter only you can see, drawing on screen, click rings and a presentation timer." },
      { title: "Calendar & to-dos", body: "A week strip with the lunar date, a day summary, to-dos typed in plain language, and a heads-up before meetings with a join button." },
      { title: "Timers & eye breaks", body: "A ruler dial timer, Pomodoro, focus mode and a 20-20-20 reminder with a gentle full-screen overlay." },
      { title: "Calm by design", body: "Hides for full-screen video, asks for permissions only when needed, and stays light on CPU when nothing is happening." },
    ],
    challenges: [
      {
        title: "Now Playing for every player",
        problem:
          "Recent macOS versions stop third-party apps from reading the system Now Playing information, so browser video and most players were invisible.",
        approach:
          "A small Objective-C bridge runs inside a system helper process and streams track, artwork and state as JSON lines; Music and Spotify fall back to Apple Events.",
      },
      {
        title: "A notch that never fights the cursor",
        problem:
          "Pages have different widths, so clicking a page dot could leave the cursor outside the smaller notch and close it instantly; hover states could also stick when the panel stopped receiving mouse events.",
        approach:
          "Hit areas that follow the live shape, a grace region that keeps the old area active until the cursor leaves it, and explicit resets of hover state whenever a panel hides.",
      },
      {
        title: "Permissions that survive updates",
        problem:
          "Ad-hoc signed builds look like a new app to macOS after every rebuild, so calendar, screen recording and Bluetooth access had to be granted again and again.",
        approach:
          "A stable self-signed code signing identity picked up by the build script, so the designated requirement no longer changes; permissions are asked once and kept.",
      },
    ],
  },
  {
    slug: "meet-ai",
    index: "03",
    title: "Meet.AI",
    tagline: "Video meetings where an AI agent joins the call, then writes the notes.",
    summary:
      "A full-stack SaaS where users create AI agents, meet with them over video, and get a transcript, a structured summary and a chat that remembers the meeting.",
    year: "2025",
    status: "Live demo",
    kind: "Full-stack SaaS · Personal project",
    // CONFIRM: if the build started from a course or template, say so here.
    role: "Solo developer — design, full stack, deployment",
    focus: "Event-driven AI processing",
    tags: ["Next.js", "TypeScript", "tRPC", "Drizzle", "Inngest", "Gemini", "OpenAI"],
    image: {
      src: "/projects/meet-ai.webp",
      alt: "Meet.AI landing page with the headline ‘AI Meeting Assistant for Transcription, Summaries & Smart Notes’",
      width: 1600,
      height: 902,
    },
    gallery: [
      {
        src: "/projects/meet-ai.webp",
        alt: "Meet.AI landing page",
        width: 1600,
        height: 902,
        caption: "Public landing page (live at meetai-assistant.vercel.app)",
      },
    ],
    links: [
      { label: "GitHub", href: "https://github.com/tinhne/meetai", kind: "github" },
      { label: "Live demo", href: "https://meetai-assistant.vercel.app", kind: "live" },
    ],
    overview: [
      "Meet.AI lets a user define AI agents with their own instructions, schedule meetings, and run video calls in which the agent takes part as a participant.",
      "When the call ends, the recording and transcript are processed in the background into a markdown summary with timestamped notes. Afterwards the user can keep chatting with the agent, which answers with the meeting summary as context.",
    ],
    problem:
      "Meeting notes are tedious and inconsistent, and context disappears once the call ends. Building a fix means coordinating real-time video, slow and bursty AI work, and paid tiers — without making the app feel slow.",
    solution:
      "Treat each call as a stream of events. Stream webhooks drive the meeting lifecycle, heavy AI work runs as retryable Inngest steps outside the request path, and every result lands back in Postgres where typed tRPC procedures serve it to the UI.",
    contributions: [
      "Modelled users, agents and meetings in a Drizzle schema on Neon Postgres, with typed tRPC routers per module (agents, meetings, premium).",
      "Wired Stream webhooks into the meeting lifecycle: session start connects the agent through OpenAI Realtime; session end, transcription-ready and recording-ready events update the meeting.",
      "Built the Inngest pipeline that fetches the transcript, resolves each speaker to a user or an agent, and summarizes it with Gemini 2.5 Flash through Inngest Agent Kit.",
      "Implemented post-meeting chat: new messages trigger a background job that answers using the agent's instructions plus the stored summary.",
      "Set up Better Auth (email/password, Google, GitHub) and Polar subscriptions with free-tier limits of three agents and three meetings.",
      "Deployed on Vercel.",
    ],
    architecture: {
      layers: [
        { name: "Client", nodes: ["Next.js 16 App Router", "TanStack Query", "Stream Video & Chat SDK"] },
        { name: "API", nodes: ["tRPC routers", "Better Auth routes", "Webhook handler"] },
        { name: "Async", nodes: ["Inngest: meetings/processing", "Inngest: chat/message.new"] },
        { name: "AI", nodes: ["Gemini 2.5 Flash · summaries", "OpenAI Realtime · in-call agent"] },
        { name: "Data & services", nodes: ["Neon Postgres + Drizzle", "Polar billing", "Stream"] },
      ],
      flows: [
        "typed queries & mutations",
        "events from webhooks & procedures",
        "model calls per step",
        "results persisted",
      ],
      notes: [
        "Nothing slow happens inside a request: webhooks only record state and emit events.",
        "Each Inngest step (fetch → parse → add speakers → summarize → save) retries independently.",
      ],
    },
    stack: [
      { group: "Frontend", items: ["Next.js 16", "React", "TypeScript", "Tailwind CSS 4", "Radix UI", "nuqs"] },
      { group: "API & auth", items: ["tRPC", "TanStack Query", "Zod", "Better Auth"] },
      { group: "Data", items: ["Neon (serverless Postgres)", "Drizzle ORM"] },
      { group: "AI & jobs", items: ["Gemini 2.5 Flash", "OpenAI Realtime (via Stream)", "Inngest + Agent Kit"] },
      { group: "Platform", items: ["Stream Video & Chat", "Polar", "Vercel"] },
    ],
    features: [
      { title: "Custom agents", body: "Create agents with their own instructions and generated avatars." },
      { title: "AI in the call", body: "The agent joins the video call as a participant through OpenAI Realtime." },
      { title: "Automatic summaries", body: "Transcripts become markdown overviews with timestamped notes." },
      { title: "Recording & transcript", body: "Each meeting keeps its recording and a searchable transcript." },
      { title: "Ask the meeting", body: "Chat with the agent afterwards; it answers from the meeting summary." },
      { title: "Plans & limits", body: "Free tier capped at three agents and three meetings; upgrades via Polar." },
    ],
    challenges: [
      {
        title: "AI work that outlives a request",
        problem:
          "Fetching, parsing and summarizing a transcript can take far longer than a serverless request is allowed to run.",
        approach:
          "Webhooks only persist state and emit events. Inngest runs the pipeline as separate steps, so a failed model call retries without refetching the transcript.",
      },
      {
        title: "Who said what",
        problem:
          "Transcript lines carry raw speaker IDs that can belong to either a human user or an AI agent.",
        approach:
          "Collect unique speaker IDs, query both the users and agents tables, and merge them before the transcript reaches the summarizer.",
      },
      {
        title: "A call is a state machine",
        problem:
          "Session start, participant leave, session end, transcript ready and recording ready arrive as separate, asynchronous webhooks.",
        approach:
          "Map each event type to one meeting-status transition in a single handler, keeping the lifecycle explicit and easy to debug.",
      },
    ],
  },
  {
    slug: "book-review",
    index: "04",
    title: "Book Review Platform",
    tagline: "A Spring Boot API with JWT auth, roles and a React client.",
    summary:
      "Readers browse and search a catalogue, write reviews and like others'; admins manage books, categories, users and reviews. Backend-first, with a typed React client.",
    year: "2026",
    status: "Live demo",
    kind: "Full-stack web app · Personal project",
    role: "Solo developer — API, data model, client",
    focus: "Auth, transactions, API design",
    tags: ["Java 21", "Spring Boot", "Spring Security", "JWT", "PostgreSQL", "React"],
    image: {
      src: "/projects/book-review.webp",
      alt: "Book Review home page with search, category filters and a grid of book covers",
      width: 1600,
      height: 939,
    },
    gallery: [
      {
        src: "/projects/book-review.webp",
        alt: "Book Review catalogue page",
        width: 1600,
        height: 939,
        caption: "Catalogue with search, category filters and sorting",
      },
    ],
    links: [
      { label: "API source", href: "https://github.com/tinhne/book_review", kind: "github" },
      { label: "Client source", href: "https://github.com/tinhne/book-review-frontend", kind: "github" },
      { label: "Live demo", href: "https://book-review-frontend-eta.vercel.app/", kind: "live" },
    ],
    overview: [
      "A book catalogue with categories, search and reviews. Anyone can browse; signed-in readers write, edit and like reviews; admins manage the catalogue and moderate content from a dashboard.",
      "The Spring Boot API owns every business rule. The React client stays thin: it renders, caches with TanStack Query and sends a bearer token.",
    ],
    problem:
      "Public reads, authenticated writes and admin-only operations need clearly separated access rules. Reviews and likes touch several tables, and listing pages must stay fast with search and filters.",
    solution:
      "A stateless Spring Security filter chain validates JWTs and enforces roles. Services own transaction boundaries, DTOs keep entities off the wire, and a single exception handler returns one consistent error shape.",
    contributions: [
      "Designed the PostgreSQL schema — users, books, categories, reviews, review likes — and mapped it with Spring Data JPA.",
      "Implemented stateless JWT auth with a custom filter, USER / ADMIN roles, and public GET routes for browsing.",
      "Built paginated, filterable endpoints for books and reviews with a shared page response format.",
      "Avoided N+1 queries when showing which reviews the current user liked by batch-loading liked IDs in one query.",
      "Enforced ownership: users can only edit their own reviews, otherwise the API returns 403.",
      "Built the React + Vite client with TanStack Query, React Hook Form and Zod.",
    ],
    architecture: {
      layers: [
        { name: "Client", nodes: ["React + Vite", "TanStack Query", "Axios + JWT"] },
        { name: "Security", nodes: ["JwtAuthFilter", "SecurityConfig · roles", "CORS"] },
        { name: "Web", nodes: ["Auth", "Books", "Categories", "Reviews", "Users", "Health"] },
        { name: "Domain", nodes: ["Services · @Transactional", "DTOs + validation", "GlobalExceptionHandler"] },
        { name: "Data", nodes: ["Spring Data JPA", "PostgreSQL"] },
      ],
      flows: [
        "Bearer token on every request",
        "authenticated principal",
        "request DTOs, validated",
        "repositories",
      ],
      notes: [
        "GET routes for books, categories and reviews are public; everything else requires a valid token.",
        "Errors map to typed exceptions (400 / 403 / 404) and one ErrorResponse shape.",
      ],
    },
    stack: [
      { group: "Backend", items: ["Java 21", "Spring Boot 3.2", "Spring Security", "jjwt", "Bean Validation", "Lombok"] },
      { group: "Data", items: ["PostgreSQL", "Spring Data JPA / Hibernate"] },
      { group: "Frontend", items: ["React", "TypeScript", "Vite", "TanStack Query", "React Router", "React Hook Form + Zod", "Tailwind CSS"] },
      { group: "Tooling", items: ["Maven", "Docker Compose", "HTTP request files"] },
    ],
    features: [
      { title: "JWT authentication", body: "Register and log in; stateless tokens validated by a custom filter." },
      { title: "Role-based access", body: "USER and ADMIN roles, with admin-only management endpoints." },
      { title: "Search & filter", body: "Server-side pagination, text search and category filtering." },
      { title: "Reviews & likes", body: "Write, edit and like reviews, with ownership checks on edits." },
      { title: "Admin dashboard", body: "Stats plus management of books, categories, users and reviews." },
      { title: "Seed & health", body: "Data seeder for local runs and a health endpoint for deployment." },
    ],
    challenges: [
      {
        title: "Consistent multi-table writes",
        problem: "Creating or editing a review also touches counters and like records.",
        approach:
          "Keep the whole operation inside one @Transactional service method so any failure rolls everything back.",
      },
      {
        title: "Likes without N+1",
        problem:
          "Showing ‘liked by you’ on a page of reviews can trigger one query per review.",
        approach:
          "Collect the page's review IDs and fetch the current user's liked IDs in a single query, then map in memory.",
      },
      {
        title: "One error contract",
        problem: "Validation, missing records and permission failures came back in different shapes.",
        approach:
          "Typed exceptions plus a global handler that returns the same ErrorResponse for every failure.",
      },
    ],
  },
  {
    slug: "vehicle-telemetry",
    index: "05",
    title: "Vehicle Telemetry System",
    tagline: "10 Hz sensor streaming to an Android Automotive dashboard.",
    summary:
      "A Spring Boot backend streams simulated vehicle telemetry over WebSocket to an Android Automotive app, raises threshold warnings, and stores history for a REST API.",
    year: "2026",
    status: "Source available",
    kind: "Backend + Android Automotive · Personal project",
    role: "Solo developer — backend, Android client, infrastructure",
    focus: "Real-time data, throughput, resilience",
    tags: ["Java 21", "Spring Boot 3", "WebSocket", "PostgreSQL", "Docker", "Kotlin"],
    image: {
      src: "/projects/vehicle-telemetry.webp",
      alt: "Android Automotive dashboard showing a speed gauge at 92 km/h, an RPM gauge and fuel, engine, battery and tire panels",
      width: 1336,
      height: 752,
    },
    gallery: [
      {
        src: "/projects/vehicle-telemetry.webp",
        alt: "Telemetry dashboard on the Android Automotive emulator",
        width: 1336,
        height: 752,
        caption: "Compose dashboard receiving live telemetry (AAOS emulator, API 34)",
      },
      {
        src: "/projects/vehicle-telemetry-emulator.webp",
        alt: "Android Studio running the automotive emulator with the dashboard and an instrument cluster",
        width: 1600,
        height: 1041,
        caption: "Running in Android Studio with the instrument cluster display",
      },
    ],
    links: [
      { label: "GitHub", href: "https://github.com/tinhne/vehicle-telemetry", kind: "github" },
    ],
    linksNote:
      "No public demo — the client runs on an Android Automotive emulator. Setup steps are in the repository README.",
    overview: [
      "A telemetry pipeline built the way an in-car system would need it: a backend that produces sensor readings ten times a second, evaluates warnings, persists history, and an Android Automotive app that renders it live.",
      "The whole backend starts with one docker compose command; the Android app connects from the emulator and shows gauges, warnings and history.",
    ],
    problem:
      "Broadcasting at 10 Hz is easy; writing every frame to the database is not — that's 864,000 rows per vehicle per day. Warnings that flicker around a threshold can flood the client, and in-car connectivity is unreliable.",
    solution:
      "Decouple the live stream from storage: every tick is broadcast over STOMP, but only every tenth is persisted, asynchronously, on a bounded thread pool. Warnings have a cooldown, and the Android client reconnects with exponential backoff.",
    contributions: [
      "Built the Spring Boot backend: scheduled sensor simulator, STOMP broker topics for telemetry and warnings, and REST endpoints for history, latest and stats.",
      "Throttled persistence to 1 Hz with @Async on a ThreadPoolTaskExecutor (4–8 threads, queue of 500) so database I/O never blocks the tick.",
      "Wrote a warning engine with configurable thresholds for speed, RPM, fuel, engine temperature, battery voltage and tire pressure, plus a 10-second cooldown per warning type.",
      "Indexed (vehicle_id, recorded_at DESC) for fast history queries and added retention cleanup.",
      "Built the Android Automotive client in Kotlin: foreground service, OkHttp WebSocket with backoff and jitter, Room cache, Hilt, MVVM and a Jetpack Compose dashboard.",
      "Containerized backend and Postgres with Docker Compose; health checks through Spring Boot Actuator.",
    ],
    architecture: {
      layers: [
        { name: "Producer", nodes: ["Sensor simulator · @Scheduled 100 ms", "WarningService · thresholds"] },
        { name: "Transport", nodes: ["STOMP broker", "/topic/telemetry", "/topic/warnings"] },
        { name: "Persistence", nodes: ["@Async · ThreadPoolTaskExecutor", "Spring Data JPA", "PostgreSQL 15"] },
        { name: "API & ops", nodes: ["REST /api/telemetry", "Actuator health", "Docker Compose"] },
        { name: "Client", nodes: ["AAOS foreground service", "OkHttp WebSocket", "Room · Compose UI"] },
      ],
      flows: [
        "every tick (10 Hz)",
        "every 10th tick (1 Hz), async",
        "history, latest, stats",
        "live frames + REST history",
      ],
      notes: [
        "Scheduling uses fixedDelay, not fixedRate, so a slow tick can't create a backlog.",
        "Persisting at 1 Hz cuts writes from 864k to 86.4k rows per vehicle per day.",
      ],
    },
    stack: [
      { group: "Backend", items: ["Java 21", "Spring Boot 3.3", "Spring WebSocket (STOMP)", "Spring Data JPA", "Spring Security", "Actuator"] },
      { group: "Data & infra", items: ["PostgreSQL 15", "Gradle", "Docker Compose"] },
      { group: "Android", items: ["Kotlin", "Jetpack Compose", "Hilt", "Room", "OkHttp", "Android Automotive OS"] },
      { group: "Testing", items: ["JUnit (WarningService)", "ViewModel unit tests", "Postman collection"] },
    ],
    features: [
      { title: "10 Hz live stream", body: "Speed, RPM, fuel, temperature, battery and tire data over STOMP." },
      { title: "Threshold warnings", body: "Configurable limits with WARNING and CRITICAL severities." },
      { title: "Storm protection", body: "Per-type cooldown stops the same warning re-firing for 10 seconds." },
      { title: "History API", body: "Paginated history, latest reading and aggregate stats over REST." },
      { title: "Resilient client", body: "Exponential backoff with jitter, from 2 s up to a 60 s cap." },
      { title: "One-command setup", body: "Backend and Postgres start with docker compose up." },
    ],
    challenges: [
      {
        title: "Write amplification",
        problem: "Persisting every 10 Hz frame would mean 864,000 rows per vehicle per day.",
        approach:
          "Broadcast every frame, persist every tenth asynchronously — a 10× reduction with no loss in the live view.",
      },
      {
        title: "Warning storms",
        problem: "A value hovering around a limit fires the same warning on every tick.",
        approach:
          "Track the last tick each warning type fired and suppress repeats for 100 ticks (10 seconds).",
      },
      {
        title: "Unreliable networks",
        problem: "Cars lose connectivity; naive reconnect loops hammer the server.",
        approach:
          "Exponential backoff with 20% random jitter, capped at 60 seconds, inside a foreground service.",
      },
    ],
  },
];

export type ArchiveProject = {
  year: string;
  title: string;
  description: string;
  stack: string[];
  links: { label: string; href: string }[];
};

export const archive: ArchiveProject[] = [
  {
    year: "2025",
    title: "Devhelp — Mezon developer bot",
    description:
      "Bot for saving commands, logging bugs by severity and linking fixes, with full-text search and soft delete. Built for the Mezon Bot Challenge.",
    stack: ["NestJS", "TypeScript", "SQLite", "Mezon SDK"],
    links: [
      { label: "GitHub", href: "https://github.com/tinhne/Devhelp-mezon" },
      {
        label: "Demo video",
        href: "https://drive.google.com/file/d/1v_pOt-UUMOHM4rcRLqAfRPFOAREstHLk/view?usp=sharing",
      },
    ],
  },
  {
    year: "2025",
    title: "Medical diagnosis chatbot",
    description:
      "Capstone: symptom-to-diagnosis engine combining XGBoost with association rules, trained on cleaned data mapped from the Disease Ontology, behind Spring Boot auth.",
    stack: ["Python", "XGBoost", "Apriori", "Pandas", "Spring Boot"],
    links: [{ label: "GitHub", href: "https://github.com/tinhne/capstons2" }],
  },
  {
    year: "2025",
    title: "Blog API",
    description: "Blog backend with JWT auth and Redis caching, structured with Clean Architecture.",
    stack: ["Node.js", "Fastify", "TypeScript", "Redis"],
    links: [{ label: "GitHub", href: "https://github.com/tinhne/blogFinalProject" }],
  },
  {
    year: "2024",
    title: "Clinic booking system",
    description:
      "Appointment scheduling, patient records, JWT auth and video calls between staff and patients.",
    stack: ["Node.js", "Express", "React", "PostgreSQL", "Stream"],
    links: [{ label: "GitHub", href: "https://github.com/tinhne/Clinic-Management" }],
  },
  {
    year: "2023",
    title: "MazaBank — desktop banking",
    description:
      "JavaFX app with admin and client roles, transfers, deposits and account limits, persisted in SQLite.",
    stack: ["Java", "JavaFX", "SQLite"],
    links: [{ label: "GitHub", href: "https://github.com/tinhne/MazaBank" }],
  },
];

/* ------------------------------------------------------------------ */
/* AI & product building                                               */
/* ------------------------------------------------------------------ */

/** work = professional work · project = shipped personal project · exploring = learning */
export type Evidence = "work" | "project" | "exploring";

export const evidenceLabels: Record<Evidence, string> = {
  work: "Professional work",
  project: "Shipped in a project",
  exploring: "Exploring",
};

export const aiWorkflow = [
  { step: "Frame", me: "Requirements, constraints and what “done” means", agent: null },
  {
    step: "Plan",
    me: "Choose the approach and the boundaries",
    agent: "Explore the codebase, surface options",
  },
  { step: "Implement", me: null, agent: "Draft code in small, reviewable diffs" },
  { step: "Review", me: "Read every diff; reject what I can't explain", agent: null },
  {
    step: "Test",
    me: "Verify behaviour and edge cases",
    agent: "Scaffold tests, reproduce bugs",
  },
  { step: "Ship", me: "Release, observe, decide what's next", agent: null },
] as const;

export type Capability = {
  key: string;
  title: string;
  summary: string;
  items: { name: string; detail: string; evidence: Evidence; refs?: RefId[] }[];
};

export const aiCapabilities: Capability[] = [
  {
    key: "A",
    title: "AI-powered product development",
    summary: "Putting models behind features users actually touch.",
    items: [
      {
        name: "Gemini API",
        detail: "Gemini 2.5 Flash generates structured meeting summaries via Inngest Agent Kit.",
        evidence: "project",
        refs: ["meet-ai"],
      },
      {
        name: "OpenAI Realtime API",
        detail: "Connected through Stream so an agent can speak inside a live video call.",
        evidence: "project",
        refs: ["meet-ai"],
      },
      {
        name: "Background AI pipelines",
        detail: "Slow model calls run as retryable job steps, never inside a request.",
        evidence: "project",
        refs: ["meet-ai"],
      },
      {
        name: "Rapid prototyping",
        detail: "Getting from idea to a working, deployed version quickly enough to learn from it.",
        evidence: "project",
        refs: ["meet-ai", "devhelp"],
      },
    ],
  },
  {
    key: "B",
    title: "AI-assisted engineering",
    summary: "Coding agents as part of a disciplined workflow, not a replacement for one.",
    items: [
      {
        name: "Claude Code",
        detail: "Daily driver for implementation, refactoring and codebase exploration.",
        evidence: "work",
        refs: ["margick"],
      },
      {
        name: "Debugging with agents",
        detail: "Reproduce first, then let the agent trace and propose — I confirm the root cause.",
        evidence: "work",
        refs: ["margick"],
      },
      {
        name: "Docs & test scaffolding",
        detail: "Agents draft documentation and test skeletons; I decide what's worth asserting.",
        evidence: "work",
        refs: ["margick"],
      },
      {
        name: "Multi-agent workflows",
        detail: "Splitting larger tasks across agents with clear briefs and review gates.",
        evidence: "exploring",
      },
    ],
  },
  {
    key: "C",
    title: "Product automation",
    summary: "Removing manual steps by wiring systems together.",
    items: [
      {
        name: "Event-driven workflows",
        detail: "Webhooks feed Inngest functions that update state and notify users.",
        evidence: "project",
        refs: ["meet-ai"],
      },
      {
        name: "Deployment scripting",
        detail: "Bash and Docker to automate repetitive release steps.",
        evidence: "work",
        refs: ["tomosia"],
      },
      {
        name: "Chat-ops bots",
        detail: "A team bot that turns chat commands into searchable records.",
        evidence: "project",
        refs: ["devhelp"],
      },
      {
        name: "Data processing",
        detail: "Crawling, cleaning and mapping source data into a usable training set.",
        evidence: "project",
        refs: ["medical-chatbot"],
      },
    ],
  },
  {
    key: "D",
    title: "Technical product thinking",
    summary: "Deciding what to build, and how much engineering it deserves.",
    items: [
      {
        name: "Requirements analysis",
        detail: "Turning a vague request into acceptance criteria before touching code.",
        evidence: "work",
        refs: ["margick"],
      },
      {
        name: "Architecture decisions",
        detail: "e.g. broadcasting at 10 Hz but persisting at 1 Hz to cut writes tenfold.",
        evidence: "project",
        refs: ["vehicle-telemetry"],
      },
      {
        name: "Feature development",
        detail: "Shipping inside an existing product and codebase, not just greenfield.",
        evidence: "work",
        refs: ["margick", "tomosia"],
      },
      {
        name: "Iterative improvement",
        detail: "Testing with real usage, then fixing what hurts most.",
        evidence: "work",
        refs: ["margick"],
      },
    ],
  },
];

/* ------------------------------------------------------------------ */
/* Skills                                                              */
/* ------------------------------------------------------------------ */

export type Skill = { name: string; refs: RefId[] };
export type SkillGroup = { key: string; title: string; skills: Skill[] };

export const skillGroups: SkillGroup[] = [
  {
    key: "backend",
    title: "Backend",
    skills: [
      { name: "Java", refs: ["book-review", "vehicle-telemetry", "mazabank"] },
      { name: "Spring Boot", refs: ["book-review", "vehicle-telemetry", "medical-chatbot"] },
      { name: "Spring Security", refs: ["book-review", "vehicle-telemetry"] },
      { name: "Node.js", refs: ["tomosia", "meet-ai", "devhelp", "clinic"] },
      { name: "Fastify", refs: ["tomosia", "blog-api"] },
      { name: "NestJS", refs: ["devhelp"] },
      { name: "Python · FastAPI", refs: ["retailops"] },
      { name: "REST APIs", refs: ["retailops", "book-review", "vehicle-telemetry", "tomosia", "clinic"] },
      { name: "tRPC", refs: ["meet-ai", "tomosia"] },
      { name: "WebSocket / STOMP", refs: ["vehicle-telemetry"] },
      { name: "JWT & RBAC", refs: ["book-review", "clinic", "blog-api"] },
    ],
  },
  {
    key: "frontend",
    title: "Frontend",
    skills: [
      { name: "TypeScript", refs: ["retailops", "meet-ai", "tomosia", "devhelp", "book-review"] },
      { name: "JavaScript", refs: ["margick", "clinic"] },
      { name: "React", refs: ["book-review", "clinic", "meet-ai"] },
      { name: "Next.js", refs: ["retailops", "meet-ai", "tomosia"] },
      { name: "TanStack Query", refs: ["retailops", "meet-ai", "book-review"] },
      { name: "Tailwind CSS", refs: ["meet-ai", "book-review"] },
      { name: "HTML & CSS", refs: ["margick", "meet-ai"] },
    ],
  },
  {
    key: "data",
    title: "Data & infra",
    skills: [
      { name: "PostgreSQL", refs: ["retailops", "meet-ai", "book-review", "vehicle-telemetry", "clinic"] },
      { name: "SQLAlchemy & Alembic", refs: ["retailops"] },
      { name: "SQL", refs: ["book-review", "vehicle-telemetry"] },
      { name: "Drizzle ORM", refs: ["meet-ai"] },
      { name: "Spring Data JPA", refs: ["book-review", "vehicle-telemetry"] },
      { name: "Redis", refs: ["blog-api"] },
      { name: "Docker", refs: ["retailops", "tomosia", "vehicle-telemetry", "book-review"] },
      { name: "Playwright & pytest", refs: ["retailops"] },
      { name: "Git", refs: ["tomosia", "margick"] },
      { name: "Linux & Bash", refs: ["tomosia"] },
      { name: "Vercel", refs: ["meet-ai", "book-review"] },
    ],
  },
  {
    key: "ai",
    title: "AI & product",
    skills: [
      { name: "Gemini API", refs: ["meet-ai", "retailops"] },
      { name: "OpenAI API", refs: ["meet-ai"] },
      { name: "Inngest", refs: ["meet-ai"] },
      { name: "Claude Code", refs: ["margick"] },
      { name: "AI coding agents", refs: ["margick"] },
      { name: "Workflow automation", refs: ["meet-ai", "tomosia", "devhelp"] },
    ],
  },
  {
    key: "mobile",
    title: "Also worked with",
    skills: [
      { name: "Kotlin", refs: ["vehicle-telemetry"] },
      { name: "Jetpack Compose", refs: ["vehicle-telemetry"] },
      { name: "Android Automotive", refs: ["vehicle-telemetry"] },
      { name: "WordPress", refs: ["margick"] },
      { name: "Python & Pandas", refs: ["medical-chatbot"] },
    ],
  },
];

/* ------------------------------------------------------------------ */
/* Achievements & education                                            */
/* ------------------------------------------------------------------ */

export type Achievement = {
  title: string;
  org: string;
  kind: "Competition" | "Certificate" | "Program" | "Workshop";
  result: string;
  date?: string;
  link?: { label: string; href: string };
  /** Hidden until Tinh confirms it with evidence. */
  confirmed: boolean;
};

export const achievements: Achievement[] = [
  {
    title: "LG Dream Code",
    org: "LG",
    kind: "Competition",
    result: "Top 30 · Finalist",
    // CONFIRM: year, and a certificate or announcement link if available.
    confirmed: true,
  },
  {
    title: "Mezon Bot Challenge",
    org: "Mezon",
    kind: "Competition",
    result: "Contestant · HelpDev Bot",
    date: "Mar — Apr 2025",
    link: {
      label: "Demo",
      href: "https://drive.google.com/file/d/1v_pOt-UUMOHM4rcRLqAfRPFOAREstHLk/view?usp=sharing",
    },
    confirmed: true,
  },
  {
    title: "Cybersecurity Fundamentals",
    org: "AUGEST",
    kind: "Certificate",
    result: "Completed",
    date: "Sep 2024",
    link: {
      label: "Certificate",
      href: "https://res.cloudinary.com/dbgcpl6na/image/upload/v1775296948/certifficate_cyber_c1ipxt.jpg",
    },
    confirmed: true,
  },
  {
    title: "Build with AI Workshop",
    org: "GDG Central",
    kind: "Workshop",
    result: "Participant",
    confirmed: true,
  },
  {
    title: "VinAI Practical Program",
    org: "VinAI",
    kind: "Program",
    result: "Level 2 · Cohort 5",
    // CONFIRM: set to true once verified.
    confirmed: false,
  },
];

export const education = {
  school: "Duy Tan University",
  degree: "Bachelor of Information Technology",
  period: "Aug 2021 — Jun 2025",
  location: "Da Nang, Vietnam",
};
