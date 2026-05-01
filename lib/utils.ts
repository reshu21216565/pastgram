import { clsx, type ClassValue } from "clsx";

export function cn(...inputs: ClassValue[]): string {
  return clsx(inputs);
}

export function postId(post: { ancestorId: string; day: number }): string {
  return `${post.ancestorId}-${post.day}`;
}

export function formatHistoricalDate(date: {
  era: "CE" | "BCE";
  year: number;
  month?: number;
  day?: number;
}): string {
  const months = [
    "Jan",
    "Feb",
    "Mar",
    "Apr",
    "May",
    "Jun",
    "Jul",
    "Aug",
    "Sep",
    "Oct",
    "Nov",
    "Dec",
  ];
  const parts: string[] = [];
  if (date.day) parts.push(String(date.day));
  if (date.month) parts.push(months[date.month - 1]);
  parts.push(`${date.year} ${date.era}`);
  return parts.join(" ");
}

export const reactionLabel: Record<string, string> = {
  lotus: "lotus",
  lamp: "lamp",
  conch: "conch",
  sword: "sword",
};

export const reactionGlyph: Record<string, string> = {
  lotus: "🪷",
  lamp: "🪔",
  conch: "🐚",
  sword: "⚔",
};

export function totalReactions(reactions: Record<string, number | undefined>): number {
  return Object.values(reactions).reduce<number>(
    (acc, n) => acc + (typeof n === "number" ? n : 0),
    0,
  );
}
