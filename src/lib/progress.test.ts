import { describe, expect, it } from "vitest";
import { accrue, streak, type Progress } from "./progress";

const WEEK = 7 * 24 * 60 * 60 * 1000;
const base = (balance: number, since: number): Progress => ({
  v: 1,
  coins: 0,
  done: {},
  rules: [],
  bank: { balance, since },
  days: [],
});

describe("Банката на Фин", () => {
  it("няма лихва преди да мине седмица", () => {
    expect(accrue(base(100, 0), WEEK - 1).bank.balance).toBe(100);
  });

  it("сложна лихва 2% за 3 седмици", () => {
    const p = accrue(base(100, 0), 3 * WEEK + 1000);
    expect(p.bank.balance).toBe(106.12);
    expect(p.bank.since).toBe(3 * WEEK);
  });
});

describe("серия", () => {
  const now = new Date(2026, 11, 20, 12);
  it("три поредни дни", () => {
    expect(streak(["2026-12-18", "2026-12-19", "2026-12-20"], now)).toBe(3);
  });
  it("днес още не е учено: броят се вчерашните", () => {
    expect(streak(["2026-12-18", "2026-12-19"], now)).toBe(2);
  });
  it("един пропуснат ден се прощава", () => {
    expect(streak(["2026-12-16", "2026-12-17", "2026-12-19", "2026-12-20"], now)).toBe(4);
  });
  it("два пропуснати дни прекъсват серията", () => {
    expect(streak(["2026-12-16", "2026-12-17", "2026-12-20"], now)).toBe(1);
  });
});
