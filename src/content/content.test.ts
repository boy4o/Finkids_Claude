import { describe, expect, it } from "vitest";
import { evalExpr, fill } from "@/lib/tokens";
import { glossaryById, topics } from "./index";

// Обхожда всеки текст в урока, за да хване непознати токени и термини без речник.
function strings(value: unknown): string[] {
  if (typeof value === "string") return [value];
  if (Array.isArray(value)) return value.flatMap(strings);
  if (value && typeof value === "object") return Object.values(value).flatMap(strings);
  return [];
}

describe("съдържание", () => {
  for (const t of topics) {
    for (const l of t.lessons) {
      it(`${t.id}/${l.id}: всички токени се попълват`, () => {
        for (const s of strings(l)) expect(() => fill(s)).not.toThrow();
      });

      it(`${t.id}/${l.id}: всеки [[термин]] е в речника`, () => {
        for (const s of strings(l)) {
          for (const m of s.matchAll(/\[\[([^\]|]+)(?:\|([^\]]+))?\]\]/g)) {
            const id = (m[2] ?? m[1]).toLowerCase();
            expect(glossaryById.has(id), `липсва в речника: ${id}`).toBe(true);
          }
        }
      });

      it(`${t.id}/${l.id}: верният отговор е в обхвата на играта`, () => {
        const action = l.cards[3];
        if (action.kind !== "action") throw new Error("4-тата карта трябва да е действие");
        const g = action.game;
        if (g.type === "estimate") {
          const a = evalExpr(g.answer);
          expect(a).toBeGreaterThanOrEqual(g.min);
          expect(a).toBeLessThanOrEqual(g.max);
        }
        if (g.type === "allocate") {
          const total = evalExpr(g.total);
          expect(total % g.step).toBe(0);
          for (const r of g.rules) expect(g.buckets.some((b) => b.id === r.bucket)).toBe(true);
        }
      });
    }
  }
});

describe("речник", () => {
  it("всички токени в речника се попълват", () => {
    for (const g of glossaryById.values()) expect(() => fill(g.definition)).not.toThrow();
  });
});
