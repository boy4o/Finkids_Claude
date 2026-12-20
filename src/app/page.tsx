import { AppShell } from "@/components/AppShell";
import { FinMark } from "@/components/FinMark";
import { path, topics } from "@/content";
import { employeeContributionRate } from "@/content/params";
import { compound, eur, payslip } from "@/lib/money";
import { withBase } from "@/lib/base";

const FIRST_LESSON = `#urok-${topics[0].id}--${topics[0].lessons[0].id}`;

export default function Home() {
  return (
    <AppShell>
      <Landing />
    </AppShell>
  );
}

function Landing() {
  const p = payslip(1000);
  const rate = new Intl.NumberFormat("bg-BG", { maximumFractionDigits: 2 }).format(employeeContributionRate);

  return (
    <>
      <header className="mx-auto flex w-full max-w-6xl items-center gap-4 px-5 py-5">
        <a href="#" className="flex items-center gap-2.5 font-display text-lg font-semibold">
          <FinMark size={36} className="text-lime" />
          FinKids
        </a>
        <nav className="ml-auto flex items-center gap-1 sm:gap-3" aria-label="Основна навигация">
          <a href={withBase("/za-roditeli/")} className="min-h-11 content-center px-3 text-muted hover:text-ink">
            За родители
          </a>
          <a href="#pateka" className="min-h-11 content-center rounded-full bg-lime px-5 font-semibold text-bg hover:brightness-110">
            Влез
          </a>
        </nav>
      </header>

      <main className="flex flex-col overflow-x-clip">
        {/* Първи екран: заглавие + работещ урок като картина */}
        <section className="mx-auto grid w-full max-w-6xl items-center gap-10 px-5 pt-6 pb-16 md:grid-cols-[1.1fr_1fr] md:pt-12">
          <div className="flex flex-col gap-6">
            <p className="w-fit rounded-full bg-surface px-4 py-1.5 text-sm text-muted">За 14–18 години · без регистрация</p>
            <h1 className="font-display text-[2.1rem] leading-[1.08] font-semibold text-balance sm:text-5xl lg:text-6xl">
              Първата ти заплата няма да е 1 000 €.
            </h1>
            <p className="max-w-xl text-lg leading-relaxed text-muted">
              И това е нормално. FinKids обяснява парите с 5-минутни уроци и мини-игри: заплата, бюджет, банка, кредит и измами. На
              български, с истински числа за 2026 г.
            </p>
            <div className="flex flex-wrap gap-3">
              <a href={FIRST_LESSON} className="inline-flex min-h-12 items-center rounded-full bg-lime px-7 font-semibold text-bg hover:brightness-110">
                Започни първия урок
              </a>
              <a href="#pateka" className="inline-flex min-h-12 items-center rounded-full border border-line px-7 font-semibold hover:border-muted">
                Виж темите
              </a>
            </div>
          </div>

          <figure className="relative mx-auto w-full max-w-sm" aria-label="Пример от урок: колко остава от 1 000 € бруто">
            <div className="absolute -inset-6 -z-10 rounded-[3rem] bg-lime/10 blur-2xl" aria-hidden="true" />
            <div className="rounded-[2.5rem] border border-line bg-surface p-5 shadow-2xl">
              <div className="flex gap-1.5" aria-hidden="true">
                {Array.from({ length: 7 }, (_, i) => (
                  <span key={i} className={`h-1.5 flex-1 rounded-full ${i < 4 ? "bg-lime" : "bg-surface-2"}`} />
                ))}
              </div>
              <p className="mt-5 font-display text-sm font-semibold text-lime">Твой ход · Бруто и нето</p>
              <p className="mt-2 font-display text-xl leading-snug font-semibold">Колко ще получи Ния на ръка от 1 000 € бруто?</p>
              <div className="mt-4 rounded-3xl border border-line p-4">
                <Row label="Бруто по договор" value={eur(p.gross)} />
                <Row label={`Осигуровки ${rate}%`} value={"−" + eur(p.contributions)} tone="text-coral" />
                <Row label="Данък 10%" value={"−" + eur(p.tax)} tone="text-coral" />
                <div className="mt-2 flex justify-between border-t border-line pt-3 font-display text-lg font-semibold tabular-nums">
                  <span>На ръка</span>
                  <span className="text-lime">{eur(p.net)}</span>
                </div>
                <div className="mt-3 flex h-2.5 overflow-hidden rounded-full" aria-hidden="true">
                  <div className="bg-lime" style={{ width: `${(p.net / p.gross) * 100}%` }} />
                  <div className="bg-coral/80" style={{ width: `${(p.tax / p.gross) * 100}%` }} />
                  <div className="bg-coral/40" style={{ width: `${(p.contributions / p.gross) * 100}%` }} />
                </div>
              </div>
              <div className="mt-4 flex items-start gap-3">
                <FinMark size={32} className="shrink-0 text-lime" />
                <p className="rounded-2xl rounded-tl-sm bg-surface-2 px-4 py-3 text-sm leading-snug">
                  Почти една четвърт се удържа, преди парите да стигнат до теб.
                </p>
              </div>
            </div>
          </figure>
        </section>

        {/* Темите */}
        <section className="border-t border-line bg-surface/40">
          <div className="mx-auto w-full max-w-6xl px-5 py-16">
            <h2 className="font-display text-3xl leading-tight font-semibold sm:text-4xl">Шест теми за живота след училище</h2>
            <p className="mt-3 max-w-2xl text-lg text-muted">Всяка тема е 5 урока по 3–5 минути. Всички са отворени: започни от първата или от тази, която ти трябва сега.</p>
            <ol className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {path.map((s, i) => (
                <li key={s.title} className={`rounded-3xl p-6 ${s.topic ? "border border-line bg-surface" : "border border-line"}`}>
                  <p className="font-display text-sm font-semibold text-muted">Тема {i + 1}</p>
                  <p className="mt-1 font-display text-xl font-semibold">{s.title}</p>
                  {s.topic ? (
                    <>
                      <p className="mt-2 text-muted">{s.topic.summary}</p>
                      <a href={`#tema-${s.topic.id}`} className="mt-4 inline-flex min-h-11 items-center font-semibold text-lime hover:underline">
                        Отвори темата →
                      </a>
                    </>
                  ) : (
                    <p className="mt-2 text-muted">Скоро</p>
                  )}
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Как работи */}
        <section className="mx-auto w-full max-w-6xl px-5 py-16">
          <h2 className="font-display text-3xl leading-tight font-semibold sm:text-4xl">Не четеш за парите. Правиш нещо с тях.</h2>
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            <Step n="1" title="Урок от 7 карти" text="Ситуация, идея, едно истинско число и обрат. По едно нещо на екран, без стена от текст." />
            <Step n="2" title="Мини-игра" text="Оценяваш заплата, сортираш удръжки, избираш оферта, разпределяш бюджет. При грешка виждаш защо и опитваш пак." />
            <Step n="3" title="Банката на Фин" text="Спечелените ФинКойни растат със сложна лихва всяка седмица: 100 монети стават 280 за година. Изтеглиш ли ги, спират да растат.">
              <div className="mt-4 flex h-16 items-end gap-1" aria-hidden="true">
                {Array.from({ length: 14 }, (_, i) => Math.min(i * 4, 52)).map((w) => (
                  <span key={w} className="flex-1 rounded-t bg-lime" style={{ height: `${(compound(100, 2, w) / compound(100, 2, 52)) * 100}%` }} />
                ))}
              </div>
            </Step>
          </div>
        </section>

        {/* Доверие */}
        <section className="border-y border-line">
          <ul className="mx-auto grid w-full max-w-6xl gap-6 px-5 py-10 sm:grid-cols-2 lg:grid-cols-4">
            {[
              ["Без регистрация", "Прогресът стои само в твоето устройство."],
              ["Без лични данни", "Не питаме за име, имейл или телефон."],
              ["Без реклами по профил", "Никакво проследяване на непълнолетни."],
              ["Числа с източник", "Всяко число е актуално и с посочен източник."],
            ].map(([t, d]) => (
              <li key={t}>
                <p className="font-display font-semibold text-lime">{t}</p>
                <p className="mt-1 text-muted">{d}</p>
              </li>
            ))}
          </ul>
        </section>

        {/* Родители */}
        <section className="mx-auto grid w-full max-w-6xl gap-6 px-5 py-16 md:grid-cols-[1fr_auto] md:items-center">
          <div>
            <h2 className="font-display text-3xl leading-tight font-semibold">Родител сте?</h2>
            <p className="mt-3 max-w-2xl text-lg text-muted">
              Вижте какво точно учи тийнейджърът и как да продължите разговора вкъщи, без лекции.
            </p>
          </div>
          <a href={withBase("/za-roditeli/")} className="inline-flex min-h-12 w-fit items-center rounded-full border border-line px-7 font-semibold hover:border-muted">
            За родители
          </a>
        </section>
      </main>

      <footer className="border-t border-line">
        <div className="mx-auto flex w-full max-w-6xl flex-wrap items-center gap-4 px-5 py-8 text-sm text-muted">
          <span className="flex items-center gap-2 font-display font-semibold text-ink">
            <FinMark size={24} className="text-lime" /> FinKids
          </span>
          <span>Образователно съдържание, не финансов съвет. Данните са актуални за 2026 г.</span>
          <span className="ml-auto">© 2026 FinKids</span>
        </div>
      </footer>
    </>
  );
}

function Row({ label, value, tone = "text-ink" }: { label: string; value: string; tone?: string }) {
  return (
    <div className="flex justify-between py-1 text-sm tabular-nums">
      <span className="text-muted">{label}</span>
      <span className={tone}>{value}</span>
    </div>
  );
}

function Step({ n, title, text, children }: { n: string; title: string; text: string; children?: React.ReactNode }) {
  return (
    <div className="rounded-3xl bg-surface p-6">
      <span className="grid size-10 place-items-center rounded-full bg-lime font-display font-semibold text-bg">{n}</span>
      <p className="mt-4 font-display text-xl font-semibold">{title}</p>
      <p className="mt-2 leading-relaxed text-muted">{text}</p>
      {children}
    </div>
  );
}
