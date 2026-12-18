/**
 * Short videos from the clinic's own Instagram reels (@drmohitjainpsy), supplied by the
 * owner 2026-11-14 and re-encoded for the web (scripts: ffmpeg, see git history).
 * Educational topic labels only — no outcome claims (NMC).
 */
export type Reel = {
  src: string;
  poster: string;
  title: string;
  tagline?: string;
  /** Condition page the reel's topic belongs to, if any. */
  href?: string;
  seconds: number;
};

export const REELS: Reel[] = [
  { src: "/reels/r3.mp4", poster: "/reels/r3.webp", title: "Anxiety in women", tagline: "Worry and irritability", href: "/anxiety-treatment/", seconds: 64 },
  { src: "/reels/r1.mp4", poster: "/reels/r1.webp", title: "De-addiction", tagline: "The drinking habit", href: "/de-addiction-treatment/", seconds: 51 },
  { src: "/reels/r5.mp4", poster: "/reels/r5.webp", title: "Seizures", tagline: "When a seizure happens", href: "/memory-headache-seizure-treatment/", seconds: 92 },
  { src: "/reels/r2.mp4", poster: "/reels/r2.webp", title: "Sexual health", tagline: "Ask without hesitation", href: "/sexual-health/", seconds: 57 },
  { src: "/reels/r0.mp4", poster: "/reels/r0.webp", title: "Women's mental health", tagline: "Did you know?", seconds: 64 },
  { src: "/reels/r4.mp4", poster: "/reels/r4.webp", title: "Stress & calm", tagline: "Handling stress", seconds: 46 },
];
