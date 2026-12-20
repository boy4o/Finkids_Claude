"use client";

import { useState } from "react";
import type { Card, Lesson, Topic } from "@/content/schema";
import { completeLesson, lessonKey, useProgress } from "@/lib/progress";
import { topicColor } from "../FinMark";
import { fill } from "@/lib/tokens";
import { Rich } from "../Rich";
import { Button, Coins, FinSays } from "../ui";
import { Allocate } from "../games/Allocate";
import { Estimate } from "../games/Estimate";
import { Offer } from "../games/Offer";
import { Sort } from "../games/Sort";

const LABEL: Record<Card["kind"], string> = {
  situation: "Ситуация",
  idea: "Идея",
  number: "Числото",
  action: "Твой ход",
  twist: "Обрат",
  rule: "Правило",
  life: "В живота",
};

export const LESSON_COINS = 10;

export function LessonPlayer({ topic, lesson, index, go }: { topic: Topic; lesson: Lesson; index: number; go: (hash: string) => void }) {
  const progress = useProgress();
  const [step, setStep] = useState(0);
  const [gameBonus, setGameBonus] = useState<number | null>(null);
  const [answered, setAnswered] = useState<boolean | null>(null);
  const [earned, setEarned] = useState<number | null>(null);

  const card = lesson.cards[step];
  const tone = topicColor[topic.color];
  const canNext =
    (card.kind !== "action" || gameBonus !== null) && (card.kind !== "twist" || answered !== null);

  const next = () => {
    if (step < lesson.cards.length - 1) {
      setStep(step + 1);
      setAnswered(null);
      window.scrollTo({ top: 0 });
    } else {
      const got = completeLesson(lessonKey(topic.id, lesson.id), lesson.rule, LESSON_COINS + (gameBonus ?? 0));
      setEarned(got);
    }
  };

  const nextLesson = topic.lessons[index + 1];

  if (earned !== null) {
    return (
      <main className="mx-auto flex w-full max-w-xl flex-1 flex-col justify-center gap-8 px-5 py-10">
        <div className="anim-pop flex flex-col gap-4">
          <p className={`font-display text-sm font-semibold ${tone}`}>Урок {index + 1} от {topic.lessons.length} · завършен</p>
          <h1 className="font-display text-4xl leading-tight font-semibold">{lesson.title}</h1>
          <div className="rounded-3xl bg-surface-2 p-6">
            <p className="text-sm text-muted">Ново правило в „Моите правила“</p>
            <p className="mt-2 font-display text-xl leading-snug font-semibold">{fill(lesson.rule)}</p>
          </div>
          <p className="text-lg">
            {earned > 0 ? (
              <>
                Спечели <span className="font-display font-semibold text-amber">+{earned} ФинКойна</span>. Сложи ги в Банката на Фин и ще растат всяка седмица.
              </>
            ) : (
              "Повторението е полезно. ФинКойните се дават при първото минаване."
            )}
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          {nextLesson ? (
            <Button onClick={() => go(`urok-${topic.id}--${nextLesson.id}`)}>Следващ урок: {nextLesson.title}</Button>
          ) : (
            <Button onClick={() => go(`tema-${topic.id}`)}>Към темата</Button>
          )}
          <Button variant="ghost" onClick={() => go("banka")}>
            Към банката
          </Button>
        </div>
      </main>
    );
  }

  return (
    <div className="flex flex-1 flex-col">
      <header className="sticky top-0 z-30 border-b border-line bg-bg/90 backdrop-blur">
        <div className="mx-auto flex max-w-2xl items-center gap-4 px-5 py-3">
          <button type="button" onClick={() => go(`tema-${topic.id}`)} className="min-h-11 text-muted hover:text-ink" aria-label="Изход от урока">
            ✕
          </button>
          <div className="flex flex-1 gap-1.5" role="progressbar" aria-valuemin={1} aria-valuemax={7} aria-valuenow={step + 1} aria-label="Напредък в урока">
            {lesson.cards.map((c, i) => (
              <span key={i} className={`h-1.5 flex-1 rounded-full ${i <= step ? "bg-lime" : "bg-surface-2"}`} />
            ))}
          </div>
          <Coins value={progress.coins} />
        </div>
      </header>

      <main className="mx-auto flex w-full max-w-2xl flex-1 flex-col gap-6 px-5 pt-6 pb-32">
        <p className={`font-display text-sm font-semibold ${tone}`}>
          {LABEL[card.kind]} · {lesson.title}
        </p>

        <div key={step} className="anim-rise flex flex-col gap-6">
          <CardBody
            card={card}
            lesson={lesson}
            answered={answered}
            onAnswer={setAnswered}
            onGameDone={(first) => setGameBonus((b) => b ?? (first ? 5 : 2))}
          />
          {card.fin && card.kind !== "action" && <FinSays tone={tone}>{card.fin}</FinSays>}
          {card.kind === "action" && card.fin && gameBonus === null && <FinSays tone={tone}>{card.fin}</FinSays>}
        </div>
      </main>

      <footer className="fixed inset-x-0 bottom-0 z-30 border-t border-line bg-bg/95 backdrop-blur">
        <div className="mx-auto flex max-w-2xl items-center gap-3 px-5 py-4">
          {step > 0 && (
            <Button variant="ghost" onClick={() => setStep(step - 1)} aria-label="Предишна карта" className="px-4">
              ←
            </Button>
          )}
          <Button onClick={next} disabled={!canNext} className="flex-1">
            {step === lesson.cards.length - 1 ? "Завърши урока" : canNext ? "Напред" : card.kind === "twist" ? "Отговори, за да продължиш" : "Реши задачата"}
          </Button>
        </div>
      </footer>
    </div>
  );
}

