"use client";

import { useState } from "react";
import type { Game } from "@/content/schema";
import { eur } from "@/lib/money";
import { evalExpr } from "@/lib/tokens";
import { Rich } from "../Rich";
import { Button, FinSays } from "../ui";

type G = Extract<Game, { type: "allocate" }>;

/** „Разпредели“: сума в няколко категории, докато се изпълнят правилата. */
export function Allocate({ game, onDone }: { game: G; onDone: (firstTry: boolean) => void }) {
  const total = evalExpr(game.total);
  const [values, setValues] = useState<Record<string, number>>(() =>
    Object.fromEntries(game.buckets.map((b) => [b.id, 0])),
  );
  const [checks, setChecks] = useState(0);
  const [errors, setErrors] = useState<string[] | null>(null);
  const [done, setDone] = useState(false);

  const used = Object.values(values).reduce((a, b) => a + b, 0);
  const left = total - used;

  const change = (id: string, delta: number) => {
    if (done) return;
    setErrors(null);
    setValues((v) => {
      const next = Math.max(0, v[id] + delta);
      if (delta > 0 && delta > left) return v;
      return { ...v, [id]: next };
    });
  };

  const check = () => {
    const errs: string[] = [];
    if (left !== 0) errs.push(`Остават неразпределени ${eur(left, 0)}. Всяко евро трябва да има задача.`);
    for (const r of game.rules) {
      const v = values[r.bucket] ?? 0;
      if (r.minPct !== undefined && v < (total * r.minPct) / 100) errs.push(r.message);
      else if (r.minAmount !== undefined && v < r.minAmount) errs.push(r.message);
    }
    const n = checks + 1;
    setChecks(n);
    if (errs.length) {
      setErrors(errs);
    } else {
      setDone(true);
      onDone(n === 1);
    }
  };

  return (
    <div className="flex flex-col gap-6">
      <h2 className="font-display text-2xl leading-tight font-semibold sm:text-3xl">
        <Rich text={game.prompt} />
      </h2>

      <div className="flex items-baseline justify-between rounded-3xl bg-surface-2 px-5 py-4">
        <span className="text-muted">Остават</span>
        <span className={`font-display text-3xl font-semibold tabular-nums ${left === 0 ? "text-lime" : "text-ink"}`} aria-live="polite">
          {eur(left, 0)}
        </span>
      </div>

      {/* лента на разпределението */}
      <div className="flex h-3 overflow-hidden rounded-full bg-surface-2" aria-hidden="true">
        {game.buckets.map((b, i) => (
          <div
            key={b.id}
            className={["bg-lime", "bg-sky", "bg-violet", "bg-amber", "bg-pink"][i]}
            style={{ width: `${(values[b.id] / total) * 100}%` }}
          />
        ))}
      </div>

      <ul className="flex flex-col gap-2">
        {game.buckets.map((b, i) => (
          <li key={b.id} className="flex flex-col gap-2 rounded-2xl border border-line px-4 py-3 sm:flex-row sm:items-center">
            <span className="flex flex-1 items-center gap-3 text-[15px]">
              <span className={`size-3 shrink-0 rounded-full ${["bg-lime", "bg-sky", "bg-violet", "bg-amber", "bg-pink"][i]}`} />
              {b.label}
            </span>
            <span className="flex items-center justify-between gap-1.5">
              <Step label={`${b.label}: −${game.step * 10} €`} onClick={() => change(b.id, -game.step * 10)} text={`−${game.step * 10}`} disabled={done || values[b.id] === 0} />
              <Step label={`${b.label}: −${game.step} €`} onClick={() => change(b.id, -game.step)} text="−" disabled={done || values[b.id] === 0} />
              <span className="w-20 text-center font-display font-semibold tabular-nums">{eur(values[b.id], 0)}</span>
              <Step label={`${b.label}: +${game.step} €`} onClick={() => change(b.id, game.step)} text="+" disabled={done || left < game.step} />
              <Step label={`${b.label}: +${game.step * 10} €`} onClick={() => change(b.id, game.step * 10)} text={`+${game.step * 10}`} disabled={done || left < game.step * 10} />
            </span>
          </li>
        ))}
      </ul>

      {errors && (
        <div className="flex flex-col gap-2">
          {errors.map((e) => (
            <FinSays key={e} tone="text-coral">
              {e}
            </FinSays>
          ))}
        </div>
      )}

      {done ? (
        <FinSays>
          {checks === 1 ? "Балансиран месец от първия опит. " : "Сега бюджетът работи. "}
          <Rich text={game.explain} />
        </FinSays>
      ) : (
        <Button onClick={check} className="self-start">
          Провери бюджета
        </Button>
      )}
    </div>
  );
}

function Step({ onClick, text, label, disabled }: { onClick: () => void; text: string; label: string; disabled: boolean }) {
  return (
    <button
      type="button"
      aria-label={label}
      onClick={onClick}
      disabled={disabled}
      className={`grid min-h-11 place-items-center rounded-full bg-surface-2 font-semibold tabular-nums transition hover:bg-line disabled:opacity-30 ${text.length > 1 ? "w-14 text-sm" : "w-11 text-lg"}`}
    >
      {text}
    </button>
  );
}
