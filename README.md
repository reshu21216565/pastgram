# Pastgram

> **Your ancestor is posting.**

A social-feed-style learning platform for India's UNESCO World Heritage Sites. Students follow Ancestors — fictional but historically anchored characters — through 14 days at heritage sites. They scroll, react, comment, decide, and learn deeply without a single textbook page.

## Status

| Layer | Status |
|---|---|
| Content schema (TypeScript types + validators) | ✅ |
| 3 Hero sites (full 14-day arcs) | ✅ Hampi · Taj Mahal · Khajuraho |
| 1 Standard site (7-day arc) | ✅ Ajanta |
| 15 Catalogued sites (Coming Soon stubs) | ✅ |
| State store (Zustand + localStorage) | ✅ |
| Components (PostCard, Feed, SiteIntroDeck, etc.) | ✅ |
| Pages (home, sites, site intro, feed, vansh, onboarding) | ✅ |
| Test suite (Vitest + RTL) | ✅ |
| PWA manifest | ✅ |

## Content Inventory

- **3 hero sites** × 4 ancestors × 7 posts × 14-day arc = **84 hero posts** + **48 stories**
- **1 standard site** × 3 ancestors × 5 posts = **15 standard posts** + **6 stories**
- **15 catalogued sites** = 15 site intros (Coming Soon)
- **Total**: ~99 posts, ~54 stories, 19 site intros, 15 ancestors with full bios
- **0 runtime AI calls.** All content static.

## Stack

- Next.js 14 (App Router) · React 18 · TypeScript
- Tailwind CSS · Framer Motion · Zustand
- Vitest + React Testing Library + happy-dom

## Quickstart

```bash
npm install
npm test           # run the TDD suite
npm run dev        # start dev server at http://localhost:3000
```

## Test Suite

The project was built TDD-first. Tests live in `tests/`:

| File | Covers |
|---|---|
| `tests/content/validation.test.ts` | Schema, day distribution, cross-references, truth-level calibration, lookups |
| `tests/lib/store.test.ts` | Zustand store actions: site selection, day advance, reactions, saves, decisions, streak |
| `tests/components/PostCard.test.tsx` | Caption, badges, truth slider, reactions, comments, sources, decision button, save toggle |
| `tests/components/SiteIntroDeck.test.tsx` | Card rendering, navigation, completion, progress dots |
| `tests/components/StoriesRibbon.test.tsx` | Bubble rendering, story open |
| `tests/components/AncestorCard.test.tsx` | Profile rendering, selection state |
| `tests/pages/feed.test.tsx` | Day-gated rendering, 28-post total, ancestor names in headers |

Run with `npm test` (one-shot) or `npm run test:watch` (interactive).

## Project Layout

```
pastgram/
├── app/                   Next.js App Router pages
│   ├── page.tsx              home
│   ├── onboarding/page.tsx   "find my ancestor" intro
│   ├── sites/page.tsx        heritage map
│   ├── sites/[siteId]/page.tsx           site intro + ancestor select
│   ├── sites/[siteId]/feed/page.tsx      14-day feed
│   └── vansh/page.tsx        memory book / your saved posts
├── components/            React UI components
├── content/               Static, pre-generated heritage content
│   ├── types.ts              schema
│   ├── index.ts              master site index + lookups
│   ├── sites/
│   │   ├── hampi/            Hero 1 — 1565 CE
│   │   ├── taj-mahal/        Hero 2 — 1644 CE
│   │   ├── khajuraho/        Hero 3 — 954 CE
│   │   └── ajanta/           Standard 1 — 478 CE
│   └── catalogued/index.ts   15 Coming Soon stubs
├── lib/                   App logic (store, utils, validation)
├── tests/                 Vitest test suite
└── public/                Static assets + manifest
```

## How to Add a New Hero Site

1. Create `content/sites/<id>/` with `site.ts`, `ancestors.ts`, and one file per ancestor (e.g., `gana.ts`).
2. Each ancestor file exports `<name>Posts` (7 posts on days 1,3,5,7,9,11,14) and `<name>Stories` (4 stories on days 2,6,10,13).
3. Create `index.ts` in the site folder bundling everything (mirror `hampi/index.ts`).
4. Add the bundle to `heroSites` in `content/index.ts`.
5. Run `npm test` — the validator will catch missing fields, day mistakes, dead encounter references.

## How to Add a Catalogued Site

Add an entry to `cataloguedSites` in `content/catalogued/index.ts`. The `stub()` helper auto-fills the 5-card "Coming Soon" intro.

## Cross-Reference Audit

Each hero site has a `CONTINUITY.md` (currently `sites/hampi/CONTINUITY.md`) documenting cross-ancestor links, encounter graphs, and Truth Slider calibration.

## License

Personal hackathon project. Content authored for Pastgram. Historical sources cited inline on every post.