function CardBody({
  card,
  lesson,
  answered,
  onAnswer,
  onGameDone,
}: {
  card: Card;
  lesson: Lesson;
  answered: boolean | null;
  onAnswer: (v: boolean) => void;
  onGameDone: (firstTry: boolean) => void;
}) {
  switch (card.kind) {
    case "situation":
    case "idea":
      return (
        <>
          <h1 className="font-display text-3xl leading-tight font-semibold sm:text-4xl">{card.title}</h1>
          <div className="flex flex-col gap-3 text-lg leading-relaxed">
            {card.body.map((b) => (
              <p key={b}>
                <Rich text={b} />
              </p>
            ))}
          </div>
        </>
      );
    case "number":
      return (
        <>
          <h1 className="font-display text-2xl leading-tight font-semibold">{card.title}</h1>
          <div className="rounded-3xl bg-surface-2 p-6 sm:p-8">
            <p className="font-display text-5xl leading-none font-semibold text-lime sm:text-6xl">
              <Rich text={card.figure} />
            </p>
            <p className="mt-4 text-lg leading-relaxed">
              <Rich text={card.caption} />
            </p>
          </div>
        </>
      );
    case "action": {
      const g = card.game;
      if (g.type === "estimate") return <Estimate game={g} onDone={onGameDone} />;
      if (g.type === "sort") return <Sort game={g} onDone={onGameDone} />;
      if (g.type === "offer") return <Offer game={g} onDone={onGameDone} />;
      return <Allocate game={g} onDone={onGameDone} />;
    }
    case "twist":
      return (
        <>
          <h1 className="font-display text-3xl leading-tight font-semibold sm:text-4xl">{card.title}</h1>
          <div className="flex flex-col gap-3 text-lg leading-relaxed">
            {card.body.map((b) => (
              <p key={b}>
                <Rich text={b} />
              </p>
            ))}
          </div>
          <div className="rounded-3xl border border-line p-5">
            <p className="font-semibold">
              <Rich text={card.question.text} />
            </p>
            <div className="mt-4 grid grid-cols-2 gap-3">
              {[true, false].map((v) => (
                <button
                  key={String(v)}
                  type="button"
                  disabled={answered !== null}
                  onClick={() => onAnswer(v)}
                  className={`min-h-12 rounded-full border-2 font-semibold transition ${
                    answered === null
                      ? "border-line hover:border-lime"
                      : v === card.question.answer
                        ? "border-lime bg-lime/15"
                        : answered === v
                          ? "border-coral bg-coral/15"
                          : "border-line opacity-50"
                  }`}
                >
                  {v ? "Да" : "Не"}
                </button>
              ))}
            </div>
            {answered !== null && (
              <p className="anim-rise mt-4 leading-relaxed">
                <span className={`font-semibold ${answered === card.question.answer ? "text-lime" : "text-coral"}`}>
                  {answered === card.question.answer ? "Точно. " : "Не съвсем. "}
                </span>
                <Rich text={card.question.explain} />
              </p>
            )}
          </div>
        </>
      );
    case "rule":
      return (
        <>
          <h1 className="font-display text-2xl font-semibold">Запомни</h1>
          <blockquote className="rounded-3xl border-2 border-lime/60 bg-lime/10 p-6 font-display text-2xl leading-snug font-semibold sm:p-8 sm:text-3xl">
            {fill(lesson.rule)}
          </blockquote>
          <p className="text-muted">Отива в „Моите правила“, когато завършиш урока.</p>
        </>
      );
    case "life":
      return (
        <>
          <h1 className="font-display text-3xl leading-tight font-semibold sm:text-4xl">{card.title}</h1>
          <p className="rounded-3xl bg-surface-2 p-6 text-lg leading-relaxed">
            <Rich text={card.task} />
          </p>
          <p className="text-sm text-muted">
            Източник на числата:{" "}
            {lesson.sources.map((s, i) => (
              <span key={s.url}>
                {i > 0 && ", "}
                <a href={s.url} target="_blank" rel="noreferrer" className="underline underline-offset-2 hover:text-ink">
                  {s.label}
                </a>
              </span>
            ))}
            . Валидно от {lesson.validFrom.split("-").reverse().join(".")} г.
          </p>
        </>
      );
  }
}
