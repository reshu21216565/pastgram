// Pastgram content schema — types for sites, ancestors, posts, stories.
// All content is pre-generated and statically imported. Zero runtime AI cost.

export type Tier = "hero" | "standard" | "discovery" | "catalogued";

export type TruthLevel = "documented" | "plausible" | "dramatized";

export type ReactionType = "lotus" | "lamp" | "conch" | "sword";

export type AncestorRole =
  | "worker"
  | "noble"
  | "trader"
  | "commoner";

export interface Source {
  type: "primary" | "secondary";
  ref: string;
  quote?: string;
}

export interface Annotation {
  x: number; // 0-100, percentage of image width
  y: number; // 0-100, percentage of image height
  label: string; // short label shown on hover
  body: string; // 30-50 word explanation
  cite?: string; // optional source ref
}

export interface Comment {
  authorAncestorId?: string; // if comment is from another ancestor
  authorName: string; // display name
  authorRole?: string; // e.g. "stone-carver's son", "Persian merchant"
  text: string;
}

export interface Decision {
  prompt: string;
  options: {
    id: string;
    label: string;
    consequence: string; // shown after choice; sets a flag for branching
  }[];
}

export interface Post {
  day: number; // 1..14
  ancestorId: string;
  date: { era: "CE" | "BCE"; year: number; month?: number; day?: number };
  imagePrompt: string; // text prompt used to generate or commission illustration
  imagePath?: string; // populated once image is generated
  caption: {
    en: string;
    hi?: string;
    ta?: string;
    kn?: string;
  };
  annotations: Annotation[];
  comments: Comment[];
  reactions: Partial<Record<ReactionType, number>>;
  sources: Source[];
  truthLevel: TruthLevel;
  decision?: Decision;
  encounterWith?: string; // another ancestorId mentioned/featured
}

export interface Story {
  ancestorId: string;
  day: number; // day on which story drops
  hourOffset: number; // hours after main post (0-23)
  imagePrompt: string;
  caption: string;
  durationHours: number; // typically 24
}

export interface Ancestor {
  id: string;
  siteId: string;
  name: string;
  role: AncestorRole;
  roleTitle: string; // e.g., "Stone Carver", "Royal Scribe"
  age: number;
  family: string; // 1-line family summary
  origin: string;
  era: { start: number; end: number };
  personality: string[]; // 3-5 trait keywords for matching
  bio: string; // 2-3 sentence intro
  arcSummary: string; // 1-2 sentence arc teaser
  portraitPrompt: string;
  portraitPath?: string;
}

export interface SiteIntroCard {
  index: 1 | 2 | 3 | 4 | 5;
  kind: "hero" | "what" | "why" | "when" | "world";
  title: string;
  body: string;
  visualPrompt: string;
  visualPath?: string;
  meta?: Record<string, string>; // e.g., dates, stats
}

export interface Site {
  id: string;
  name: string;
  state: string; // Indian state
  unescoYear: number;
  tier: Tier;
  arcDays: 14 | 7 | 3;
  oneLineHook: string;
  era: { start: number; end: number; label: string };
  coordinates: { lat: number; lng: number };
  intro: SiteIntroCard[];
  themeColors: {
    primary: string;
    accent: string;
    paper: string;
  };
}
