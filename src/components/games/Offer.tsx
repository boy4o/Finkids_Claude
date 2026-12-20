"use client";

import { useState } from "react";
import type { Game } from "@/content/schema";
import { fill } from "@/lib/tokens";
import { Rich } from "../Rich";
import { FinSays } from "../ui";

type G = Extract<Game, { type: "offer" }>;

/** „Избери оферта“: сравняваш картите, избираш, после се показва скритата цена на всяка. */
export function Offer({ game, onDone }: { game: G; onDone: (firstTry: boolean) => void }) {
  const [pick, setPick] = useState<number | null>(null);

  const choose = (i: number) => {
    if (pick !== null) return;
    setPick(i);
    onDone(game.offers[i].best);
  };

  const right = pick !== null && game.offers[pick].best;

  return (
    <div className="flex flex-col gap-6">
      <h2 className="font-display text-2xl leading-tight font-semibold sm:text-3xl">
        <Rich text={game.prompt} />
      </h2>

      <div className="grid gap-3 sm:grid-cols-2">
        {game.offers.map((o, i) => {
          const revealed = pick !== null;
          const ring = !revealed
            ? "border-line hover:border-lime"
            : o.best
              ? "border-lime"
              : i === pick
                ? "border-coral"
                : "border-line opacity-80";
          return (
            <button
              key={o.title}
              type="button"
              onClick={() => choose(i)}
              disabled={revealed}
              aria-pressed={pick === i}
              className={`flex flex-col gap-3 rounded-3xl border-2 bg-surface-2 p-5 text-left transition ${ring}`}
            >
              <span className="font-display text-xl font-semibold">{o.title}</span>
              <ul className="flex flex-col gap-1 text-[15px]">
                {o.lines.map((l) => (
                  <li key={l}>{fill(l)}</li>
                ))}
              </ul>
              {revealed && (
                <span className={`anim-rise rounded-2xl p-3 text-sm leading-snug ${o.best ? "bg-lime/15" : "bg-coral/15"}`}>
                  <span className="font-semibold">{o.best ? "Защо е по-добре: " : "Скритата цена: "}</span>
                  {fill(o.hidden)}
                </span>
              )}
            </button>
          );
        })}
      </div>

      {pick !== null && (
        <FinSays tone={right ? "text-lime" : "text-coral"}>
          {right ? "Добър избор. " : "Изглежда по-изгодно, но не е. "}
          <Rich text={game.explain} />
        </FinSays>
      )}
    </div>
  );
}
