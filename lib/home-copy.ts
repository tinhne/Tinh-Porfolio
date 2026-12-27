/**
 * Short copy for the home page only.
 *
 * lib/content.ts stays the source of facts and feeds the case studies in full.
 * Every line here is a selection from it or a shortened version of it: nothing
 * may add a claim, number or tool that content.ts does not carry.
 */
import { experience, type Experience } from "@/lib/content";

/** about.paragraphs[0] and [1], first sentences; about.paragraphs[2], first clause. */
export const aboutCopy = [
  "I'm Tinh, a software engineer based in Hanoi. Most of my work sits where backend systems meet the product: APIs, data models, background jobs, and the interface that makes them useful.",
  "Since November 2026 I've been in the VinAI Practical Program at VinUni (Level 2, Cohort 5), working on data for autonomous driving.",
];

/** approach[].body, one sentence each. Keyed by approach[].title. */
export const approachLine: Record<string, string> = {
  Understand: "Start from the user and the constraint, not the stack.",
  Design: "Sketch the data model and the boundaries first.",
  Build: "Small, typed, reviewable increments.",
  Verify: "Reproduce a bug before fixing it.",
  Improve: "Ship, watch how it's used, then fix what hurts most.",
};

/** Which parts of each job the home page shows. The CV carries the rest. */
const jobPick: Record<string, { context: boolean; bullets: number[] }> = {
  Margick: { context: true, bullets: [0, 1, 2] },
  "Tomosia Vietnam": { context: false, bullets: [0, 1, 2] },
  "Hoc Cung Chuyen Gia": { context: false, bullets: [0] },
};

export const homeJobs: (Omit<Experience, "context"> & { context?: string })[] = experience.map((job) => {
  const pick = jobPick[job.company];
  if (!pick) return job;
  return {
    ...job,
    context: pick.context ? job.context : undefined,
    contributions: pick.bullets.map((i) => job.contributions[i]).filter(Boolean),
  };
});

/** Replaces project.tagline on the home page. The original does not say the sensor data is simulated. */
export const projectLine: Record<string, string> = {
  "vehicle-telemetry": "Simulated car sensors at 10 Hz, streamed live to an Android Automotive dashboard.",
};

/** archive[].description in one or two short sentences. Keyed by archive[].title. */
export const archiveLine: Record<string, string> = {
  "YOLO pre-labelling, measured":
    "Course lab: YOLO drafts the boxes on street photos, I correct them in CVAT. My verdict was rework, not release.",
  "L2 Data Foundation study notebook":
    "One offline page for a 20-day data-labelling course: summaries, quizzes, flashcards and mock exams.",
  "Devhelp — Mezon developer bot": "A chat bot that saves commands, logs bugs by severity and links their fixes.",
  "Medical diagnosis chatbot":
    "Team capstone: a symptom chatbot built on XGBoost. An academic prototype, trained on synthetic data.",
  "Blog API": "Blog backend with JWT access and refresh tokens and a draft-to-publish workflow.",
  "Clinic booking system": "Appointments, patient records, JWT auth and video calls.",
  "MazaBank — desktop banking": "JavaFX app with transfers, deposits and account limits, stored in SQLite.",
};

/** aiCapabilities[].items[].detail, shortened. Keyed by item name. */
export const capabilityLine: Record<string, string> = {
  "Gemini API": "Vietnamese transcripts, notes and answers with timestamps.",
  "OpenAI Realtime API": "An agent that speaks inside a live video call.",
  "Background AI pipelines": "Meeting processing as retryable job steps.",
  "Data-centric AI": "Finding rare frames, checking labels, balancing classes.",
  "Models inside labelling tools": "YOLO, SAM, CLIP and a LiDAR detector serving CVAT.",
  "Rapid prototyping": "From idea to a deployed version, quickly.",
  "Debugging with agents": "Reproduce first. I confirm the root cause.",
  "Docs & test scaffolding": "Agents draft, I decide what's worth asserting.",
  "Multi-agent workflows": "Larger tasks split with clear briefs and review gates.",
  "Event-driven workflows": "Webhooks feed Inngest functions.",
  "Deployment scripting": "Bash and Docker for repetitive release steps.",
  "Chat-ops bots": "Chat commands become searchable records.",
  "Data processing": "A synthetic dataset, cleaned for model training.",
  "Requirements analysis": "Acceptance criteria before code.",
  "Architecture decisions": "Broadcast at 10 Hz, persist at 1 Hz.",
  "Feature development": "Shipping inside an existing product and codebase.",
  "Iterative improvement": "Test with real usage, fix what hurts most.",
};
