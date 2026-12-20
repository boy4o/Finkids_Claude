"use client";

import { useState } from "react";
import type { Game } from "@/content/schema";
import { fill } from "@/lib/tokens";
import { Rich } from "../Rich";
import { Button, FinSays } from "../ui";

type G = Extract<Game, { type: "sort" }>;

/** „Сортирай“: карта по карта, всяка в една от две купчинки. При грешка: защо и къде е мястото ѝ. */
export function Sort({ game, onDone }: { game: G; onDone: (firstTry: boolean) => void }) {
  const [i, setI] = useState(0);
  const [mistakes, setMistakes] = useState(0);
  const [feedback, setFeedback] = useState<{ ok: boolean; why: string } | null>(null);
  const [placed, setPlaced] = useState<{ text: string; bin: number; ok: boolean }[]>([]);

  const item = game.items[i];
  const done = i >= game.items.length;

  const choose = (bin: 0 | 1) => {
    const ok = bin === item.bin;
    if (!ok) setMistakes((m) => m + 1);
    setFeedback({ ok, why: item.why });
    setPlaced((p) => [...p, { text: item.text, bin: item.bin, ok }]);
  };

  const next = () => {
    setFeedback(null);
    const n = i + 1;
    setI(n);
    if (n >= game.items.length) onDone(mistakes === 0);
  };

  return (
    <div className="flex flex-col gap-6">
      <h2 className="font-display text-2xl leading-tight font-semibold sm:text-3xl">
        <Rich text={game.prompt} />
      </h2>

      {!done && (
        <>
          <p className="text-sm text-muted" aria-live="polite">
            {i + 1} от {game.items.length}
          </p>
          <div key={i} className="anim-pop rounded-3xl bg-surface-2 px-6 py-8 text-center font-display text-xl font-semibold">
            {fill(item.text)}
          </div>
          {!feedback ? (
            <div className="grid grid-cols-2 gap-3">
              {game.bins.map((b, bin) => (
                <button
                  key={b}
                  type="button"
                  onClick={() => choose(bin as 0 | 1)}
                  className="min-h-20 rounded-2xl border-2 border-line px-3 py-3 font-semibold transition hover:border-lime"
                >
                  {b}
                </button>
              ))}
            </div>
          ) : (
            <>
              <FinSays tone={feedback.ok ? "text-lime" : "text-coral"}>
                {feedback.ok ? "Да. " : `Не: мястото му е в „${game.bins[item.bin]}“. `}
                <Rich text={feedback.why} />
              </FinSays>
              <Button onClick={next} className="self-start">
                {i + 1 < game.items.length ? "Следващо" : "Готово"}
              </Button>
            </>
          )}
        </>
      )}

      <div className="grid grid-cols-2 gap-3">
        {game.bins.map((b, bin) => (
          <div key={b} className="rounded-2xl border border-line p-3">
            <p className="mb-2 text-xs font-semibold text-muted">{b}</p>
            <ul className="flex flex-col gap-1.5">
              {placed
                .filter((p) => p.bin === bin)
                .map((p) => (
                  <li key={p.text} className={`rounded-lg px-2 py-1 text-sm ${p.ok ? "bg-lime/15 text-ink" : "bg-coral/15 text-ink"}`}>
                    {fill(p.text)}
                  </li>
                ))}
            </ul>
          </div>
        ))}
      </div>

      {done && (
        <FinSays tone={mistakes === 0 ? "text-lime" : "text-amber"}>
          {mistakes === 0
            ? "Всичко на мястото си, от първия път."
            : `${game.items.length - mistakes} от ${game.items.length} от първия път. Сега вече знаеш кое къде е.`}
        </FinSays>
      )}
    </div>
  );
}
