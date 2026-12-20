"use client";

import { useId, useState } from "react";
import type { Game } from "@/content/schema";
import { params } from "@/content/params";
import { eur, payslip } from "@/lib/money";
import { evalExpr } from "@/lib/tokens";
import { Rich } from "../Rich";
import { Button, FinSays } from "../ui";

type G = Extract<Game, { type: "estimate" }>;

/** „Оцени числото“: плъзгач, проверка, при грешка подсказка и нов опит, после разбивка. */
export function Estimate({ game, onDone }: { game: G; onDone: (firstTry: boolean) => void }) {
  const answer = evalExpr(game.answer);
  // Започваме от най-наивния отговор (цялото бруто), за да има какво да се мисли.
  const [value, setValue] = useState(game.max);
  const [tries, setTries] = useState(0);
  const [result, setResult] = useState<"right" | "hint" | "reveal" | null>(null);
  const id = useId();

  const check = () => {
    const ok = Math.abs(value - answer) <= game.tolerance;
    const n = tries + 1;
    setTries(n);
    if (ok) {
      setResult("right");
      onDone(n === 1);
    } else if (n === 1) {
      setResult("hint");
    } else {
      setResult("reveal");
      onDone(false);
    }
  };

  const finished = result === "right" || result === "reveal";
  const fmt = (n: number) =>
    game.unit === "months" ? `${n} мес.` : game.unit === "years" ? `${String(n).replace(".", ",")} г.` : eur(n, 0);
  const exact = (n: number) => (game.unit && game.unit !== "eur" ? fmt(n) : eur(n));
  const gross = game.breakdownGross === "mrz" ? params.minMonthlyWage : game.breakdownGross;

  return (
    <div className="flex flex-col gap-6">
      <h2 className="font-display text-2xl leading-tight font-semibold sm:text-3xl">
        <Rich text={game.prompt} />
      </h2>

      <div className="rounded-3xl bg-surface-2 p-5">
        <label htmlFor={id} className="block text-sm text-muted">
          Твоята оценка
        </label>
        <output htmlFor={id} className="mt-1 block font-display text-5xl font-semibold tabular-nums text-ink">
          {fmt(value)}
        </output>
        <input
          id={id}
          type="range"
          min={game.min}
          max={game.max}
          step={game.step}
          value={value}
          disabled={finished}
          onChange={(e) => {
            setValue(Number(e.target.value));
            if (result === "hint") setResult(null);
          }}
          className="mt-5 h-10 w-full cursor-pointer"
        />
        <div className="flex justify-between text-sm text-muted tabular-nums">
          <span>{fmt(game.min)}</span>
          <span>{fmt(game.max)}</span>
        </div>
      </div>

      {result === "hint" && (
        <FinSays tone="text-coral">
          Не съвсем: {value > answer ? "твърде много" : "твърде малко"}. {game.hint ? <Rich text={game.hint} /> : "Помисли пак и опитай отново."}
        </FinSays>
      )}

      {finished && (
        <div className="anim-rise flex flex-col gap-4">
          <FinSays tone={result === "right" ? "text-lime" : "text-coral"}>
            {result === "right" ? "Точно така. " : `Верният отговор е ${exact(answer)}. `}
            <Rich text={game.explain} />
          </FinSays>
          {gross !== undefined && <Breakdown gross={gross} />}
        </div>
      )}

      {!finished && (
        <Button onClick={check} className="self-start">
          {tries === 0 ? "Провери" : "Провери пак"}
        </Button>
      )}
    </div>
  );
}

function Breakdown({ gross }: { gross: number }) {
  const p = payslip(gross);
  const rows: [string, number, string][] = [
    ["Бруто по договор", p.gross, "text-ink"],
    ["Осигуровки", -p.contributions, "text-coral"],
    ["Данък 10%", -p.tax, "text-coral"],
  ];
  return (
    <div className="rounded-3xl border border-line p-5">
      {rows.map(([label, n, tone]) => (
        <div key={label} className="flex justify-between py-1.5 tabular-nums">
          <span className="text-muted">{label}</span>
          <span className={tone}>{n < 0 ? "−" + eur(-n) : eur(n)}</span>
        </div>
      ))}
      <div className="mt-2 flex justify-between border-t border-line pt-3 font-display text-lg font-semibold tabular-nums">
        <span>На ръка</span>
        <span className="text-lime">{eur(p.net)}</span>
      </div>
      {/* лента: каква част от брутото стига до теб */}
      <div className="mt-4 flex h-3 overflow-hidden rounded-full" aria-hidden="true">
        <div className="bg-lime" style={{ width: `${(p.net / p.gross) * 100}%` }} />
        <div className="bg-coral/80" style={{ width: `${(p.tax / p.gross) * 100}%` }} />
        <div className="bg-coral/40" style={{ width: `${(p.contributions / p.gross) * 100}%` }} />
      </div>
    </div>
  );
}
