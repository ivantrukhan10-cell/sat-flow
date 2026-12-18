import { useState } from "react";
import {
  BookOpen,
  Calculator,
  ChevronRight,
  CheckCircle2,
  Play,
  Clock,
  Flag,
  ArrowUpRight,
} from "lucide-react";
import { eng, extra, grammar, Q, read, vocab } from "./english";
import { diagnostic, list, math, topics } from "./math";
import { Bar, colors, Plan } from "./home";
import { Screen } from "./lesson";
import {
  date,
  exam,
  mistakes,
  plan,
  session,
  stages,
  stats,
  summaries,
} from "./model";
export function Course(props: Screen & { p: number }) {
  const { d, go, start, modal, today, begin, report, p } = props,
    { day, days } = stats(d, today),
    [sel, S] = useState(day),
    [diff, D] = useState(1),
    [filter, F] = useState("Все"),
    map = plan(sel, d),
    weak = summaries(d.logs).filter((t) => t.n >= 3 && t.rate < 80),
    errs = mistakes(d.logs),
    open = errs.filter((e) => e.n < 3);
  const startQ = (t: string, q: Q[], mode = "", min = 0) =>
    begin(session(t, q, "", mode, min));
  function practice(t: string) {
    const i = topics.indexOf(t),
      j = grammar.indexOf(t);
    startQ(
      t,
      i >= 0
        ? list(5, () => math(i, diff))
        : j >= 0
          ? list(5, (k) => eng(j, k))
          : t === "Лексика"
            ? list(5, (k) => vocab(k + day))
            : list(3, (k) => read(k + day)),
    );
  }
  const row = (n: string, subtitle: string, fn: () => void, s = 1) => (
    <button key={n} className="panel flex linkrow" onClick={fn}>
      <div className={"tile c" + s}>
        {s === 1 ? <Calculator /> : s === 0 ? <BookOpen /> : <Play />}
      </div>
      <div>
        <b>{n}</b>
        <small>{subtitle}</small>
      </div>
      <ChevronRight />
    </button>
  );
  if (p === 1 || p === 11)
    return (
      <>
        {p === 1 && (
          <>
            <div className="between">
              <h2>Мой маршрут</h2>
              <button className="soft" onClick={() => modal("intro")}>
                Настроить
              </button>
            </div>
            {!d.reports.some((r) => r.title === "Диагностика") &&
              row(
                "Диагностика знаний",
                "30 вопросов · без таймера",
                () => begin(session("Диагностика", diagnostic(), "", "diag")),
                3,
              )}
            {weak
              .slice(0, 2)
              .map((t) =>
                row(
                  t.t,
                  t.advice + " · " + t.rate + "%",
                  () => practice(t.t),
                  t.s,
                ),
              )}
          </>
        )}
        <section className="panel stack">
          <div className="between">
            <h2>{stages[map.stage]}</h2>
            <button className="text" onClick={() => S(day)}>
              Сегодня
            </button>
          </div>
          <div className="wrap">
            {stages.map((v, i) => (
              <button
                className={"soft grow " + (map.stage === i ? "selected" : "")}
                key={v}
                onClick={() => S(i * 90 + 1)}
              >
                {v}
              </button>
            ))}
          </div>
          <div className="between">
            <button
              disabled={sel <= 1}
              className="soft"
              onClick={() => S(Math.max(1, sel - 30))}
            >
              ←
            </button>
            <b>
              {date(
                Math.floor((sel - 1) / 30) * 30,
                new Date(d.start + "T12:00"),
              )
                .split("-")
                .reverse()
                .join(".")}
            </b>
            <button
              disabled={sel >= 361}
              className="soft"
              onClick={() => S(Math.min(365, sel + 30))}
            >
              →
            </button>
          </div>
          <div className="calendar">
            {list(30, (i) => Math.floor((sel - 1) / 30) * 30 + i + 1)
              .filter((i) => i <= 365)
              .map((i) => {
                const dt = date(i - 1, new Date(d.start + "T12:00"));
                return (
                  <button
                    title={dt}
                    onClick={() => S(i)}
                    key={i}
                    className={
                      "num " +
                      (sel === i
                        ? "selected"
                        : days.includes(dt) ||
                            d.done.some((k) => k.startsWith(i + "-"))
                          ? "right"
                          : "")
                    }
                  >
                    {p === 11 ? +dt.slice(-2) : i}
                  </button>
                );
              })}
          </div>
          <b>
            День {sel} · {date(sel - 1, new Date(d.start + "T12:00"))}
          </b>
          <p>
            Цель: {map.titles[0].toLowerCase()} и {map.titles[1].toLowerCase()}.{" "}
            {
              [
                "Собери базу без таймера.",
                "Закрепи правила на примерах.",
                "После урока пройди модуль на время.",
                "Проверь слабые места и разбери ошибки.",
              ][map.stage]
            }
          </p>
          {sel > 180 && (
            <button className="soft" onClick={() => go(6)}>
              К экзаменационным модулям
            </button>
          )}
        </section>
        <Plan {...props} day={sel} />
      </>
    );
  if (p === 2 || p === 3)
    return (
      <>
        {p === 2 ? (
          <section className="panel stack">
            <div className="between">
              <h2>Уровень задач</h2>
              <select value={diff} onChange={(e) => D(+e.target.value)}>
                {["Базовый", "Средний", "Высокий"].map((v, i) => (
                  <option value={i + 1} key={i}>
                    {v}
                  </option>
                ))}
              </select>
            </div>
            <button className="soft" onClick={() => modal("calc")}>
              Калькулятор · Формулы · Графики · Desmos
            </button>
          </section>
        ) : (
          <section className="panel">
            <h2>Английский от A1 до SAT</h2>
            <p>16 уроков • 100 упражнений • 20 текстов</p>
          </section>
        )}
        <div className="grid">
          {(p === 2 ? topics : grammar).map((n, i) =>
            row(
              n,
              (p === 2
                ? i <= 10 || i === 13 || i === 14 || i === 15
                  ? "Algebra"
                  : [11, 12, 22, 23, 24, 25].includes(i)
                    ? "Geometry and Trigonometry"
                    : [17, 18, 19, 28].includes(i)
                      ? "Problem-Solving and Data Analysis"
                      : "Advanced Math"
                : i < 8
                  ? "Foundation"
                  : "Development") + " · 5 заданий",
              () => practice(n),
              p === 2 ? 1 : 0,
            ),
          )}
          {p === 3 &&
            ["Порядок слов", "Поиск ошибок"].map((t, k) =>
              row(
                t,
                "10 упражнений",
                () =>
                  startQ(
                    t,
                    list(10, (i) => extra(i + 10 * k)),
                  ),
                0,
              ),
            )}
          {p === 3 &&
            list(4, (i) =>
              row(
                "Reading " + (i + 1),
                [
                  "Основы чтения",
                  "Information and Ideas",
                  "Craft and Structure",
                  "Анализ аргументов",
                ][i],
                () =>
                  startQ(
                    "Reading",
                    list(5, (j) => read(i * 5 + j)),
                  ),
                3,
              ),
            )}
        </div>
      </>
    );
  if (p === 5) {
    const mix = (n: number, k = day) =>
      list(n, (i) => (i % 2 ? math((i + k) % 12) : eng((i + k) % 8, k + i)));
    return (
      <div className="grid">
        {row(
          "Quick Practice",
          "6 заданий · 5–10 минут",
          () => startQ("Quick Practice", mix(6)),
          3,
        )}
        {row(
          "Focus Mode",
          "Только задания, без меню",
          () => startQ("Focus Mode", mix(8), "focus"),
          0,
        )}
        {row(
          "Speed Run",
          "10 заданий · 3 минуты",
          () => startQ("Speed Run", mix(10), "speed", 3),
          4,
        )}
        {row(
          "Daily Challenge",
          "Испытание дня " + day,
          () =>
            begin(
              session(
                "Daily Challenge",
                [
                  eng(day % 8, day),
                  math(day % 13, 1, day),
                  vocab(day),
                  read(day % 5),
                ],
                day + "-challenge",
              ),
            ),
          2,
        )}
        {row(
          "Review Mode",
          open.length + " ошибок для разбора",
          () => go(8),
          3,
        )}
        {row(
          "Easy Day",
          "3 слова, 2 задачи и 1 правило",
          () =>
            startQ("Easy Day", [
              vocab(day),
              vocab(day + 1),
              vocab(day + 2),
              math(0),
              math(1),
              eng(0, day),
            ]),
          0,
        )}
        {row(
          "Диагностика",
          "30 заданий",
          () => begin(session("Диагностика", diagnostic(), "", "diag")),
          3,
        )}
      </div>
    );
  }
  if (p === 6)
    return (
      <>
        <section className="panel stack">
          <h2>Digital SAT</h2>
          <p>
            98 заданий · 134 минуты и 10 минут перерыва. Reading & Writing — 2 ×
            32 минуты, Mathematics — 2 × 35 минут. Сложность второго модуля
            зависит от ответов в первом.
          </p>
          <p>Тренировочная симуляция. Таймер продолжает идти при выходе.</p>
          <button className="primary" onClick={() => begin(exam(134))}>
            Начать полный экзамен
          </button>
        </section>
        <div className="grid">
          {[5, 10, 15, 30, 32, 35].map((n) =>
            row(
              n === 32
                ? "Reading & Writing"
                : n === 35
                  ? "Mathematics"
                  : n + " минут",
              n >= 32 ? `Полный модуль · ${n} мин` : "Короткий тест",
              () => begin(exam(n, n === 35 ? 2 : 0)),
              n === 35 ? 1 : 0,
            ),
          )}
        </div>
        {d.reports.length > 0 && (
          <section className="panel stack">
            <h2>Результаты</h2>
            {d.reports.map((r, i) => (
              <button key={i} className="soft" onClick={() => report(r)}>
                {r.day} · {r.title} · {r.rows.filter((x) => x.ok).length}/
                {r.rows.length}
              </button>
            ))}
          </section>
        )}
        <section className="panel stack">
          <h2>Официальные ресурсы</h2>
          {[
            ["Bluebook", "https://bluebook.collegeboard.org/"],
            [
              "Khan Academy Digital SAT",
              "https://www.khanacademy.org/test-prep/digital-sat",
            ],
            [
              "College Board Question Bank",
              "https://satsuitequestionbank.collegeboard.org/",
            ],
            ["Desmos", "https://www.desmos.com/testing/digital_sat"],
          ].map(([n, url]) => (
            <a key={n} href={url} target="_blank">
              {n} ↗
            </a>
          ))}
        </section>
      </>
    );
  const filters = [
      "Все",
      "Английский",
      "Математика",
      "Словарь",
      "Недавние",
      "Частые",
      "Исправленные",
      "На сегодня",
    ],
    shown = errs.filter(
      (e) =>
        [
          true,
          e.l.q.s === 0,
          e.l.q.s === 1,
          e.l.q.s === 2,
          e.l.day >= date(-6),
          e.count > 2,
          e.n >= 3,
          e.n < 3 && e.next <= today,
        ][filters.indexOf(filter)],
    );
  return (
    <>
      <div className="between">
        <select value={filter} onChange={(e) => F(e.target.value)}>
          {filters.map((f) => (
            <option key={f}>{f}</option>
          ))}
        </select>
        {open.length > 0 && (
          <button
            className="primary"
            onClick={() =>
              startQ(
                "Повторение",
                open.map((e) => e.l.q),
              )
            }
          >
            Исправить все ошибки
          </button>
        )}
      </div>
      {shown.length === 0 && (
        <section className="panel stack">
          <h2>Ошибок здесь нет</h2>
          <p>
            После практики здесь появятся задания для повторения. Три верных
            решения подряд закрепят результат.
          </p>
          <button className="soft" onClick={() => go(5)}>
            К практике
          </button>
        </section>
      )}
      {shown.map(({ l, n, count, next }, i) => (
        <section className="panel stack" key={i}>
          <small>
            {l.q.t} • {l.day} · Попыток: {count} ·{" "}
            {n >= 3 ? "Исправлено" : "Повторить: " + next}
          </small>
          <b>{l.q.p}</b>
          <p>
            Твой ответ: {l.x} · Верно: {l.q.a}
          </p>
          {l.q.e}
          <button className="soft" onClick={() => startQ(l.q.t, [l.q])}>
            Повторить · {Math.min(3, n)}/3
          </button>
        </section>
      ))}
    </>
  );
}
