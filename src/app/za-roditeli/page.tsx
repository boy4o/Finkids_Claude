// Обикновени връзки между страниците: статичният сайт работи на всеки хостинг и в превюто.
import type { Metadata } from "next";
import { FinMark } from "@/components/FinMark";
import { topics } from "@/content";
import { eur, payslip } from "@/lib/money";
import { withBase } from "@/lib/base";
import { fill } from "@/lib/tokens";

export const metadata: Metadata = {
  title: "За родители | FinKids",
  description: "Какво учи тийнейджърът във FinKids, как е устроен урокът и как да продължите разговора за пари вкъщи.",
};

const talks = [
  {
    topic: "Бруто и нето",
    q: "„Колко мислиш, че остава от 1 000 € бруто?“",
    tip: `Отговорът е ${eur(payslip(1000).net)}. Ако каже „1 000“, не поправяйте веднага: попитайте откъде идват пенсията и лекарят.`,
  },
  {
    topic: "Договор",
    q: "„Какво ще направиш, ако ти предложат повече пари без договор?“",
    tip: "Целта е да назове риска сам: без договор няма стаж, осигуровки и защита. Под 18 г. работата иска и разрешение от Инспекцията по труда.",
  },
  {
    topic: "Първата заплата",
    q: "„Колко от първата си заплата ще отделиш, преди да похарчиш нещо?“",
    tip: "Конкретен процент е по-добър от „ще спестя“. 10% е добро начало. Помогнете с цел и срок.",
  },
  {
    topic: "Абонаменти",
    q: "„Колко плащаме вкъщи за абонаменти на година?“",
    tip: "Сметнете заедно. Повечето семейства се изненадват. Нека тийнейджърът предложи кой да спре.",
  },
  {
    topic: "Кредит",
    q: "„Ако вноската е 140 € за 24 месеца, колко струва кредитът на 3 000 €?“",
    tip: "Целта е да гледа общата сума, а не вноската. Покажете ГПР в реален договор или оферта.",
  },
  {
    topic: "Измами",
    q: "„Какво ще направиш, ако ти звъня от непознат номер и искам пари?“",
    tip: "Договорете се за семейна дума за спешни случаи и правило: затваряме и звъним на познатия номер.",
  },
  {
    topic: "Реклами и инфлуенсъри",
    q: "„Кой плаща на човека, който ти препоръчва това?“",
    tip: "Не развалете удоволствието, а добавете един въпрос преди покупката.",
  },
];

export default function Parents() {
  return (
    <>
      <header className="mx-auto flex w-full max-w-5xl items-center gap-4 px-5 py-5">
        <a href={withBase("/")} className="flex items-center gap-2.5 font-display text-lg font-semibold">
          <FinMark size={36} className="text-lime" />
          FinKids
        </a>
        <a href={withBase("/#pateka")} className="ml-auto min-h-11 content-center rounded-full bg-lime px-5 font-semibold text-bg hover:brightness-110">
          Пробвайте урок
        </a>
      </header>

      <main className="mx-auto flex w-full max-w-5xl flex-col gap-16 px-5 pt-6 pb-20">
        <section className="flex flex-col gap-5">
          <h1 className="max-w-3xl font-display text-[1.85rem] leading-[1.1] font-semibold text-balance hyphens-auto sm:text-5xl sm:leading-[1.05]">
            Тийнейджърът учи за пари. Вие получавате повод за разговор.
          </h1>
          <p className="max-w-2xl text-lg leading-relaxed text-muted">
            FinKids е за 14–18 години: кратки уроци и мини-игри с истински числа за България. Финансовите навици се изграждат вкъщи,
            затова всеки урок завършва със задача от живота, а тук има въпроси, с които да продължите.
          </p>
        </section>

        <section className="grid gap-4 md:grid-cols-3">
          {[
            ["Урок от 7 карти", "Ситуация, идея, число, мини-игра, обрат, правило и задача вкъщи. 3–5 минути."],
            ["Грешката учи", "При грешен отговор тийнейджърът вижда верния, причината и опитва пак. Без наказания."],
            ["Числа с източник", "Заплати, данъци, гаранцията на влоговете и правата по кредит са актуални за 2026 г. Всеки урок посочва източниците си."],
          ].map(([t, d]) => (
            <div key={t} className="rounded-3xl bg-surface p-6">
              <p className="font-display text-lg font-semibold">{t}</p>
              <p className="mt-2 leading-relaxed text-muted">{d}</p>
            </div>
          ))}
        </section>

        <section>
          <h2 className="font-display text-3xl font-semibold">Какво се учи</h2>
          <p className="mt-3 max-w-2xl text-lg text-muted">Шест теми по 5 урока. Всеки урок завършва с едно правило, което тийнейджърът събира в своята колекция.</p>
          <div className="mt-6 grid gap-6 md:grid-cols-2">
            {topics.map((t, n) => (
              <div key={t.id} className="rounded-3xl border border-line p-6">
                <p className="text-sm text-muted">Тема {n + 1}</p>
                <p className="mt-1 font-display text-xl font-semibold">{t.title}</p>
                <ol className="mt-4 flex flex-col gap-2">
                  {t.lessons.map((l, i) => (
                    <li key={l.id} className="flex gap-3">
                      <span className="font-display font-semibold text-lime tabular-nums">{i + 1}</span>
                      <span>
                        {l.title} <span className="text-muted">· правило: „{fill(l.rule)}“</span>
                      </span>
                    </li>
                  ))}
                </ol>
              </div>
            ))}
          </div>
        </section>

        <section>
          <h2 className="font-display text-3xl font-semibold">Въпроси за вечеря</h2>
          <p className="mt-3 max-w-2xl text-lg text-muted">По един въпрос на тема. Задайте го при естествен повод и изслушайте отговора, преди да поправяте.</p>
          <div className="mt-6 grid gap-4 md:grid-cols-2">
            {talks.map((t) => (
              <article key={t.topic} className="rounded-3xl bg-surface p-6">
                <p className="text-sm font-semibold text-lime">{t.topic}</p>
                <p className="mt-2 font-display text-lg leading-snug font-semibold">{t.q}</p>
                <p className="mt-3 leading-relaxed text-muted">{t.tip}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="grid gap-6 rounded-3xl border border-line p-6 md:grid-cols-2 md:p-8">
          <div>
            <h2 className="font-display text-2xl font-semibold">Безопасност и данни</h2>
            <p className="mt-3 leading-relaxed text-muted">
              Не събираме име, имейл, телефон или местоположение. Прогресът се пази само в браузъра на устройството. Няма реклами на
              база профилиране, покупки с истински пари или платени подсказки.
            </p>
          </div>
          <div>
            <h2 className="font-display text-2xl font-semibold">Какво не е FinKids</h2>
            <p className="mt-3 leading-relaxed text-muted">
              Не е финансов съвет и не препоръчва конкретни продукти. Не замества разговора вкъщи, а му дава тема и правилни числа.
            </p>
          </div>
        </section>
      </main>

      <footer className="border-t border-line">
        <div className="mx-auto flex w-full max-w-5xl flex-wrap items-center gap-4 px-5 py-8 text-sm text-muted">
          <span>Образователно съдържание, не финансов съвет. Данните са актуални за 2026 г.</span>
          <span className="ml-auto">© 2026 FinKids</span>
        </div>
      </footer>
    </>
  );
}
