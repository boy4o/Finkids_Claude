"use client";

import { useSyncExternalStore } from "react";
import { round2 } from "./money";

// Прогресът живее само в браузъра на устройството: без сървър, без лични данни.

export const BANK_WEEKLY_RATE = 2; // % на седмица, игрова лихва
const WEEK_MS = 7 * 24 * 60 * 60 * 1000;
const KEY = "finkids:v1";

export type Progress = {
  v: 1;
  coins: number;
  done: Record<string, true>;
  rules: string[];
  bank: { balance: number; since: number };
  days: string[];
};

const empty = (): Progress => ({ v: 1, coins: 0, done: {}, rules: [], bank: { balance: 0, since: Date.now() }, days: [] });

let state: Progress | null = null;
const listeners = new Set<() => void>();
const SERVER: Progress = empty();

function load(): Progress {
  try {
    const raw = localStorage.getItem(KEY);
    if (raw) {
      const p = JSON.parse(raw) as Progress;
      if (p && p.v === 1) return accrue(p);
    }
  } catch {
    /* няма достъп до хранилището: започваме на чисто */
  }
  return empty();
}

function save(p: Progress) {
  state = p;
  try {
    localStorage.setItem(KEY, JSON.stringify(p));
  } catch {
    /* продължаваме само в паметта */
  }
  listeners.forEach((l) => l());
}

/** Начислява лихва за всяка пълна седмица от последното начисляване (сложна лихва). */
export function accrue(p: Progress, now = Date.now()): Progress {
  const weeks = Math.floor((now - p.bank.since) / WEEK_MS);
  if (weeks <= 0) return p;
  const balance = round2(p.bank.balance * (1 + BANK_WEEKLY_RATE / 100) ** weeks);
  return { ...p, bank: { balance, since: p.bank.since + weeks * WEEK_MS } };
}

const get = () => (state ??= load());

export function useProgress(): Progress {
  return useSyncExternalStore(
    (l) => {
      listeners.add(l);
      return () => listeners.delete(l);
    },
    get,
    () => SERVER,
  );
}

export const lessonKey = (topicId: string, lessonId: string) => `${topicId}/${lessonId}`;

const today = () => {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
};

export function completeLesson(key: string, rule: string, coins: number) {
  const p = get();
  const first = !p.done[key];
  save({
    ...p,
    coins: p.coins + (first ? coins : 0),
    done: { ...p.done, [key]: true },
    rules: p.rules.includes(key) ? p.rules : [...p.rules, key],
    days: p.days.includes(today()) ? p.days : [...p.days, today()],
  });
  return first ? coins : 0;
}

export function deposit(amount: number) {
  const p = accrue(get());
  const a = Math.min(Math.max(0, Math.floor(amount)), p.coins);
  if (!a) return;
  // нова вноска рестартира седмицата, за да не се начислява лихва за минало време
  save({ ...p, coins: p.coins - a, bank: { balance: round2(p.bank.balance + a), since: Date.now() } });
}

export function withdraw(amount: number) {
  const p = accrue(get());
  const a = Math.min(Math.max(0, Math.floor(amount)), Math.floor(p.bank.balance));
  if (!a) return;
  save({ ...p, coins: p.coins + a, bank: { ...p.bank, balance: round2(p.bank.balance - a) } });
}

export function resetProgress() {
  save(empty());
}

/**
 * Серия в дни. Един пропуснат ден на седмица се прощава („почивен ден“),
 * за да не наказваме прекъсване.
 */
export function streak(days: string[], now = new Date()): number {
  const set = new Set(days);
  const key = (d: Date) =>
    `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
  const d = new Date(now);
  if (!set.has(key(d))) d.setDate(d.getDate() - 1); // днешният ден още не е минал
  let count = 0;
  let lastRest = -Infinity;
  for (let i = 0; i < 400; i++) {
    if (set.has(key(d))) count++;
    else if (i - lastRest > 7 && count > 0) lastRest = i;
    else break;
    d.setDate(d.getDate() - 1);
  }
  return count;
}
