import { glossaryEntry, topic, type GlossaryEntry, type Topic } from "./schema";
import parvaRabota from "./topics/parva-rabota.json";
import glossaryRaw from "./glossary.json";

// Проверката срещу схемата се прави при зареждане: грешен файл спира компилацията.
export const topics: Topic[] = [topic.parse(parvaRabota)];

export const glossary: GlossaryEntry[] = glossaryRaw.map((g) => glossaryEntry.parse(g));

export const glossaryById = new Map(glossary.map((g) => [g.id, g]));

/** Темите на мисия „Свобода“ в реда на пътечката. Без `topic` = още не е готова. */
export const path: { title: string; topic?: Topic }[] = [
  { title: "Първа работа и заплата", topic: topics[0] },
  { title: "Пълният личен бюджет" },
  { title: "Банка за възрастни" },
  { title: "Резерв и сложна лихва" },
  { title: "Кредит и цената му" },
  { title: "Измами в ерата на AI" },
];

export function findLesson(topicId: string, lessonId: string) {
  const t = topics.find((x) => x.id === topicId);
  const index = t?.lessons.findIndex((l) => l.id === lessonId) ?? -1;
  return t && index >= 0 ? { topic: t, lesson: t.lessons[index], index } : undefined;
}
