"use client";

import { useState } from "react";
import { glossaryById } from "@/content";
import { fill } from "@/lib/tokens";

/**
 * Показва текст от съдържанието: попълва {токените} и прави [[термините]]
 * бутони, които отварят обяснение от речника на място.
 */
export function Rich({ text }: { text: string }) {
  const [open, setOpen] = useState<string | null>(null);
  const parts = fill(text).split(/(\[\[[^\]]+\]\])/g);

  return (
    <>
      {parts.map((part, i) => {
        const m = part.match(/^\[\[([^\]|]+)(?:\|([^\]]+))?\]\]$/);
        if (!m) return <span key={i}>{part}</span>;
        const id = (m[2] ?? m[1]).toLowerCase();
        const entry = glossaryById.get(id);
        const isOpen = open === `${i}`;
        return (
          <span key={i} className="relative">
            <button
              type="button"
              onClick={() => setOpen(isOpen ? null : `${i}`)}
              aria-expanded={isOpen}
              className="font-semibold text-lime underline decoration-dotted decoration-2 underline-offset-4 hover:decoration-solid"
            >
              {m[1]}
            </button>
            {isOpen && entry && (
              <span
                role="note"
                className="anim-pop absolute left-0 top-full z-20 mt-2 block w-72 max-w-[80vw] rounded-2xl border border-line bg-surface-2 p-4 text-left text-sm font-normal leading-relaxed text-ink shadow-2xl"
              >
                <span className="mb-1 block font-display text-xs font-semibold text-lime">{entry.term}</span>
                {fill(entry.definition)}
              </span>
            )}
          </span>
        );
      })}
    </>
  );
}
