import { glossaryEntry, topic, type GlossaryEntry, type Topic } from "./schema";
import parvaRabota from "./topics/parva-rabota.json";
import palenBudzhet from "./topics/palen-budzhet.json";
import banka from "./topics/banka.json";
import rezervILihva from "./topics/rezerv-i-lihva.json";
import kredit from "./topics/kredit.json";
import izmami from "./topics/izmami.json";
import glossaryRaw from "./glossary.json";

// Проверката срещу схемата се прави при зареждане: грешен файл спира компилацията.
export const topics: Topic[] = [parvaRabota, palenBudzhet, banka, rezervILihva, kredit, izmami].map((t) => topic.parse(t));

export const glossary: GlossaryEntry[] = glossaryRaw.map((g) => glossaryEntry.parse(g));

export const glossaryById = new Map(glossary.map((g) => [g.id, g]));

/** Темите на мисия „Свобода“ в реда на пътечката. Без `topic` = още не е готова. */
export const path: { title: string; topic?: Topic }[] = topics.map((t) => ({ title: t.title, topic: t }));

export function findLesson(topicId: string, lessonId: string) {
  const t = topics.find((x) => x.id === topicId);
  const index = t?.lessons.findIndex((l) => l.id === lessonId) ?? -1;
  return t && index >= 0 ? { topic: t, lesson: t.lessons[index], index } : undefined;
}
