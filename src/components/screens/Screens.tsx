"use client";

import { useState, type ReactNode } from "react";
import { glossary, path, topics } from "@/content";
import type { Topic } from "@/content/schema";
import { compound, simple } from "@/lib/money";
import { BANK_WEEKLY_RATE, deposit, lessonKey, streak, useProgress, withdraw } from "@/lib/progress";
import { fill } from "@/lib/tokens";
import { FinMark, topicColor } from "../FinMark";
import { Button, CoinIcon, Coins } from "../ui";

type Go = (hash: string) => void;

function Shell({ title, back, go, children }: { title: string; back: string; go: Go; children: ReactNode }) {
  const p = useProgress();
  return (
    <div className="flex flex-1 flex-col">
      <header className="sticky top-0 z-30 border-b border-line bg-bg/90 backdrop-blur">
        <div className="mx-auto flex max-w-3xl items-center gap-3 px-5 py-3">
          <button type="button" onClick={() => go(back)} className="min-h-11 pr-2 text-muted hover:text-ink">
            ← Назад
          </button>
          <p className="flex-1 truncate text-center font-display text-sm font-semibold">{title}</p>
          <Coins value={p.coins} />
        </div>
      </header>
      <main className="mx-auto flex w-full max-w-3xl flex-1 flex-col gap-8 px-5 py-8">{children}</main>
    </div>
  );
}

const doneCount = (t: Topic, done: Record<string, true>) => t.lessons.filter((l) => done[lessonKey(t.id, l.id)]).length;

/** Пътечката на мисия „Свобода“: отваря се на текущата тема, не на върха. */
export function PathScreen({ go }: { go: Go }) {
  const p = useProgress();
  const days = streak(p.days);
  return (
    <Shell title="Мисия: Свобода · 14–18 г." back="" go={go}>
      <section className="grid grid-cols-3 gap-3">
        <Stat label="Серия" value={`${days} ${days === 1 ? "ден" : "дни"}`} />
        <Stat label="В банката" value={Math.floor(p.bank.balance).toString()} onClick={() => go("banka")} />
        <Stat label="Правила" value={p.rules.length.toString()} onClick={() => go("pravila")} />
      </section>

      <ol className="flex flex-col gap-3">
        {path.map((step, i) => {
          const t = step.topic;
          const n = t ? doneCount(t, p.done) : 0;
          return (
            <li key={step.title}>
              {t ? (
                <button
                  type="button"
                  onClick={() => go(`tema-${t.id}`)}
                  className="flex w-full items-center gap-4 rounded-3xl border border-line bg-surface p-5 text-left transition hover:bg-surface-2"
                >
                  <FinMark size={48} className={`shrink-0 ${topicColor[t.color]}`} />
                  <span className="flex-1">
                    <span className="block text-sm text-muted">Тема {i + 1}</span>
                    <span className="block font-display text-lg font-semibold">{t.title}</span>
                    <span className="mt-2 flex items-center gap-3">
                      <span className="h-1.5 flex-1 overflow-hidden rounded-full bg-surface-2">
                        <span className="block h-full bg-lime" style={{ width: `${(n / t.lessons.length) * 100}%` }} />
                      </span>
                      <span className="text-sm text-muted tabular-nums">
                        {n}/{t.lessons.length}
                      </span>
                    </span>
                  </span>
                </button>
              ) : (
                <div className="flex items-center gap-4 rounded-3xl border border-line p-5 opacity-60">
                  <span className="grid size-12 shrink-0 place-items-center rounded-full bg-surface-2 font-display font-semibold text-muted">
                    {i + 1}
                  </span>
                  <span className="flex-1">
                    <span className="block font-display font-semibold">{step.title}</span>
                    <span className="block text-sm text-muted">Скоро</span>
                  </span>
                </div>
              )}
            </li>
          );
        })}
      </ol>

      <button type="button" onClick={() => go("rechnik")} className="self-start text-muted underline underline-offset-4 hover:text-ink">
        Речник на парите
      </button>
    </Shell>
  );
}

