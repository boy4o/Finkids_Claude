import { z } from "zod";

// Схема на урок. Всеки урок е един JSON файл; компилацията спира, ако файлът не я спазва.
// Текстовете могат да съдържат:
//   [[термин]] или [[текст|термин]] — връзка към речника
//   {net:1000}, {mrz} и т.н. — числа, изчислени от params.ts (виж lib/tokens.ts)

const text = z.string().min(1);
const shortBody = z.array(text).min(1).max(3);

const source = z.object({ label: text, url: z.string().url() });

/** Число, изчислено от параметрите: сума от фиш или параметър. */
export const expr = z.union([
  z.number(),
  z.object({ ref: z.enum(["net", "gross", "contrib", "tax", "deduct"]), gross: z.union([z.number(), z.literal("mrz")]) }),
  z.object({ ref: z.literal("param"), key: z.enum(["minMonthlyWage", "minHourlyWage"]) }),
  z.object({ ref: z.literal("floor"), of: z.lazy((): z.ZodTypeAny => expr) }),
  z.object({ ref: z.literal("mul"), a: z.number(), b: z.number() }),
  z.object({ ref: z.literal("compound"), principal: z.number(), ratePct: z.number(), periods: z.number() }),
  z.object({ ref: z.literal("loanTotal"), principal: z.number(), annualRatePct: z.number(), months: z.number() }),
  z.object({ ref: z.literal("monthsToRepay"), debt: z.number(), annualRatePct: z.number(), monthly: z.number() }),
  z.object({ ref: z.literal("rule72"), ratePct: z.number() }),
]);
export type Expr = z.infer<typeof expr>;

const estimateGame = z.object({
  type: z.literal("estimate"),
  prompt: text,
  min: z.number(),
  max: z.number(),
  step: z.number().positive(),
  answer: expr,
  tolerance: z.number().positive(),
  /** Показва разбивка на фиш за тази брутна сума след отговора */
  breakdownGross: z.union([z.number(), z.literal("mrz")]).optional(),
  /** Мерна единица на отговора: евро (по подразбиране), месеци или години */
  unit: z.enum(["eur", "months", "years"]).optional(),
  /** Подсказка след първия грешен опит; без нея се показва обща */
  hint: text.optional(),
  explain: text,
});

const sortGame = z.object({
  type: z.literal("sort"),
  prompt: text,
  bins: z.tuple([text, text]),
  items: z
    .array(z.object({ text, bin: z.union([z.literal(0), z.literal(1)]), why: text }))
    .min(4)
    .max(8),
});

const offerGame = z.object({
  type: z.literal("offer"),
  prompt: text,
  offers: z
    .array(z.object({ title: text, lines: z.array(text).min(1).max(4), hidden: text, best: z.boolean() }))
    .min(2)
    .max(3)
    .refine((o) => o.filter((x) => x.best).length === 1, "Точно една оферта трябва да е най-добра"),
  explain: text,
});

const allocateGame = z.object({
  type: z.literal("allocate"),
  prompt: text,
  total: expr,
  step: z.number().positive(),
  buckets: z.array(z.object({ id: z.string(), label: text })).min(3).max(5),
  rules: z.array(
    z.object({
      bucket: z.string(),
      minPct: z.number().optional(),
      minAmount: z.number().optional(),
      message: text,
    }),
  ),
  explain: text,
});

export const game = z.discriminatedUnion("type", [estimateGame, sortGame, offerGame, allocateGame]);
export type Game = z.infer<typeof game>;

const fin = text.optional();

export const card = z.discriminatedUnion("kind", [
  z.object({ kind: z.literal("situation"), title: text, body: shortBody, fin }),
  z.object({ kind: z.literal("idea"), title: text, body: shortBody, fin }),
  z.object({ kind: z.literal("number"), title: text, figure: text, caption: text, fin }),
  z.object({ kind: z.literal("action"), game, fin }),
  z.object({
    kind: z.literal("twist"),
    title: text,
    body: shortBody,
    question: z.object({ text, answer: z.boolean(), explain: text }),
    fin,
  }),
  z.object({ kind: z.literal("rule"), fin }),
  z.object({ kind: z.literal("life"), title: text, task: text, fin }),
]);
export type Card = z.infer<typeof card>;

const order = ["situation", "idea", "number", "action", "twist", "rule", "life"] as const;

export const lesson = z
  .object({
    id: z.string().regex(/^[a-z0-9-]+$/),
    title: text,
    minutes: z.number().int().min(2).max(6),
    rule: text.refine((r) => r.split(/\s+/).length <= 12, "Правилото е до 12 думи"),
    cards: z.array(card).length(7),
    sources: z.array(source).min(1),
    validFrom: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  })
  .refine((l) => l.cards.every((c, i) => c.kind === order[i]), "Картите са в реда: " + order.join(", "));
export type Lesson = z.infer<typeof lesson>;

export const topic = z.object({
  id: z.string().regex(/^[a-z0-9-]+$/),
  title: text,
  summary: text,
  color: z.enum(["lime", "violet", "coral", "sky", "amber", "pink"]),
  lessons: z.array(lesson).length(5),
});
export type Topic = z.infer<typeof topic>;

export const glossaryEntry = z.object({ id: z.string(), term: text, definition: text });
export type GlossaryEntry = z.infer<typeof glossaryEntry>;
