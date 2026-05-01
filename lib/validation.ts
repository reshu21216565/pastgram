import type {
  Ancestor,
  Post,
  Site,
  Story,
  TruthLevel,
  AncestorRole,
  Tier,
} from "@/content/types";
import type { SiteBundle } from "@/content";

const TRUTH_LEVELS: TruthLevel[] = ["documented", "plausible", "dramatized"];
const ROLES: AncestorRole[] = ["worker", "noble", "trader", "commoner"];
const TIERS: Tier[] = ["hero", "standard", "discovery", "catalogued"];

export interface ValidationResult {
  ok: boolean;
  errors: string[];
}

function isStr(x: unknown): x is string {
  return typeof x === "string" && x.length > 0;
}
function isNum(x: unknown): x is number {
  return typeof x === "number" && Number.isFinite(x);
}

export function validateAncestor(a: Ancestor): string[] {
  const errors: string[] = [];
  if (!isStr(a?.id)) errors.push("ancestor.id missing");
  if (!isStr(a?.siteId)) errors.push(`ancestor[${a?.id}].siteId missing`);
  if (!isStr(a?.name)) errors.push(`ancestor[${a?.id}].name missing`);
  if (!ROLES.includes(a?.role)) errors.push(`ancestor[${a?.id}].role invalid`);
  if (!isStr(a?.roleTitle)) errors.push(`ancestor[${a?.id}].roleTitle missing`);
  if (!isNum(a?.age)) errors.push(`ancestor[${a?.id}].age missing`);
  if (!isStr(a?.bio)) errors.push(`ancestor[${a?.id}].bio missing`);
  if (!isStr(a?.arcSummary))
    errors.push(`ancestor[${a?.id}].arcSummary missing`);
  if (!Array.isArray(a?.personality) || a.personality.length < 3)
    errors.push(`ancestor[${a?.id}].personality must have >=3 traits`);
  if (!a?.era || !isNum(a.era.start) || !isNum(a.era.end))
    errors.push(`ancestor[${a?.id}].era invalid`);
  if (!isStr(a?.portraitPrompt))
    errors.push(`ancestor[${a?.id}].portraitPrompt missing`);
  return errors;
}

export function validatePost(p: Post): string[] {
  const errors: string[] = [];
  if (!isNum(p?.day) || p.day < 1 || p.day > 14)
    errors.push(`post.day must be 1-14`);
  if (!isStr(p?.ancestorId)) errors.push(`post.ancestorId missing`);
  if (!p?.date || !isStr(p.date.era) || !isNum(p.date.year))
    errors.push(`post[${p?.ancestorId} d${p?.day}].date invalid`);
  if (!isStr(p?.imagePrompt))
    errors.push(`post[${p?.ancestorId} d${p?.day}].imagePrompt missing`);
  if (!p?.caption?.en || p.caption.en.length < 20)
    errors.push(`post[${p?.ancestorId} d${p?.day}].caption.en too short`);
  if (!Array.isArray(p?.annotations) || p.annotations.length < 2)
    errors.push(`post[${p?.ancestorId} d${p?.day}].annotations must have >=2`);
  for (const ann of p?.annotations || []) {
    if (!isNum(ann?.x) || ann.x < 0 || ann.x > 100)
      errors.push(`post[${p?.ancestorId} d${p?.day}].annotation.x out of [0,100]`);
    if (!isNum(ann?.y) || ann.y < 0 || ann.y > 100)
      errors.push(`post[${p?.ancestorId} d${p?.day}].annotation.y out of [0,100]`);
    if (!isStr(ann?.label))
      errors.push(`post[${p?.ancestorId} d${p?.day}].annotation.label missing`);
    if (!isStr(ann?.body))
      errors.push(`post[${p?.ancestorId} d${p?.day}].annotation.body missing`);
  }
  if (!Array.isArray(p?.comments))
    errors.push(`post[${p?.ancestorId} d${p?.day}].comments missing`);
  if (!Array.isArray(p?.sources) || p.sources.length < 1)
    errors.push(`post[${p?.ancestorId} d${p?.day}].sources must have >=1`);
  if (!TRUTH_LEVELS.includes(p?.truthLevel))
    errors.push(`post[${p?.ancestorId} d${p?.day}].truthLevel invalid`);
  if (!p?.reactions || typeof p.reactions !== "object")
    errors.push(`post[${p?.ancestorId} d${p?.day}].reactions missing`);
  if (p?.decision) {
    if (!isStr(p.decision.prompt))
      errors.push(`post[${p.ancestorId} d${p.day}].decision.prompt missing`);
    if (!Array.isArray(p.decision.options) || p.decision.options.length < 2)
      errors.push(`post[${p.ancestorId} d${p.day}].decision.options must have >=2`);
    for (const opt of p.decision.options) {
      if (!isStr(opt?.id) || !isStr(opt?.label) || !isStr(opt?.consequence))
        errors.push(
          `post[${p.ancestorId} d${p.day}].decision.option missing fields`,
        );
    }
  }
  return errors;
}

export function validateStory(s: Story): string[] {
  const errors: string[] = [];
  if (!isStr(s?.ancestorId)) errors.push("story.ancestorId missing");
  if (!isNum(s?.day)) errors.push("story.day missing");
  if (!isStr(s?.imagePrompt)) errors.push("story.imagePrompt missing");
  if (!isStr(s?.caption)) errors.push("story.caption missing");
  if (!isNum(s?.durationHours)) errors.push("story.durationHours missing");
  return errors;
}

export function validateSite(s: Site): string[] {
  const errors: string[] = [];
  if (!isStr(s?.id)) errors.push("site.id missing");
  if (!isStr(s?.name)) errors.push(`site[${s?.id}].name missing`);
  if (!TIERS.includes(s?.tier)) errors.push(`site[${s?.id}].tier invalid`);
  if (!Array.isArray(s?.intro) || s.intro.length !== 5)
    errors.push(`site[${s?.id}].intro must have exactly 5 cards`);
  if (!s?.coordinates || !isNum(s.coordinates.lat) || !isNum(s.coordinates.lng))
    errors.push(`site[${s?.id}].coordinates invalid`);
  if (
    !s?.themeColors ||
    !isStr(s.themeColors.primary) ||
    !isStr(s.themeColors.accent) ||
    !isStr(s.themeColors.paper)
  )
    errors.push(`site[${s?.id}].themeColors invalid`);
  return errors;
}

export function validateContent(bundles: SiteBundle[]): ValidationResult {
  const errors: string[] = [];
  for (const b of bundles) {
    errors.push(...validateSite(b.site));
    for (const a of b.ancestors) errors.push(...validateAncestor(a));
    for (const p of b.posts) errors.push(...validatePost(p));
    for (const s of b.stories) errors.push(...validateStory(s));
  }
  return { ok: errors.length === 0, errors };
}

export function countByTruthLevel(posts: Post[]): Record<TruthLevel, number> {
  const counts: Record<TruthLevel, number> = {
    documented: 0,
    plausible: 0,
    dramatized: 0,
  };
  for (const p of posts) counts[p.truthLevel]++;
  return counts;
}