function Stat({ label, value, onClick }: { label: string; value: string; onClick?: () => void }) {
  const inner = (
    <>
      <span className="block text-sm text-muted">{label}</span>
      <span className="mt-1 block font-display text-2xl font-semibold tabular-nums">{value}</span>
    </>
  );
  return onClick ? (
    <button type="button" onClick={onClick} className="rounded-2xl bg-surface p-4 text-left transition hover:bg-surface-2">
      {inner}
    </button>
  ) : (
    <div className="rounded-2xl bg-surface p-4">{inner}</div>
  );
}

export function TopicScreen({ topic, go }: { topic: Topic; go: Go }) {
  const p = useProgress();
  const nextIndex = topic.lessons.findIndex((l) => !p.done[lessonKey(topic.id, l.id)]);
  return (
    <Shell title={topic.title} back="pateka" go={go}>
      <div className="flex flex-col gap-3">
        <FinMark size={56} className={topicColor[topic.color]} />
        <h1 className="font-display text-3xl leading-tight font-semibold sm:text-4xl">{topic.title}</h1>
        <p className="text-lg text-muted">{topic.summary}</p>
      </div>
      <ol className="flex flex-col gap-3">
        {topic.lessons.map((l, i) => {
          const done = !!p.done[lessonKey(topic.id, l.id)];
          const current = i === nextIndex;
          return (
            <li key={l.id}>
              <button
                type="button"
                onClick={() => go(`urok-${topic.id}--${l.id}`)}
                className={`flex w-full items-center gap-4 rounded-3xl p-5 text-left transition ${
                  current ? "border-2 border-lime bg-surface" : "border border-line hover:bg-surface"
                }`}
              >
                <span
                  className={`grid size-11 shrink-0 place-items-center rounded-full font-display font-semibold ${
                    done ? "bg-lime text-bg" : "bg-surface-2 text-ink"
                  }`}
                  aria-label={done ? "Завършен" : `Урок ${i + 1}`}
                >
                  {done ? "✓" : i + 1}
                </span>
                <span className="flex-1">
                  <span className="block font-display font-semibold">{l.title}</span>
                  <span className="block text-sm text-muted">{l.minutes} мин.</span>
                </span>
                {current && <span className="rounded-full bg-lime px-3 py-1 text-sm font-semibold text-bg">Започни</span>}
              </button>
            </li>
          );
        })}
      </ol>
    </Shell>
  );
}

