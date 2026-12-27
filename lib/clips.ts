/**
 * Short silent screen recordings, keyed by project slug. Files live in public/clips
 * as <slug>.mp4 with a <slug>.webp poster. Projects without one keep their screenshot.
 */
export type ClipInfo = {
  width: number;
  height: number;
  seconds: number;
  /** Where the recording comes from. */
  source: string;
  /** What a viewer sees, for people who can't watch it. */
  alt: string;
  caption: string;
};

export const clips: Record<string, ClipInfo> = {
  vdrisafe: {
    width: 1280,
    height: 554,
    seconds: 11,
    source: "From the Demo Day video",
    alt: "Two top-down views of the same simulated street. On the left a car runs into ours; on the right our car brakes and the other one passes.",
    caption:
      "One simulated scene, run twice. Left: nobody steps in and a car hits ours at 5.3 s. Right: the model brakes, and the closest anything gets is 4.3 m. The scene comes from the set used to tune thresholds: an example, not a test score.",
  },
  raredrive: {
    width: 1280,
    height: 720,
    seconds: 15,
    source: "Recorded on my machine",
    alt: "RareDrive ranking camera frames for a pedestrian at night, then opening one frame with six cameras and a rotating LiDAR cloud.",
    caption:
      "Pick a situation, get unlabelled frames ranked with the reason for each, then open one with its six cameras and LiDAR. Public nuScenes mini data.",
  },
  "cvat-autolabel": {
    width: 1280,
    height: 720,
    seconds: 9,
    source: "Made from real outputs",
    alt: "The same street photo three times; boxes, outlines and body keypoints sweep in over each copy.",
    caption:
      "The same photo goes in three times. Each CVAT label type gets its own kind of answer: boxes, outlines or body keypoints.",
  },
  labelgate: {
    width: 1280,
    height: 800,
    seconds: 14,
    source: "Recorded on my machine",
    alt: "A labelgate report: a reviewer steps through suspected label errors, looks at each from above and confirms it with one key.",
    caption:
      "The built-in demo: a made-up LiDAR scene with planted label errors. Suspects are ranked worst first, and each one takes a single key to confirm.",
  },
  goi: {
    width: 1280,
    height: 800,
    seconds: 11,
    source: "Recorded on the live site",
    alt: "A red gift box among lanterns shakes while a button is held, bursts open, and a gift card with a message appears.",
    caption: "Hold the button, the box shakes and bursts open, then the card and the message appear.",
  },
  "retailops-intelligence": {
    width: 1280,
    height: 800,
    seconds: 15,
    source: "Recorded on my machine",
    alt: "RetailOps: from the overview to an oversold product, the score behind its priority, then a copilot answer that links to each record.",
    caption:
      "From the overview to one oversold product, why it ranks where it does, and what to work on first. The store is fictional, and the copilot runs here in its rule-based mode, without a language model.",
  },
  taitho: {
    width: 1280,
    height: 512,
    seconds: 16,
    source: "From the TaiTho site",
    alt: "The MacBook notch opening to approve a command, show clipboard history, a meeting reminder and a focus timer.",
    caption:
      "The notch at work: approving a command, clipboard history, a meeting reminder, a focus timer. Vietnamese interface, sample data.",
  },
  "meet-ai": {
    width: 1280,
    height: 800,
    seconds: 11,
    source: "Recorded on the live site",
    alt: "The Meet.AI site: clicking a line in a sample transcript, then asking who does what; the lines behind the answer light up.",
    caption:
      "The sample meeting on the live site. Ask who does what, and the lines behind the answer light up in the transcript.",
  },
  "robotaxi-seg": {
    width: 1280,
    height: 720,
    seconds: 12,
    source: "Made from real outputs",
    alt: "Two street scenes. A line sweeps across, and most cars, buses, pedestrians, signs and traffic lights get a coloured outline.",
    caption:
      "The model we entered, run on two street scenes from outside its training data. Each object it finds gets its own outline, frame by frame. It still misses some, and one distant vehicle flips between bus and truck. Footage: nuScenes mini, © Motional, CC BY-NC-SA 4.0; outlines added, same licence.",
  },
  "book-review": {
    width: 1280,
    height: 800,
    seconds: 15,
    source: "Recorded on the live site",
    alt: "Mọt: picking two moods on the home page changes the row of books, then a search for “nha gia kym” finds Nhà giả kim and opens its page.",
    caption:
      "Pick a mood, get a row of books. Then search with a typo and no accents: “nha gia kym” still finds Nhà giả kim (The Alchemist).",
  },
  "vehicle-telemetry": {
    width: 1280,
    height: 720,
    seconds: 15,
    source: "Recorded on my machine",
    alt: "A dark car dashboard: the speed and RPM needles climb while fuel, engine temperature, battery and tire readings update.",
    caption:
      "A simulated car pulling away, streamed from the backend ten times a second. This is the app's own dashboard screen, drawn on a desktop instead of the car emulator.",
  },
};
