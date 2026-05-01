import type { Comment } from "@/content/types";

export function CommentThread({ comments }: { comments: Comment[] }) {
  if (!comments.length) {
    return (
      <p className="mt-3 text-sm italic text-ink-900/50">No comments yet.</p>
    );
  }
  return (
    <ul className="mt-3 space-y-3 border-t border-ink-100 pt-3">
      {comments.map((c, i) => (
        <li key={i} className="flex gap-3">
          <div className="flex h-8 w-8 flex-none items-center justify-center rounded-full bg-amber-100 text-sm font-semibold text-amber-900">
            {c.authorName[0]}
          </div>
          <div className="flex-1">
            <div className="text-sm">
              <span className="font-semibold text-ink-900">{c.authorName}</span>
              {c.authorRole && (
                <span className="ml-2 text-xs text-ink-900/50">
                  {c.authorRole}
                </span>
              )}
            </div>
            <p className="text-sm text-ink-900/80">{c.text}</p>
          </div>
        </li>
      ))}
    </ul>
  );
}