export function BankScreen({ go }: { go: Go }) {
  const p = useProgress();
  const [amount, setAmount] = useState(10);
  const base = Math.max(100, Math.floor(p.bank.balance));
  const WEEKS = 52;
  const weeks = Array.from({ length: 14 }, (_, i) => i * 4);
  const top = compound(base, BANK_WEEKLY_RATE, WEEKS);

  return (
    <Shell title="Банката на Фин" back="pateka" go={go}>
      <section className="grid gap-3 sm:grid-cols-2">
        <div className="min-w-0 rounded-3xl bg-surface p-6">
          <p className="text-sm text-muted">Спестовна сметка</p>
          <p className="mt-1 flex items-center gap-2 font-display text-5xl font-semibold text-amber tabular-nums">
            <CoinIcon size={32} /> {Math.floor(p.bank.balance)}
          </p>
          <p className="mt-2 text-sm text-muted">+{BANK_WEEKLY_RATE}% за всяка пълна седмица</p>
        </div>
        <div className="flex min-w-0 flex-col gap-3 rounded-3xl border border-line p-6">
          <label htmlFor="amount" className="text-sm text-muted">
            Сума (имаш {p.coins} за харчене)
          </label>
          <input
            id="amount"
            type="number"
            inputMode="numeric"
            min={1}
            value={amount}
            onChange={(e) => setAmount(Number(e.target.value))}
            className="min-h-12 w-full min-w-0 rounded-2xl border border-line bg-surface px-4 font-display text-xl tabular-nums"
          />
          <div className="flex gap-2">
            <Button onClick={() => deposit(amount)} disabled={p.coins < 1} className="flex-1">
              Внеси
            </Button>
            <Button variant="ghost" onClick={() => withdraw(amount)} disabled={p.bank.balance < 1} className="flex-1">
              Изтегли
            </Button>
          </div>
        </div>
      </section>

      <section className="flex flex-col gap-4">
        <h2 className="font-display text-xl font-semibold">Ако оставиш {base} монети една година</h2>
        <div className="flex h-48 items-end gap-1.5" role="img" aria-label={`След една година: ${Math.floor(top)} със сложна лихва срещу ${Math.floor(simple(base, BANK_WEEKLY_RATE, WEEKS))} с проста`}>
          {weeks.map((w) => (
            <div key={w} className="flex h-full flex-1 flex-col justify-end gap-1">
              <div className="rounded-t-md bg-lime" style={{ height: `${(compound(base, BANK_WEEKLY_RATE, Math.min(w, WEEKS)) / top) * 100}%` }} />
            </div>
          ))}
        </div>
        <div className="flex justify-between text-sm text-muted">
          <span>сега</span>
          <span>52 седмици</span>
        </div>
        <p className="leading-relaxed">
          Със сложна лихва ставаш <strong className="text-lime">{Math.floor(top)}</strong>, с проста лихва биха били{" "}
          <strong>{Math.floor(simple(base, BANK_WEEKLY_RATE, WEEKS))}</strong>. Разликата идва от{" "}
          <span className="text-lime">лихвата върху лихвата</span>. Изтегленото спира да расте.
        </p>
        <p className="rounded-2xl bg-surface p-4 text-sm leading-relaxed text-muted">
          {BANK_WEEKLY_RATE}% на седмица е игрова лихва, за да видиш ефекта бързо. Истинските банки дават много по-ниски лихви, и то годишни.
        </p>
      </section>
    </Shell>
  );
}

export function RulesScreen({ go }: { go: Go }) {
  const p = useProgress();
  const all = topics.flatMap((t) => t.lessons.map((l) => ({ key: lessonKey(t.id, l.id), rule: l.rule, title: l.title })));
  const mine = all.filter((r) => p.rules.includes(r.key));
  return (
    <Shell title="Моите правила" back="pateka" go={go}>
      {mine.length === 0 ? (
        <p className="text-lg text-muted">Тук се събират златните правила от всеки урок. Завърши първия урок и ще видиш първото.</p>
      ) : (
        <ol className="flex flex-col gap-3">
          {mine.map((r) => (
            <li key={r.key} className="rounded-3xl border-2 border-lime/50 bg-lime/5 p-5">
              <p className="font-display text-lg leading-snug font-semibold">{fill(r.rule)}</p>
              <p className="mt-1 text-sm text-muted">от „{r.title}“</p>
            </li>
          ))}
        </ol>
      )}
    </Shell>
  );
}

export function GlossaryScreen({ go }: { go: Go }) {
  const [q, setQ] = useState("");
  const list = glossary
    .filter((g) => (g.term + g.definition).toLowerCase().includes(q.toLowerCase()))
    .sort((a, b) => a.term.localeCompare(b.term, "bg"));
  return (
    <Shell title="Речник на парите" back="pateka" go={go}>
      <input
        type="search"
        value={q}
        onChange={(e) => setQ(e.target.value)}
        placeholder="Търси дума"
        aria-label="Търси в речника"
        className="min-h-12 rounded-2xl border border-line bg-surface px-4 text-base"
      />
      <dl className="flex flex-col gap-3">
        {list.map((g) => (
          <div key={g.id} className="rounded-2xl bg-surface p-5">
            <dt className="font-display font-semibold text-lime">{g.term}</dt>
            <dd className="mt-1 leading-relaxed">{fill(g.definition)}</dd>
          </div>
        ))}
      </dl>
    </Shell>
  );
}
