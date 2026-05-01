import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import type { ReactionType } from "@/content/types";

export interface SiteProgress {
  currentDay: number;
  primaryAncestorId?: string;
  startedAt?: string;
  lastSeenAt?: string;
}

export interface PastgramState {
  currentSiteId?: string;
  siteProgress: Record<string, SiteProgress>;
  myReactions: Record<string, ReactionType>;
  savedPostIds: string[];
  decisions: Record<string, string>;
  visitDays: string[];
  streak: number;

  selectSite: (siteId: string) => void;
  advanceDay: () => void;
  setPrimaryAncestor: (siteId: string, ancestorId: string) => void;
  toggleReaction: (postId: string, reaction: ReactionType) => void;
  savePost: (postId: string) => void;
  unsavePost: (postId: string) => void;
  recordDecision: (postId: string, optionId: string) => void;
  recordVisit: (date?: Date) => void;
  resetAll: () => void;
}

export function createInitialState(): Pick<
  PastgramState,
  | "currentSiteId"
  | "siteProgress"
  | "myReactions"
  | "savedPostIds"
  | "decisions"
  | "visitDays"
  | "streak"
> {
  return {
    currentSiteId: undefined,
    siteProgress: {},
    myReactions: {},
    savedPostIds: [],
    decisions: {},
    visitDays: [],
    streak: 0,
  };
}

function dayKey(d: Date): string {
  return d.toISOString().slice(0, 10);
}

export const usePastgramStore = create<PastgramState>()(
  persist(
    (set, get) => ({
      ...createInitialState(),

      selectSite: (siteId) =>
        set((s) => {
          const existing = s.siteProgress[siteId];
          const nowIso = new Date().toISOString();
          return {
            currentSiteId: siteId,
            siteProgress: {
              ...s.siteProgress,
              [siteId]: existing
                ? { ...existing, lastSeenAt: nowIso }
                : { currentDay: 1, startedAt: nowIso, lastSeenAt: nowIso },
            },
          };
        }),

      advanceDay: () =>
        set((s) => {
          const id = s.currentSiteId;
          if (!id) return {};
          const prog = s.siteProgress[id];
          if (!prog) return {};
          const nextDay = Math.min(14, prog.currentDay + 1);
          return {
            siteProgress: {
              ...s.siteProgress,
              [id]: { ...prog, currentDay: nextDay },
            },
          };
        }),

      setPrimaryAncestor: (siteId, ancestorId) =>
        set((s) => {
          const prog = s.siteProgress[siteId] ?? {
            currentDay: 1,
            startedAt: new Date().toISOString(),
          };
          return {
            siteProgress: {
              ...s.siteProgress,
              [siteId]: { ...prog, primaryAncestorId: ancestorId },
            },
          };
        }),

      toggleReaction: (postId, reaction) =>
        set((s) => {
          const next = { ...s.myReactions };
          if (next[postId] === reaction) delete next[postId];
          else next[postId] = reaction;
          return { myReactions: next };
        }),

      savePost: (postId) =>
        set((s) =>
          s.savedPostIds.includes(postId)
            ? {}
            : { savedPostIds: [...s.savedPostIds, postId] },
        ),

      unsavePost: (postId) =>
        set((s) => ({
          savedPostIds: s.savedPostIds.filter((id) => id !== postId),
        })),

      recordDecision: (postId, optionId) =>
        set((s) => ({ decisions: { ...s.decisions, [postId]: optionId } })),

      recordVisit: (date) =>
        set((s) => {
          const k = dayKey(date ?? new Date());
          if (s.visitDays.includes(k)) return {};
          const next = [...s.visitDays, k];
          return { visitDays: next, streak: next.length };
        }),

      resetAll: () => set(createInitialState()),
    }),
    {
      name: "pastgram-state",
      storage: createJSONStorage(() => {
        if (typeof window === "undefined") {
          return {
            getItem: () => null,
            setItem: () => {},
            removeItem: () => {},
          };
        }
        return window.localStorage;
      }),
    },
  ),
);
