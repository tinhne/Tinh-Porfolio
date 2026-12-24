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
  /** The name with Vietnamese diacritics, as on GitHub and in Vietnamese search. */
  nameVi: "Lê Văn Trung Tính",
  role: "Software Engineer",
  title: "Software Engineer · AI Product Builder",
  statement:
    "Building full-stack applications, AI-powered products, and practical software solutions.",
  // The domain serves from www (the bare domain redirects here), so every
  // canonical, sitemap and Open Graph URL uses it too.
  url: "https://www.trungtinh.site",
  city: "Hanoi",
  location: "Hanoi, Vietnam",
  coords: "21.03°N 105.85°E",
  timezone: "Asia/Ho_Chi_Minh",
  // Confirmed by Tinh on 2026-12-15 (the CV uses the same address).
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
  | "medical-chatbot"
  | "raredrive"
  | "cvat-autolabel"
  | "goi"
  | "taitho"
  | "vdrisafe";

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
  raredrive: { label: "RareDrive AI", href: "/work/raredrive" },
  "cvat-autolabel": { label: "CVAT Auto-Label", href: "/work/cvat-autolabel" },
  goi: { label: "Gói", href: "/work/goi" },
  taitho: { label: "TaiTho", href: "/work/taitho" },
  vdrisafe: { label: "VDriSafe", href: "/work/vdrisafe" },
};

/* ------------------------------------------------------------------ */
/* About                                                               */
/* ------------------------------------------------------------------ */

export const about = {
  heading: "Engineering ideas into real products.",
  paragraphs: [
    "I'm Tinh, a software engineer based in Hanoi. I studied Information Technology at Duy Tan University in Da Nang, interned on production backend services at Tomosia, and now work on product engineering at Margick, a startup building a SaaS website builder.",
    "Most of my work sits where backend systems meet the product: APIs, data models, background jobs, and the interface that makes them useful. Lately that includes AI — putting models like Gemini and OpenAI behind real features, and using coding agents to move faster without lowering the bar on review and testing.",
    "Since November 2026 I've been in the VinAI Practical Program at VinUni (Level 2, Cohort 5), working on data for autonomous driving: mining rare scenes from unlabeled LiDAR and camera data, pre-labelling with detection and segmentation models, and checking label quality with numbers I can defend.",
  ],
  facts: [
    { label: "Based in", value: "Hanoi, Vietnam · GMT+7" },
    { label: "Education", value: "B.IT, Duy Tan University, 2025" },
    { label: "Builds with", value: "TypeScript, Python, Java, PostgreSQL" },
    { label: "AI in use", value: "Gemini, OpenAI, CLIP, YOLO, SAM" },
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
    // Confirmed by Tinh on 2026-12-15, same as the CV.
    role: "Software Engineer",
    period: "Since Oct 2026",
    current: true,
    location: "Vietnam",
    kind: "Startup",
    context:
      "Margick builds a multi-tenant SaaS website builder with AI-assisted site creation, on top of the WordPress / WooCommerce ecosystem.",
    contributions: [
      "Build and maintain website features and templates inside the multi-tenant website builder.",
      "Turn Figma designs into responsive, production-ready pages across desktop, tablet and mobile.",
      "Debug site functionality and fix layout, performance and quality issues before release.",
    ],
    tech: ["WordPress", "WooCommerce", "Elementor", "PHP", "JavaScript"],
  },
  {
    company: "Tomosia Vietnam",
    url: "https://tomosia.com",
    role: "Backend Developer Intern",
    period: "Mar 2025 — Oct 2025",
    location: "Da Nang",
    kind: "Internship",
    // CONFIRM: "Six months" vs the period Mar–Oct 2025 (about 7 months).
    // Tinh to pick the number (or drop it); not changed here.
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
  status: "Live demo" | "Source available" | "Private beta" | "Competition entry" | "Internal tool" | "Personal tool";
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

const projectList: Project[] = [
  {
    slug: "vdrisafe",
    index: "01",
    // Non-breaking hyphens keep "VN-LiDAR-4D" on one line in the big title.
    title: "VDriSafe + VN‑LiDAR‑4D",
    tagline: "An emergency-braking testbed for Vietnamese streets, where every scene is replayed with and without the AI.",
    summary:
      "A team capstone in the VinAI Practical Program (team T025, Demo Day December 2026). VDriSafe stages Vietnamese-style near-misses in Unity, predicts collisions from what a simulated LiDAR actually sees, and picks a braking or steering plan on a vehicle-physics model. My part was VN-LiDAR-4D, a validation layer built alongside it: an independent NumPy braking engine and a 32-beam LiDAR simulator, each checked against outside references, plus the test rules, the docs, and the Demo Day video and slides.",
    year: "2026",
    status: "Live demo",
    kind: "Autonomous-driving safety · Team capstone (T025)",
    role: "Team project — my part: the VN-LiDAR-4D validation layer, test rules, docs, Demo Day video and slides",
    focus: "Checking simulation against outside data",
    tags: ["Python", "NumPy", "LiDAR simulation", "Vehicle dynamics", "Unity", "three.js"],
    image: {
      src: "/projects/vdrisafe-replay.webp",
      alt: "VDriSafe replay of a narrow-street scene: without intervention the car collides at 4.56 s; with the model in control it finishes without a collision",
      width: 1440,
      height: 900,
    },
    gallery: [
      {
        src: "/projects/vdrisafe-replay.webp",
        alt: "Two dashcam views of the same narrow street, with a result panel: collision at 4.56 s without intervention, no collision with the model in control",
        width: 1440,
        height: 900,
        caption: "One held-out test scene, twice: no intervention on the left (collision at 4.56 s), the model in the loop on the right (no collision)",
      },
      {
        src: "/projects/vdrisafe-lidar.webp",
        alt: "The same scene as simulated LiDAR point clouds with 3D boxes around the cars",
        width: 1440,
        height: 900,
        caption: "The same scene in the simulated LiDAR: only objects with enough points on them reach the model",
      },
      {
        src: "/projects/vdrisafe-decisions.webp",
        alt: "Decision chain from sensor to Unity command, and a table of how each road user is prioritised",
        width: 1440,
        height: 900,
        caption: "How the car decides: sensor gate, prediction, candidate manoeuvres tried on the physics model, risk score, command back to Unity",
      },
      {
        src: "/projects/vdrisafe-real-lidar.webp",
        alt: "Table comparing prediction accuracy on simulated LiDAR with real KITTI and nuScenes drives",
        width: 1440,
        height: 900,
        caption: "Sim-to-real check: the predictor replayed on real KITTI and nuScenes drives, next to its simulation scores",
      },
    ],
    links: [{ label: "Live demo", href: "https://demo.vdrisafe.workers.dev/", kind: "live" }],
    linksNote:
      "The team repository is private. Every number here is measured in simulation; VDriSafe is not a driving system and makes no claim about real roads.",
    overview: [
      "The dangerous moments of Vietnamese traffic, a motorbike cutting across, a pedestrian stepping out behind a truck, a car shooting out of a narrow lane, happen every day but are almost absent from public driving datasets, and real crashes cannot be staged to teach a model.",
      "The team built them in simulation instead: 49 scenario families on 21 maps, including an OpenStreetMap map of Hanoi and narrow lanes. Every 0.1 s the loop goes scene → Unity with a 64-beam LiDAR → collision prediction → three warning levels → a planner that tries braking and steering options on a vehicle model → commands back to Unity, so each scene can be replayed with and without the AI.",
      "Team result, in simulation: collision-prediction AUROC 0.850 on the held-out test set (21 episodes) and 0.918 on unseen maps, against 0.730 and 0.791 for the time-to-collision (TTC) baseline.",
    ],
    problem:
      "Every VDriSafe number comes from simulation, so the first question a judge asks is how close the simulated physics and sensors are to reality. Answering it needs reference pieces that are checked against outside data on their own.",
    solution:
      "VN-LiDAR-4D is a validation layer built in parallel with VDriSafe: a NumPy braking engine and a 32-beam LiDAR simulator, each with self-checks against closed-form physics and published measurements, and test rules written down before the runs. It is not wired into VDriSafe's code yet; connecting the two is the next step.",
    contributions: [
      "Built the layer's vehicle physics in NumPy, with Pacejka tyres and ABS: 25/25 self-checks pass against closed-form results and published braking measurements (SAE, NHTSA).",
      "Built a 32-beam LiDAR simulator for the same layer, passing 13/13 self-checks.",
      "Wrote the layer's test rules, with pass/fail thresholds written down before each run.",
      "Wrote the project docs and produced the Demo Day video and slides.",
    ],
    architecture: {
      layers: [
        { name: "Scenarios", nodes: ["49 Vietnamese scenario families", "21 maps, incl. Hanoi from OpenStreetMap", "Weather, density, speed and timing varied per run"] },
        { name: "Simulation (team)", nodes: ["Unity 6", "64-beam LiDAR, 10 Hz", "Vehicle dynamics: Pacejka tyres, ABS, ESC"] },
        { name: "Predict & act (team)", nodes: ["Only objects the LiDAR sees", "Transformer collision predictor", "Three warning levels", "Candidate manoeuvres scored on a vehicle model"] },
        { name: "Validation (my part, alongside)", nodes: ["NumPy braking engine · 25/25", "32-beam LiDAR simulator · 13/13", "Test rules written before each run", "Not wired into VDriSafe yet"] },
      ],
      flows: [
        "closed loop every 0.1 s, Unity and Python in lockstep",
        "same scene replayed with and without the AI",
        "validation layer runs alongside; not wired in yet",
      ],
      notes: [
        "All prediction and avoidance numbers are measured in simulation and labelled as such.",
        "The public demo plays back packaged runs; it does not compute live.",
      ],
    },
    stack: [
      { group: "Validation (mine)", items: ["Python", "NumPy", "Pacejka tyre model", "32-beam LiDAR model"] },
      { group: "Simulation", items: ["Unity 6", "Blender", "OpenStreetMap"] },
      { group: "Models", items: ["Transformer predictor", "TTC baseline"] },
      { group: "Demo", items: ["three.js", "Cloudflare Workers"] },
    ],
    features: [
      { title: "Side-by-side replay", body: "Each scene twice on one timeline: no intervention on the left, the model in control on the right." },
      { title: "Dashcam, 360° and LiDAR", body: "Switch views, jump to the first warning, slow playback down to 0.5×." },
      { title: "Why this manoeuvre", body: "A page that shows each candidate manoeuvre and what its cost is made of." },
      { title: "Only what the sensor sees", body: "Hidden objects never reach the model, and can be shown on demand." },
      { title: "Real LiDAR check", body: "The predictor replayed on real KITTI and nuScenes drives, next to its simulation scores." },
      { title: "Limits stated", body: "Simulation-only numbers, held-out maps, thresholds chosen on validation data." },
    ],
    challenges: [
      {
        title: "A yardstick has to be right first",
        problem: "An independent braking engine is only useful as a reference if its own numbers match outside data.",
        approach:
          "Checked the NumPy engine against closed-form stopping distances and published SAE and NHTSA braking measurements: 25/25 checks pass.",
      },
      {
        title: "A sensor model you can test",
        problem: "A LiDAR simulator is easy to get subtly wrong, and a wrong one makes every comparison built on it meaningless.",
        approach: "Gave the 32-beam simulator its own test suite; all 13 checks pass.",
      },
      {
        title: "Rules before results",
        problem: "With small test sets it is tempting to move the goalposts after seeing the numbers.",
        approach: "Wrote the test rules and thresholds down before each run, so a weak result is reported as weak.",
      },
    ],
  },
  {
    slug: "raredrive",
    index: "02",
    title: "RareDrive AI",
    tagline: "A data engine that finds the rare road scenes worth labelling, explains why, and drafts the labels.",
    summary:
      "A scenario-aware data engine for vulnerable road user (VRU) detection on nuScenes: it ranks unlabeled frames by how rare and hard they are, explains every pick, pre-labels and QCs the chosen batch, and packages it for CVAT. Built solo as a competition entry, with every result measured, tested for label leakage and reported with its statistics.",
    year: "2026",
    status: "Competition entry",
    kind: "ADAS data engineering · AI20K L2→L3 competition",
    role: "Solo — research design, data pipeline, mining engine, experiments, backend and UI",
    focus: "Data-centric AI and honest evaluation",
    tags: ["Python", "PyTorch", "CLIP", "OWLv2", "YOLO", "FastAPI", "React", "three.js", "nuScenes"],
    image: {
      src: "/projects/raredrive-mining.webp",
      alt: "RareDrive Scenario Mining page: a text query, weight sliders and ranked frames with score breakdowns and reasons",
      width: 1440,
      height: 900,
    },
    gallery: [
      {
        src: "/projects/raredrive-mining.webp",
        alt: "Scenario Mining page with ranked frames, coloured score bars and a written reason for each pick",
        width: 1440,
        height: 900,
        caption: "Scenario Mining in unlabeled mode: each frame shows what drove its score and a plain-language reason",
      },
      {
        src: "/projects/raredrive-viewer.webp",
        alt: "Sample viewer with six camera images and a 3D LiDAR point cloud",
        width: 1440,
        height: 820,
        caption: "Sample viewer: six cameras next to the LiDAR point cloud, rendered with react-three-fiber",
      },
      {
        src: "/projects/raredrive-qc.webp",
        alt: "Annotation and QC page with pre-label metrics and a review queue",
        width: 1440,
        height: 1700,
        caption: "Annotation & QC: draft labels from OWLv2 and YOLO, label-free QC flags and an accept / edit / reject queue",
      },
      {
        src: "/projects/raredrive-benchmark.webp",
        alt: "Benchmark page comparing random selection, RareDrive and full data",
        width: 1440,
        height: 1400,
        caption: "Benchmark at a fixed labelling budget: random vs RareDrive vs full data, mean ± std over seeds",
      },
    ],
    links: [],
    linksNote:
      "Source is private while the competition runs. The dataset is nuScenes (© Motional), used under its non-commercial terms and never stored in the repo.",
    overview: [
      "Labelling LiDAR is expensive, and most driving data is boring. RareDrive answers one question: with the same labelling budget, which frames should a team label first if it cares about pedestrians, cyclists and riders close to the car?",
      "The pipeline is Discover → Mine → Explain → Pre-label & QC → Evaluate. It runs on a MacBook Air M4 with the nuScenes mini split; the larger trainval experiments run on a Colab T4 under a protocol written down before the runs.",
    ],
    problem:
      "nuScenes is fully labelled, but the real-world story is unlabeled data. A mining system that quietly reads the ground truth would look great and prove nothing, and a single lucky run would prove nothing either.",
    solution:
      "Two strictly separated modes: unlabeled (images, raw LiDAR, ego pose and pretrained models only) for the actual mining, and oracle (ground truth) only for evaluation. A leakage test runs the unlabeled pipeline with annotations deleted and must produce the same result. Every score is a weighted sum of normalised signals that are stored and shown, and every claim is backed by multi-seed runs and corrected significance tests.",
    contributions: [
      "Designed the mining score from semantic (CLIP text-to-image across six cameras), rarity, spatial (LiDAR clusters shaped like people within a given range, sparse clusters as an occlusion proxy) and temporal (ego speed and braking) signals, each normalised to [0, 1] and explained with a template, not an LLM.",
      "Measured mining without labels on a nuScenes trainval subset: for riders near the car, Precision@20 was 35% vs 30% for CLIP alone and 4% for random. It beat random on 3 of 5 scenario tags after Benjamini–Hochberg correction; only the rider tag also holds under Holm.",
      "Ran a fixed-budget detector benchmark (85 trainval scenes, 20% of frames, 3 seeds): RareDrive reached 0.666 ± 0.009 near-VRU recall vs 0.646 ± 0.020 for random, recovering about 41% of the gap to full data. I report it as a trend (p = 0.21), and the earlier null result on mini as a null result.",
      "Built pre-label and label-free QC: OWLv2 open-vocabulary drafts reach 45.6% label acceptance (vs 38.7% for COCO YOLO), with an estimated 32–50% time saving stated as an estimate with its assumptions, plus a timing study page to replace the estimate with measurements.",
      "Shipped a labelling hand-off: `raredrive release` writes a CVAT-ready COCO draft, a review order, QC flags, an auto-generated datasheet and label spec, provenance and SHA-256 checksums. A round trip through CVAT matched 390/390 images and 709/709 boxes.",
      "Built the tooling around it: a Typer CLI (doctor, index, embed, mine, prelabel, qc, benchmark, release, verify), a FastAPI backend, a React + Vite dashboard with a 3D LiDAR viewer, and 98 backend tests including the leakage tests.",
    ],
    architecture: {
      layers: [
        { name: "Data", nodes: ["nuScenes adapter (lazy loading)", "SQLite index", "Parquet / npz feature cache"] },
        { name: "Mining", nodes: ["CLIP embeddings", "LiDAR VRU candidates", "Weighted score + reasons", "Diversity (no near-duplicate frames)"] },
        { name: "Label ops", nodes: ["OWLv2 / YOLO pre-label", "Label-free QC", "Review queue", "Release package for CVAT"] },
        { name: "Evaluation", nodes: ["Precision@K vs random / oracle", "Fixed-budget benchmark on Colab", "Welch, BH and Holm statistics"] },
      ],
      flows: [
        "unlabeled mode never reads annotations",
        "oracle mode only for evaluation",
        "selected batch → COCO draft → CVAT",
        "Colab results imported back to the Mac",
      ],
      notes: [
        "Every API response and page is stamped with the mode that produced it.",
        "Results are claims about a nuScenes benchmark with an AEB-oriented metric, not about real-world AEB safety.",
      ],
    },
    stack: [
      { group: "ML & data", items: ["PyTorch (MPS)", "open_clip", "OWLv2", "Ultralytics YOLO", "nuscenes-devkit", "NumPy", "pandas / pyarrow"] },
      { group: "Backend", items: ["Python 3.12", "FastAPI", "Pydantic v2", "Typer CLI", "SQLite"] },
      { group: "Frontend", items: ["React", "TypeScript", "Vite", "Tailwind", "react-three-fiber", "Recharts"] },
      { group: "Experiments", items: ["Google Colab T4", "Pre-registered protocol", "pytest (98 tests)"] },
    ],
    features: [
      { title: "Search by sentence", body: "Type a scene in English or Vietnamese, pick a preset, tune the weights, get ranked frames." },
      { title: "Explained picks", body: "Each frame shows its score breakdown and a written reason: cluster distance, point count, matching camera." },
      { title: "Two honest modes", body: "Unlabeled for mining, oracle for evaluation, with a leakage test that deletes the annotations." },
      { title: "3D viewer", body: "Six cameras and the LiDAR point cloud side by side, streamed as binary buffers." },
      { title: "Pre-label & QC", body: "Open-vocabulary drafts, label-free QC flags and a review queue." },
      { title: "Ready for CVAT", body: "A release package with checksums and a verifier for the receiving team." },
    ],
    challenges: [
      {
        title: "Mining without peeking",
        problem: "The fastest way to a great Precision@K is to let a ground-truth field leak into a feature.",
        approach:
          "The unlabeled adapter returns no annotations at all, and a test reruns the pipeline on a copy with annotations removed; the ranking must not change.",
      },
      {
        title: "A benchmark too small to tell",
        problem:
          "On nuScenes mini every strategy, even full data and the oracle, scored the same recall, so the benchmark could not separate anything.",
        approach:
          "Reported the null result, then moved to an 85-scene trainval subset where full data clearly beats random, fixed the protocol in advance and ran three seeds per strategy on Colab.",
      },
      {
        title: "Numbers a judge can attack",
        problem: "Five scenario tags tested at once make a single p < 0.05 easy to find by chance.",
        approach:
          "Applied Benjamini–Hochberg and Holm corrections, wrote down which results survive each, and kept the thresholds for the tags fixed before any mining run.",
      },
    ],
  },
  {
    slug: "cvat-autolabel",
    index: "03",
    title: "CVAT Auto-Label Gateway",
    tagline: "Gives a local CVAT server real AI models, 2D and LiDAR, without the serverless stack it normally needs.",
    summary:
      "A small gateway that speaks the API CVAT expects from its serverless (nuclio) functions and runs the models on a Mac's GPU instead. CVAT sees it as real models: whole-task automatic annotation, per-frame detectors, click-to-mask interactors, and 3D cuboids for LiDAR tasks from a CenterPoint detector ported to plain PyTorch.",
    year: "2026",
    status: "Personal tool",
    kind: "AI infrastructure for data labelling · Personal tool",
    role: "Solo — API design, model integration, LiDAR pipeline, evaluation",
    focus: "Bringing models into a labelling workflow",
    tags: ["Python", "PyTorch", "YOLO26", "YOLOE", "SAM 2", "CenterPoint", "CVAT", "LiDAR"],
    image: {
      src: "/projects/cvat-autolabel-modes.webp",
      alt: "The same street photo labelled three ways: boxes, polygons and pose skeletons",
      width: 1440,
      height: 900,
    },
    gallery: [
      {
        src: "/projects/cvat-autolabel-modes.webp",
        alt: "Boxes, polygons and skeletons drawn on the same image",
        width: 1440,
        height: 900,
        caption: "Each CVAT label gets output of its own type: rectangle → box, polygon → outline (YOLO + MobileSAM), skeleton → 17 COCO keypoints",
      },
      {
        src: "/projects/cvat-autolabel-traffic.webp",
        alt: "Grid of traffic camera frames with vehicle boxes and day/night and road-condition tags",
        width: 1440,
        height: 675,
        caption: "A per-task model generated from the task's own labels: Vietnamese class names, plus CLIP scene tags (day / night, wet road)",
      },
    ],
    links: [],
    linksNote: "A local tool for my own CVAT setup; the source is not published.",
    overview: [
      "CVAT only shows models in its Models page when it runs them on nuclio, a serverless platform that is heavy to run on a laptop and has no access to Apple's GPU. That meant a local CVAT had no AI assistance at all.",
      "The gateway imitates the small part of the nuclio API that CVAT calls, so CVAT treats it as a set of real functions, and runs the models natively on the Mac with Metal (MPS).",
    ],
    problem:
      "Labelling teams need pre-labels in the tool they already use, in the exact shape each label expects (boxes, polygons, masks, keypoints, tags, 3D cuboids), and they need to know how far to trust them.",
    solution:
      "A gateway on port 8070 that lists functions and handles invocations, loads models lazily (at most three in memory), maps each CVAT label to the right output type, and can generate a dedicated model for a task from its label list. For LiDAR tasks it writes cuboids frame by frame or as tracks with keyframes only, so CVAT interpolates between them.",
    contributions: [
      "Implemented the nuclio-compatible endpoints CVAT uses for automatic annotation, detectors and interactors (MobileSAM and SAM 2.1 for click-to-mask).",
      "Made output follow the label type: rectangles, polygons and masks (YOLO boxes refined by SAM), ellipses, points, skeletons and image tags (CLIP zero-shot).",
      "Added per-task models: labels in any language, including Vietnamese, become open-vocabulary prompts for YOLOE, or a custom-trained YOLO26 checkpoint.",
      "Ported CenterPoint-PointPillars inference to plain PyTorch with the official mmdet3d weights, so it runs without mmdet3d: on 162 nuScenes val frames (1 sweep, centre match ≤ 2 m), 93% precision and 72% recall at 0.5 confidence and 0.11 s per frame on MPS, vs 64% / 52% for my geometric baseline; in tracking mode MOTA 59% vs 29%.",
      "Built LiDAR tracking for CVAT: ego-motion from BEV image correlation (CVAT stores no pose), a constant-velocity tracker, gap filling and keyframe reduction that matches how CVAT interpolates. In one real CVAT task (scene-0553, 41 frames) it wrote 23 tracks in 11 s, MOTA 55%.",
      "Measured before trusting: a gold-set calibration command, threshold sweeps per model (YOLOE and SAM 3 have very different confidence scales), and a QC report with links to the exact frame.",
    ],
    architecture: {
      layers: [
        { name: "CVAT", nodes: ["Models page", "Automatic annotation", "AI Tools: detectors, interactors"] },
        { name: "Gateway", nodes: ["GET /api/functions", "POST /api/function_invocations", "Label → output type mapping", "Control page :8070"] },
        { name: "Models", nodes: ["YOLO26 / YOLOE / YOLO-pose", "MobileSAM / SAM 2.1 / SAM 3", "CLIP tags", "CenterPoint (LiDAR)"] },
        { name: "Ops", nodes: ["Lazy loading, max 3 in RAM", "Gold-set calibration", "LiDAR QC report", "launchd agent"] },
      ],
      flows: [
        "CVAT (Docker) → host.docker.internal:8070",
        "frames in, typed shapes out",
        "tracks written back over CVAT REST",
      ],
      notes: [
        "Read-only by default when evaluating against a team's gold job.",
        "Confidence thresholds are chosen per model on a gold set, never copied between models.",
      ],
    },
    stack: [
      { group: "Models", items: ["Ultralytics YOLO26 / YOLOE", "SAM 2.1 / MobileSAM / SAM 3", "OpenAI CLIP", "CenterPoint-PointPillars"] },
      { group: "Runtime", items: ["Python", "PyTorch (MPS / CPU)", "NumPy", "OpenCV"] },
      { group: "Integration", items: ["CVAT 2.7x REST API", "nuclio function API", "Docker networking", "macOS launchd"] },
    ],
    features: [
      { title: "Models in CVAT", body: "Automatic annotation for a whole task, detectors per frame, click-to-mask interactors." },
      { title: "Right shape per label", body: "Boxes, polygons, masks, keypoints and tags, each where CVAT expects it." },
      { title: "Any label, any language", body: "Open-vocabulary prompts generated from the task's own labels." },
      { title: "LiDAR cuboids", body: "Per-frame shapes or keyframe tracks from CenterPoint, with heading and size cleaned up." },
    ],
    challenges: [
      {
        title: "CVAT knows nothing about motion",
        problem: "Tracking cuboids across frames needs the car's own motion, but CVAT stores only the point clouds.",
        approach:
          "Estimated ego-motion by matching bird's-eye-view images with FFT correlation, then compensated it inside a constant-velocity tracker.",
      },
      {
        title: "A detector without its framework",
        problem: "CenterPoint normally needs mmdet3d and CUDA, neither of which runs on a Mac.",
        approach:
          "Re-implemented pillar encoding, backbone, heads and circle-NMS decoding in plain PyTorch and NumPy, then checked boxes and headings against ground truth (92% of cars within 22° yaw).",
      },
    ],
  },
  {
    slug: "labelgate",
    index: "04",
    title: "labelgate",
    tagline: "Checks a delivery of driving-data labels, 2D and LiDAR, and ends with RELEASE, HOLD or REWORK. Underneath, a crash-safe queue runs deliveries in batches.",
    summary:
      "An open-source (MIT) Python tool for teams that receive labels from annotation vendors. It reads CVAT or a common export, runs rule checks on boxes, tracks and LiDAR cuboids, scores annotators against a gold set, and turns a reviewed sample into a verdict for the whole lot, with confidence bounds and an evidence file. The core needs only NumPy. Around it sits a processing layer: a durable job queue on SQLite and a pool of worker processes, both benchmarked and crash-tested on nuScenes data.",
    year: "2026",
    status: "Source available",
    kind: "Label QC and its processing layer · Open source (MIT)",
    role: "Design, checks, statistics, queue, benchmarks and docs",
    focus: "Making label acceptance measurable, then running it in batches",
    tags: ["Python", "NumPy", "SQLite (WAL)", "multiprocessing", "Prometheus", "CVAT", "LiDAR", "GitHub Actions"],
    image: {
      src: "/projects/labelgate-review-queue.webp",
      alt: "labelgate 3D QC report: summary tiles, a ranked review queue of flagged cuboids, and a bird's-eye view of the selected flag",
      width: 1440,
      height: 900,
    },
    gallery: [
      {
        src: "/projects/labelgate-review-queue.webp",
        alt: "3D QC report with a ranked review queue and a bird's-eye view of a flagged pair of overlapping boxes",
        width: 1440,
        height: 900,
        caption: "3D QC report from the built-in demo (synthetic LiDAR scene with injected errors): flags ranked into one review queue, each with a bird's-eye view and keyboard review",
      },
      {
        src: "/projects/labelgate-demo-overview.webp",
        alt: "Demo overview: QC and gold-set results for 2D and 3D, and the lot-acceptance verdict",
        width: 1440,
        height: 900,
        caption: "The demo end to end on synthetic data: rules, gold-set scoring, then lot acceptance. Here the bounds say REWORK: even the optimistic error rate is above the 2% target",
      },
    ],
    links: [
      { label: "GitHub", href: "https://github.com/tinhne/labelgate", kind: "github" },
      { label: "Infra write-up", href: "https://github.com/tinhne/labelgate/blob/main/docs/INFRA.md", kind: "github" },
      { label: "Benchmarks", href: "https://github.com/tinhne/labelgate/blob/main/docs/BENCHMARK.md", kind: "github" },
    ],
    linksNote: "Pre-release: install from the repository (not on PyPI). Some report text is still in Vietnamese.",
    overview: [
      "Annotation vendors deliver hundreds of scenes at a time, and the team that receives them has to decide whether to accept. Checking every label by hand is too slow; looking at a few frames gives no number to stand behind.",
      "labelgate runs rule checks on every label, ranks what it flags into one review queue, and turns a reviewed random sample into a statistical verdict for the lot. Models are optional plugins that only write a predictions file, so the core stays NumPy-only and runs on-prem.",
      "A real delivery is many scenes, so the second half of the project is the layer that runs them: how throughput scales with worker processes, and what happens to a delivery when a worker dies halfway.",
    ],
    problem:
      "A QC team needs three answers for each delivery: which labels to look at first, how wrong the lot is with a stated confidence, and whether the batch run that produced those answers can be trusted when processes crash.",
    solution:
      "Checks and gold-set scoring produce findings. Acceptance sampling (with AQL 1% and LQ 5%, a single plan of n = 132, c = 3) and Clopper–Pearson or Wilson bounds turn a reviewed sample into RELEASE, HOLD or REWORK with an evidence file. A durable SQLite job queue feeds a pool of worker processes and publishes each result once, even under crashes.",
    contributions: [
      "LiDAR cuboid checks: size priors, fit to the point cloud (ghost, floating, sunken, cut and loose boxes), L-shape yaw, and world-frame track checks (jumps, jitter, heading flips, size or class switches). Ego motion is estimated from the LiDAR when a delivery has no poses.",
      "2D checks for boxes, tracks, polygons, masks, polylines and skeletons, and gold-set scoring with precision / recall / F1 per class and track identity (IDF1, ID switches).",
      "Readers for CVAT (REST, read-only), Datumaro, COCO, YOLO, KITTI, nuScenes and ASAM OpenLABEL; label versions stored as snapshots and diffed.",
      "Lot acceptance: sampling plans with exact binomial or hypergeometric risks, Clopper–Pearson or Wilson bounds, and a release gate that also lists what it could not measure.",
      "A durable job queue on the standard library: SQLite in WAL mode with BEGIN IMMEDIATE for every state change, leases renewed by a heartbeat, a fencing token per claim, idempotency keys, back-off retries with jitter, dead letters, a supervisor that restarts crashed workers, and Prometheus /metrics computed from the tables.",
      "Crash tests published with their costs: kill -9 of a busy worker every 4 s over 60 real-format deliveries, a frozen worker, a killed supervisor. No job lost, no wrong result published, every result published once.",
      "CI on GitHub Actions (Ubuntu, Python 3.10 and 3.12): 267 tests, 266 passing and 1 skipped.",
    ],
    architecture: {
      layers: [
        { name: "Input", nodes: ["CVAT REST (read-only)", "CVAT webhooks", "COCO / YOLO / KITTI", "nuScenes / OpenLABEL"] },
        { name: "Queue", nodes: ["submit + idempotency key", "SQLite (WAL) job table", "lease + heartbeat", "fencing token per claim"] },
        { name: "Workers", nodes: ["Supervisor", "N processes, BLAS threads = 1", "qc3d / qc2d / gold", "Detector plugin (optional)"] },
        { name: "Decision", nodes: ["Review queue", "Sample + estimate", "RELEASE / HOLD / REWORK", "Evidence file (HTML + JSON)"] },
      ],
      flows: [
        "delivery → submit → queued job",
        "claim → run into a temp folder → rename on commit",
        "reviewed sample → bounds → verdict",
      ],
      notes: [
        "At-least-once execution, one published result per job; a re-run publishes the same findings.",
        "One host: SQLite must sit on a local disk. Several machines would need a server database behind the same interface.",
      ],
    },
    stack: [
      { group: "Core", items: ["Python 3.10+", "NumPy", "optional SciPy / Pillow / PyYAML"] },
      { group: "Processing layer", items: ["SQLite (WAL)", "multiprocessing", "http.server", "Prometheus text format"] },
      { group: "Integration", items: ["CVAT REST API and webhooks", "GitHub Actions"] },
    ],
    features: [
      { title: "One decision per lot", body: "RELEASE, HOLD or REWORK, with the bound behind it and a list of what was not measured." },
      { title: "One review queue", body: "Flags ranked by likelihood × severity ÷ fix effort; a wrong keyframe is one row, not one per interpolated frame." },
      { title: "Team review server", body: "Lots, reviewers and double review on the same release gate as the CLI, standard library only." },
      { title: "Crash-safe batches", body: "Leases, fencing and dead letters, with the crash tests and their costs in the write-up." },
    ],
    challenges: [
      {
        title: "Threads that fought each other",
        problem:
          "With numpy 1.26 and its OpenBLAS build on macOS, one process kept 9.5 cores busy for work that needs one. 4 or 10 worker processes on 10 cores lost 77–100× of their throughput (one run, stopped at 3× the baseline time).",
        approach:
          "Pinned BLAS threads to 1 in every worker. On an M4 MacBook Air with input in the page cache, 10 workers then gave 5.25× the throughput of one (3 repeats, median), with identical findings in every configuration. The cost: each job took 1.9× longer (p50 1.49 → 2.82 s) and reserved vCPU-seconds per 1,000 frames doubled (39 → 80).",
      },
      {
        title: "A worker that comes back too late",
        problem: "A frozen worker can wake up after another worker has taken over its job and try to publish its old result.",
        approach:
          "Every claim gets a new random token, and renew, complete and fail are accepted only with the current token, checked in the same transaction. Test: a worker stopped with SIGSTOP for 13 s; another finished the job, and the first one's result was refused. All 8 jobs of the run were published once.",
      },
      {
        title: "Safety that costs healthy jobs",
        problem:
          "A job that crashes its own worker must not loop forever, so attempts are counted when a job is claimed. Under a kill -9 every 4 s, far beyond any real failure rate, that also used up the 3 attempts of 5 healthy deliveries out of 60.",
        approach:
          "They wait as dead letters with the reason, and the storm shows on /metrics. One requeue finished them, and all 60 matched the reference findings. Counting worker deaths apart from job failures is planned.",
      },
      {
        title: "What the queue costs is not settled",
        problem:
          "The queue's own bookkeeping is about 4 ms per job, but 2 of 3 runs at 4 workers were about 25% slower end to end than a plain process pool, and the cause is not yet found.",
        approach: "Published as an open question in the write-up instead of quoting only the 4 ms. Finding it is the first item of the next phase.",
      },
      {
        title: "Results that stayed negative",
        problem:
          "On the published labels of 4 nuScenes val scenes, the rules-only queue surfaced no error that a blind reviewer could confirm (reviewed by a model from rendered images, not by people).",
        approach:
          "Kept as a negative result. Two fixes found on the train scenes cut that queue 8× (1,192 → 144 rows) while it still flagged 90% of 280 injected errors. On a Udacity 2D set, which has more real errors, 16 of the top 20 rows were real errors (rules plus a detector plugin, same model review).",
      },
    ],
  },
  {
    slug: "goi",
    index: "06",
    title: "Gói",
    tagline: "Gift a month of ChatGPT, Spotify or Canva with a link that opens like a 3D gift box.",
    summary:
      "A gifting product for digital subscriptions in Vietnam. The sender picks a gift, wrapping, occasion and message and pays by bank QR; the recipient presses and holds to tear the paper, the lid pops with light and confetti, and only then chooses how to receive the gift. The sender never sees the recipient's account details.",
    year: "2026",
    status: "Live demo",
    kind: "Consumer web product · Personal project",
    role: "Solo — product, 3D interaction, payments, operations",
    focus: "Delight in the front, reliability in the back",
    tags: ["Next.js 16", "React 19", "three.js", "React Three Fiber", "payOS / VietQR", "SQLite", "Docker"],
    image: {
      src: "/projects/goi-landing.webp",
      alt: "Gói landing page with a large headline and a 3D orange gift box with a white ribbon",
      width: 1600,
      height: 1000,
    },
    gallery: [
      {
        src: "/projects/goi-landing.webp",
        alt: "Landing page with the 3D gift box",
        width: 1600,
        height: 1000,
        caption: "Landing page: the gift box is built entirely in code, no downloaded 3D models",
      },
      {
        src: "/projects/goi-occasions.webp",
        alt: "Occasion picker with themed boxes for birthdays, Tet, Valentine's and graduation",
        width: 1600,
        height: 1000,
        caption: "Every occasion changes the box, the light and what flies out when it opens",
      },
      {
        src: "/projects/goi-open-burst.webp",
        alt: "Phone screen at the moment the box opens with confetti",
        width: 554,
        height: 1200,
        caption: "Press and hold: the box shakes harder as you hold, then the lid pops",
      },
      {
        src: "/projects/goi-revealed.webp",
        alt: "Gift card and message revealed after opening",
        width: 554,
        height: 1200,
        caption: "The gift card and message; only now does the recipient choose how to receive it",
      },
    ],
    links: [
      { label: "Live demo", href: "https://goi-omega.vercel.app", kind: "live" },
      { label: "Showcase repo", href: "https://github.com/tinhne/goi-showcase", kind: "github" },
    ],
    linksNote:
      "The public demo runs in showcase mode: simulated payment, no stored data, no emails. The production source is private.",
    overview: [
      "People want to gift things others actually use every day, like a month of an AI assistant or music. Today that means asking for a bank account (no surprise left) or buying on someone's behalf (you need their email, and many services have no gift cards in Vietnam).",
      "Gói wraps a digital subscription as a 3D gift box sent by link or code, and keeps the surprise until the moment of opening.",
    ],
    problem:
      "A gift link is shared in chat apps, so the preview must never reveal the gift; payments arrive by bank transfer, sometimes late or with the wrong amount; and the sender must never learn the recipient's private details.",
    solution:
      "Random ~131-bit gift links and rate-limited codes, Open Graph images that show only the box, a scheduled-open mode where the server sends nothing revealing before the time, and payOS webhooks verified with HMAC, checked for the exact amount and processed exactly once, with an email outbox that retries on failure.",
    contributions: [
      "Built the 3D box in React Three Fiber: textured paper, satin ribbon, glowing inside, bloom, instanced confetti and fireworks, a press-and-hold interaction with synthesized sound and haptics, and a CSS 3D fallback for devices without WebGL.",
      "Designed occasion themes (birthday, Tet, Valentine's, graduation, Teachers' Day and more), each with its own atmosphere and opening effect.",
      "Implemented payments with VietQR through payOS: signed webhooks, amount checks, idempotent handling, auto-cancel of stale orders and recording of late payments.",
      "Built transactional email with Resend behind an outbox, a live sender page that notifies when the box is opened, and an operations console for fulfilment, refunds, search and CSV reconciliation.",
      "Hardened privacy and security: escaped user content in emails, CSV formula-injection protection, HMAC-signed admin cookies with Origin checks, and a payment gateway that only ever sees the order id.",
    ],
    architecture: {
      layers: [
        { name: "Experience", nodes: ["Next.js App Router", "React Three Fiber scene", "Occasion themes", "Reduced-motion fallback"] },
        { name: "Commerce", nodes: ["Gift and order model", "payOS VietQR webhooks", "Scheduled opening"] },
        { name: "Operations", nodes: ["Email outbox (Resend)", "Ops console", "CSV reconciliation"] },
        { name: "Data", nodes: ["SQLite with versioned migrations", "Docker + backups"] },
      ],
      flows: [
        "pay by QR → signed webhook → order paid once",
        "open → notify sender → recipient chooses how to receive",
      ],
      notes: [
        "Showcase mode on Vercel keeps the gift inside the link and stores nothing.",
        "Pricing model: 8% + 5,000 VND per gift.",
      ],
    },
    stack: [
      { group: "Web", items: ["Next.js 16", "React 19", "TypeScript", "Tailwind CSS 4"] },
      { group: "3D & motion", items: ["three.js", "React Three Fiber", "drei", "postprocessing", "Motion", "Lenis"] },
      { group: "Backend", items: ["SQLite (node:sqlite)", "payOS (VietQR)", "Resend", "Docker"] },
    ],
    features: [
      { title: "Press to open", body: "A 3D box that shakes as you hold, then bursts open with light and confetti." },
      { title: "Surprise kept", body: "Link previews and scheduled gifts never reveal what is inside." },
      { title: "Recipient chooses", body: "Gift code, help with sign-up, or cash, picked only after opening." },
      { title: "Run like a shop", body: "Verified payments, email outbox, ops console, refunds and reconciliation." },
    ],
    challenges: [
      {
        title: "Bank transfers are messy",
        problem: "Payments can arrive twice, late, or with the wrong amount, and webhooks can be forged.",
        approach:
          "HMAC-SHA256 signature checks, exact-amount matching, idempotent processing, auto-cancel for stale orders and a path for late money.",
      },
      {
        title: "Smooth 3D on cheap phones",
        problem: "Bloom, confetti and fireworks can drop frames on mid-range Android phones.",
        approach:
          "Instanced particles, effects scaled to the device, a CSS 3D fallback without WebGL, and respect for reduced-motion settings.",
      },
    ],
  },
  {
    slug: "retailops-intelligence",
    index: "07",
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
      "Built the Next.js app (overview, exception inbox and investigation, orders, inventory, imports, copilot, admin) and an AI copilot with a deterministic fallback, so it works without an LLM key; free-tier Gemini or any OpenAI-compatible model can be plugged in, but live model calls are not verified yet: the copilot evals ran on the deterministic provider.",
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
    index: "05",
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
    links: [{ label: "Website", href: "https://taitho-web.vercel.app", kind: "live" }],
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
    index: "08",
    title: "Meet.AI",
    tagline: "Video meetings where an AI agent joins the call, then writes the notes.",
    summary:
      "A full-stack SaaS where users create AI agents, meet with them over video, and get a transcript, a structured summary and a chat that remembers the meeting.",
    year: "2025",
    status: "Live demo",
    kind: "Full-stack SaaS · Personal project",
    // CONFIRM (TODO for Tinh): the meetai README says the base was built by
    // working through a chapter-based Next.js SaaS course (commits 01–28) and
    // then extended. Choose the wording for that here; nothing is invented.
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
      "When the call ends, the recording and transcript are processed in the background into a markdown summary with timestamped notes. Afterwards the user can ask the meeting questions: Ask AI streams an answer built from the summary, the transcript and the agent's instructions.",
    ],
    problem:
      "Meeting notes are tedious and inconsistent, and context disappears once the call ends. Building a fix means coordinating real-time video, slow and bursty AI work, and paid tiers — without making the app feel slow.",
    solution:
      "Treat each call as a stream of events. Stream webhooks drive the meeting lifecycle, heavy AI work runs as retryable Inngest steps outside the request path, and every result lands back in Postgres where typed tRPC procedures serve it to the UI.",
    contributions: [
      "Modelled users, agents and meetings in a Drizzle schema on Neon Postgres, with typed tRPC routers per module (agents, meetings, billing).",
      "Wired Stream webhooks into the meeting lifecycle: session start connects the agent through OpenAI Realtime; session end, transcription-ready and recording-ready events update the meeting.",
      "Built the Inngest pipeline that fetches the transcript, resolves each speaker to a user or an agent, and summarizes it with Gemini Flash through the @google/genai SDK.",
      "Implemented Ask AI after the meeting: a streaming route that answers with Gemini from the stored summary, the transcript and the agent's instructions.",
      "Set up Better Auth (email/password, Google, GitHub) and Polar subscriptions; the Free plan allows one agent, plus five meetings, 60 minutes of recording and 10 minutes of AI voice a month.",
      "Deployed on Vercel.",
    ],
    architecture: {
      layers: [
        { name: "Client", nodes: ["Next.js 15 App Router", "TanStack Query", "Stream Video SDK"] },
        { name: "API", nodes: ["tRPC routers", "Better Auth routes", "Webhook handler", "Ask AI streaming route"] },
        { name: "Async", nodes: ["Inngest: meetings/processing"] },
        { name: "AI", nodes: ["Gemini Flash · summaries, Ask AI", "OpenAI Realtime · in-call voice only"] },
        { name: "Data & services", nodes: ["Neon Postgres + Drizzle", "Polar billing", "Stream"] },
      ],
      flows: [
        "typed queries & mutations",
        "events from webhooks & procedures",
        "model calls per step",
        "results persisted",
      ],
      notes: [
        "Meeting processing never runs inside a request: webhooks only record state and emit events.",
        "Each Inngest step (parse transcript and speakers → summarize → complete → notify) retries independently.",
      ],
    },
    stack: [
      { group: "Frontend", items: ["Next.js 15.5", "React", "TypeScript", "Tailwind CSS 4", "Radix UI", "nuqs"] },
      { group: "API & auth", items: ["tRPC", "TanStack Query", "Zod", "Better Auth"] },
      { group: "Data", items: ["Neon (serverless Postgres)", "Drizzle ORM"] },
      { group: "AI & jobs", items: ["Gemini Flash (@google/genai)", "OpenAI Realtime (via Stream, voice only)", "Inngest"] },
      { group: "Platform", items: ["Stream Video", "Polar", "Vercel"] },
    ],
    features: [
      { title: "Custom agents", body: "Create agents with their own instructions and generated avatars." },
      { title: "AI in the call", body: "The agent joins the video call as a participant through OpenAI Realtime." },
      { title: "Automatic summaries", body: "Transcripts become markdown overviews with timestamped notes." },
      { title: "Recording & transcript", body: "Each meeting keeps its recording and a searchable transcript." },
      { title: "Ask the meeting", body: "Ask AI after the call; the answer streams in, built from the summary and the transcript." },
      { title: "Plans & limits", body: "Free plan: one agent, plus five meetings, 60 minutes of recording and 10 minutes of AI voice a month; upgrades via Polar." },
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
    index: "09",
    title: "Book Review Platform",
    tagline: "A Spring Boot API with JWT auth, roles and a React client.",
    summary:
      "Readers browse and search a catalogue, write reviews and like others'; admins manage books and categories through the API. Backend-first, with a typed React client.",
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
      "A book catalogue with categories, search and reviews. Anyone can browse; signed-in readers write, edit and like reviews; admins manage the catalogue's books and categories through admin-only API endpoints.",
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
    index: "10",
    title: "Vehicle Telemetry System",
    tagline: "10 Hz sensor streaming to an Android Automotive dashboard.",
    summary:
      "A Java Spring Boot backend simulates one vehicle's sensors (SensorSimulatorService), streams the readings over WebSocket to a Kotlin Android Automotive app, raises threshold warnings, and stores readings in PostgreSQL behind a REST API.",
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
      "A telemetry pipeline built the way an in-car system would need it: a backend that simulates one vehicle's sensor readings ten times a second, evaluates warnings, persists them, and an Android Automotive app that renders the stream live. The data is simulated; there is no real vehicle.",
      "The whole backend starts with one docker compose command; the Android app connects from the emulator and shows live gauges and warnings.",
    ],
    problem:
      "Broadcasting at 10 Hz is easy; writing every frame to the database is not — that's 864,000 rows per vehicle per day. Warnings that flicker around a threshold can flood the client, and in-car connectivity is unreliable.",
    solution:
      "Decouple the live stream from storage: every tick is broadcast over STOMP, but only every tenth is persisted, asynchronously, on a bounded thread pool. Warnings have a cooldown, and the Android client reconnects with exponential backoff.",
    contributions: [
      "Built the Java 21 Spring Boot backend: a scheduled sensor simulator for one vehicle (SensorSimulatorService), STOMP broker topics for telemetry and warnings, and REST endpoints for history, latest and stats.",
      "Throttled persistence to 1 Hz with @Async on a ThreadPoolTaskExecutor (4–8 threads, queue of 500) so database I/O never blocks the tick.",
      "Wrote a warning engine with configurable thresholds for speed, RPM, fuel, engine temperature, battery voltage and tire pressure, plus a 10-second cooldown per warning type.",
      "Indexed (vehicle_id, recorded_at DESC) for fast history queries and added retention cleanup.",
      "Built the Android Automotive client in Kotlin: foreground service, OkHttp WebSocket with backoff and jitter, Hilt, MVVM and a Jetpack Compose dashboard.",
      "Containerized backend and Postgres with Docker Compose; health checks through Spring Boot Actuator.",
    ],
    architecture: {
      layers: [
        { name: "Producer", nodes: ["Sensor simulator · @Scheduled 100 ms", "WarningService · thresholds"] },
        { name: "Transport", nodes: ["STOMP broker", "/topic/telemetry", "/topic/warnings"] },
        { name: "Persistence", nodes: ["@Async · ThreadPoolTaskExecutor", "Spring Data JPA", "PostgreSQL 15"] },
        { name: "API & ops", nodes: ["REST /api/telemetry", "Actuator health", "Docker Compose"] },
        { name: "Client", nodes: ["AAOS foreground service", "OkHttp WebSocket", "Compose UI"] },
      ],
      flows: [
        "every tick (10 Hz)",
        "every 10th tick (1 Hz), async",
        "history, latest, stats",
        "live frames over STOMP",
      ],
      notes: [
        "Scheduling uses fixedDelay, not fixedRate, so a slow tick can't create a backlog.",
        "Persisting at 1 Hz cuts writes from 864k to 86.4k rows per vehicle per day.",
      ],
    },
    stack: [
      { group: "Backend", items: ["Java 21", "Spring Boot 3.3", "Spring WebSocket (STOMP)", "Spring Data JPA", "Spring Security", "Actuator"] },
      { group: "Data & infra", items: ["PostgreSQL 15", "Gradle", "Docker Compose"] },
      { group: "Android", items: ["Kotlin", "Jetpack Compose", "Hilt", "OkHttp", "Android Automotive OS"] },
      { group: "Testing", items: ["JUnit (WarningService)", "ViewModel unit tests"] },
    ],
    features: [
      { title: "10 Hz live stream", body: "Speed, RPM, fuel, temperature, battery and tire data over STOMP." },
      { title: "Threshold warnings", body: "Configurable limits with WARNING and CRITICAL severities." },
      { title: "Storm protection", body: "Per-type cooldown stops the same warning re-firing for 10 seconds." },
      { title: "History API", body: "Backend endpoints for paginated history, the latest reading and aggregate stats (the app itself shows the live stream only)." },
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

/** Featured projects in display order (by `index`). */
export const projects: Project[] = [...projectList].sort((a, b) =>
  a.index.localeCompare(b.index),
);

export type ArchiveProject = {
  year: string;
  title: string;
  description: string;
  stack: string[];
  links: { label: string; href: string }[];
};

export const archive: ArchiveProject[] = [
  {
    year: "2026",
    title: "L2 Data Foundation study notebook",
    description:
      "A single offline HTML page for a 20-day data-labelling course: summaries, 700+ quiz questions with explanations, flashcards, timed mock exams and spaced repetition. Built from Markdown with checks that block lost content and private data.",
    stack: ["Python", "HTML", "JavaScript", "Node test runner"],
    links: [],
  },
  {
    year: "2025",
    title: "Devhelp — Mezon developer bot",
    description:
      "Bot for saving commands, logging bugs by severity and linking fixes, with case-insensitive keyword search and soft delete. Built for the Mezon Bot Challenge.",
    stack: ["NestJS", "TypeScript", "PostgreSQL", "TypeORM", "Mezon SDK"],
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
      "Team capstone: a symptom chatbot whose FastAPI service ranks likely diseases with an XGBoost model, behind a Spring Boot API with JWT auth, and hands unconfident cases to a doctor. An academic prototype: the model is trained on synthetic data (50,000 generated records, 43 diseases) and has no published evaluation.",
    stack: ["Python", "XGBoost", "Pandas", "FastAPI", "Spring Boot"],
    links: [{ label: "GitHub", href: "https://github.com/tinhne/capstons2" }],
  },
  {
    year: "2025",
    title: "Blog API",
    description:
      "Blog backend with JWT access and refresh tokens and a draft-to-publish post workflow, split per module into route → controller → service layers.",
    stack: ["Node.js", "Fastify", "TypeScript", "Prisma", "PostgreSQL"],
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
        detail: "Gemini Flash (@google/genai) writes structured meeting summaries in an Inngest job and streams Ask AI answers.",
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
        detail: "Meeting processing runs as retryable job steps, outside the request path.",
        evidence: "project",
        refs: ["meet-ai"],
      },
      {
        name: "Data-centric AI",
        detail: "Ranking unlabeled driving frames by rarity and difficulty, with leakage tests and corrected statistics.",
        evidence: "project",
        refs: ["raredrive"],
      },
      {
        name: "Models inside labelling tools",
        detail: "YOLO, SAM, CLIP and a LiDAR detector served to CVAT as pre-labels, calibrated on a gold set.",
        evidence: "project",
        refs: ["cvat-autolabel"],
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
        name: "Debugging with agents",
        detail: "Reproduce first, then let the agent trace and propose — I confirm the root cause.",
        evidence: "work",
      },
      {
        name: "Docs & test scaffolding",
        detail: "Agents draft documentation and test skeletons; I decide what's worth asserting.",
        evidence: "work",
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
        detail: "Generating a synthetic dataset, then cleaning it and building features for model training.",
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
      { name: "Python · FastAPI", refs: ["retailops", "raredrive"] },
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
      { name: "React", refs: ["book-review", "clinic", "meet-ai", "raredrive"] },
      { name: "Next.js", refs: ["retailops", "meet-ai", "tomosia", "goi"] },
      { name: "three.js · React Three Fiber", refs: ["goi", "raredrive"] },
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
      { name: "Docker", refs: ["retailops", "tomosia", "vehicle-telemetry", "book-review", "goi"] },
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
      { name: "PyTorch", refs: ["raredrive", "cvat-autolabel"] },
      { name: "Computer vision (YOLO, SAM, CLIP)", refs: ["raredrive", "cvat-autolabel"] },
      { name: "LiDAR · 3D detection", refs: ["cvat-autolabel", "raredrive"] },
      { name: "LiDAR & vehicle-physics simulation", refs: ["vdrisafe"] },
      { name: "Data labelling & QC (CVAT)", refs: ["cvat-autolabel", "raredrive"] },
      { name: "Gemini API", refs: ["meet-ai", "retailops"] },
      { name: "OpenAI API", refs: ["meet-ai"] },
      { name: "Inngest", refs: ["meet-ai"] },
      { name: "AI coding agents", refs: ["taitho"] },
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
    org: "LG Electronics R&D Vietnam",
    kind: "Competition",
    result: "Top 30 · Finalist",
    date: "2026",
    link: {
      label: "Certificate",
      href: "https://res.cloudinary.com/dbgcpl6na/image/upload/v1790683242/lgdreamcode_amtb02.jpg",
    },
    confirmed: true,
  },
  {
    title: "Mezon Bot Challenge",
    org: "Mezon",
    kind: "Competition",
    result: "Contestant · HelpDev Bot",
    // CONFIRM: the DevHelp commits in tinhne/Devhelp-mezon and
    // tinhne/mezon-bot-helpdev are dated June 2025 (the April–May commits in
    // mezon-bot-helpdev are the upstream template's). Tinh to confirm the
    // challenge dates; not changed here.
    date: "Mar — Apr 2025",
    link: {
      label: "Demo",
      href: "https://drive.google.com/file/d/1v_pOt-UUMOHM4rcRLqAfRPFOAREstHLk/view?usp=sharing",
    },
    confirmed: true,
  },
  {
    title: "Cyber Security Fundamentals",
    org: "AGEST Vietnam × Duy Tan University",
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
    org: "VinUni",
    kind: "Program",
    result: "Level 2 · Cohort 5 · In progress",
    // Confirmed by Tinh on 2026-12-08: this is the program at VinUni.
    confirmed: true,
  },
];

export const education = {
  school: "Duy Tan University",
  degree: "Bachelor of Information Technology",
  period: "Aug 2021 — Jun 2025",
  location: "Da Nang, Vietnam",
};
