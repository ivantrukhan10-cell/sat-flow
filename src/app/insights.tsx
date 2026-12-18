import { useState, useEffect } from "react";
import { motion } from "motion/react";
import { Trophy, LockKeyhole, Send, Copy, Sparkles } from "lucide-react";
import {
  awards,
  date,
  gap,
  levels,
  mistakes,
  pct,
  session,
  stats,
  summaries,
  thresholds,
} from "./model";
import { Bar, colors, Rings } from "./home";
import { Screen } from "./lesson";
import { eng, grammar, read, vocab } from "./english";
import { math, list, topics } from "./math";
import { glossary } from "./words";
export function Insights({ d, today, p }: Screen & { p: number }) {
  const [span, S] = useState(7),
    logs = d.logs.filter((l) => l.day >= date(1 - span)),
    { days, streak, lv, xp, progress } = stats(d, today),
    weekly = days.filter((v) => v >= date(-6)).length,
    sum = summaries(logs),
    secs = logs.reduce((s, l) => s + l.time, 0),
    counts = new Set(logs.map((l) => l.day)).size;
  if (p === 10)
    return (
      <>
        <section className="panel stack">
          <h2>
            {levels[lv]} · {xp} XP
          </h2>
          <Bar
            value={
              ((xp - thresholds[lv]) * 100) /
              ((thresholds[lv + 1] || xp + 1) - thresholds[lv])
            }
          />
          <p>
            Серия: {streak} дн. · Цель недели: {weekly} из 7 активных дней
          </p>
          <details>
            <summary>Все уровни</summary>
            {levels.map((n, i) => (
              <p key={i}>
                {n} · {thresholds[i]} XP
              </p>
            ))}
          </details>
        </section>
        <div className="grid">
          {awards(d).map((a) => (
            <div
              className={"panel flex " + (a.got ? "" : "locked")}
              key={a.name}
            >
              {a.got ? <Trophy color="#ffb13b" /> : <LockKeyhole />}
              <b>{a.name}</b>
            </div>
          ))}
        </div>
      </>
    );
  const vals = [
      ["Дней занятий", counts],
      ["Время", Math.floor(secs / 60) + " мин " + (secs % 60) + " с"],
      ["Заданий", logs.length],
      [
        "Точность",
        logs.length
          ? pct(logs.filter((l) => l.ok).length, logs.length) + "%"
          : "—",
      ],
      [
        "Слов на карточках",
        new Set(logs.filter((l) => l.card !== undefined).map((l) => l.card))
          .size,
      ],
      ["Исправлено", mistakes(logs).filter((e) => e.n >= 3).length],
      [
        "Время на ответ",
        logs.length ? Math.round(secs / logs.length) + " с" : "—",
      ],
      ["Получено XP", logs.reduce((s, l) => s + (l.ok ? 10 : 2), 0)],
    ],
    period = Math.min(span, Math.max(1, gap(today, d.start) + 1)),
    len = Math.min(14, period),
    bins = list(len, (i) =>
      logs.filter(
        (l) => Math.floor((gap(today, l.day) * len) / period) === len - i - 1,
      ),
    ),
    max = Math.max(1, ...bins.map((a) => a.length)),
    radar = ["Английский", "Алгебра", "Геометрия", "Словарь", "Чтение"].map(
      (n, i) => {
        const rows = logs.filter(
          (l) =>
            (l.q.s === 2
              ? 3
              : l.q.s === 0
                ? grammar.includes(l.q.t)
                  ? 0
                  : 4
                : [11, 12, 22, 23, 24, 25].includes(topics.indexOf(l.q.t))
                  ? 2
                  : 1) === i,
        );
        return pct(rows.filter((l) => l.ok).length, rows.length);
      },
    ),
    points = (v: number[]) =>
      v
        .map(
          (x, i) =>
            `${105 + x * 0.8 * Math.sin(i * 1.25664)},${105 - x * 0.8 * Math.cos(i * 1.25664)}`,
        )
        .join(" ");
  return (
    <>
      <div className="wrap">
        {[1, 7, 30, 90, 365, 9999].map((n, i) => (
          <button
            className={"soft " + (span === n ? "selected" : "")}
            key={n}
            onClick={() => S(n)}
          >
            {["Сегодня", "Неделя", "Месяц", "3 месяца", "Год", "Всё время"][i]}
          </button>
        ))}
      </div>
      <div className="grid metrics">
        {vals.map(([n, v]) => (
          <section className="panel" key={n}>
            <small>{n}</small>
            <h2>{v}</h2>
          </section>
        ))}
      </div>
      <section className="panel stack">
        <h2>Активность сегодня</h2>
        <div className="flex">
          <Rings progress={progress} />
          <div className="grow">
            Серия: {streak} дн. · {xp} XP
            <p>
              Программа:{" "}
              {(
                d.done.filter((k) => !k.includes("challenge")).length / 18.25
              ).toFixed(1)}
              %
            </p>
            <Bar
              value={
                d.done.filter((k) => !k.includes("challenge")).length / 18.25
              }
            />
          </div>
        </div>
      </section>
      {!logs.length ? (
        <div className="panel">
          За этот период пока нет ответов. Заверши первое задание для построения
          графиков.
        </div>
      ) : (
        <>
          <section className="panel">
            <h2>Задания и точность</h2>
            <small>
              Столбцы — задания, линия — доля верных ответов · {period} дн.
            </small>
            <svg viewBox="0 0 340 115" style={{ width: "100%" }}>
              {bins.map((a, i) => (
                <motion.rect
                  key={i}
                  x={((i + 0.25) * 340) / len}
                  width={170 / len}
                  rx="4"
                  animate={{
                    height: (100 * a.length) / max,
                    y: 108 - (100 * a.length) / max,
                  }}
                  fill="#60a7fc66"
                />
              ))}
              <motion.polyline
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                fill="none"
                stroke="#2ac496"
                strokeWidth="2"
                points={bins
                  .map(
                    (a, i) =>
                      `${((i + 0.5) * 340) / len},${108 - pct(a.filter((l) => l.ok).length, a.length)}`,
                  )
                  .join(" ")}
              />
              {bins.map((a, i) =>
                a.length ? (
                  <circle
                    key={i}
                    cx={((i + 0.5) * 340) / len}
                    cy={108 - pct(a.filter((l) => l.ok).length, a.length)}
                    r="3"
                    fill="#2ac496"
                  />
                ) : null,
              )}
            </svg>
            <div className="heat">
              {list(Math.min(365, span), (i) =>
                date(1 - Math.min(365, span) + i),
              ).map((v) => (
                <i
                  title={v}
                  key={v}
                  style={{
                    background: days.includes(v) ? "#2ac496" : "var(--track)",
                  }}
                />
              ))}
            </div>
          </section>
          <section className="panel stack">
            <h2>Карта знаний</h2>
            <svg viewBox="0 0 210 210" height="210">
              {[100, 75, 50, 25].map((n) => (
                <polygon
                  key={n}
                  points={points(radar.map(() => n))}
                  stroke="var(--muted)"
                  fill="none"
                  opacity=".35"
                />
              ))}
              <polygon
                points={points(radar)}
                stroke="#2588ff"
                fill="#2588ff55"
              />
              {["Язык", "Алгебра", "Геом.", "Слова", "Чтение"].map((n, i) => (
                <text
                  key={n}
                  x={105 + 87 * Math.sin(i * 1.2566)}
                  y={107 - 87 * Math.cos(i * 1.2566)}
                  fontSize="9"
                  fill="currentColor"
                  textAnchor="middle"
                >
                  {n}
                </text>
              ))}
            </svg>
            {sum.map((t) => (
              <div key={t.t}>
                <b>
                  {t.t} · {t.rate}%
                </b>
                <small>{t.advice}</small>
                <Bar value={t.rate} color={colors[t.s]} />
              </div>
            ))}
          </section>
        </>
      )}
    </>
  );
}
export function Assistant({ d, set, begin, go, notice }: Screen) {
  const [available, enable] = useState(false),
    [online, O] = useState(false),
    [busy, wait] = useState(false);
  useEffect(() => {
    fetch("/api/tutor")
      .then((r) => r.json())
      .then((v) => enable(v.enabled))
      .catch(() => {});
  }, []);
  const [input, I] = useState(""),
    s = d.session,
    locked = s && ["speed", "diag", "test", "full", "break"].includes(s.mode),
    base = locked ? null : s?.qs[s.i] || d.last,
    q = base || eng(0),
    last = d.logs.findLast((l) => l.q.p === q.p),
    choices = [
      "Объясни проще",
      "Переведи условие",
      "Дай подсказку",
      "Покажи решение по шагам",
      "Почему я ошибся?",
      "Дай похожую задачу",
      "Объясни на примере из жизни",
      "Проверь мои знания",
    ];
  async function ask(text: string) {
    const x = text.trim().toLowerCase();
    if (!x || busy) return;
    if (online) {
      wait(true);
      try {
        const res = await fetch("/api/tutor", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            prompt: `Уровень ${d.english}. ${q.p} Ответ: ${q.a}. Запрос: ${text}`,
          }),
        });
        if (!res.ok) throw Error();
        const data = await res.json();
        set({ chat: [...d.chat, [text, data.text]].slice(-40) });
        I("");
        return;
      } catch {
        notice("Модель недоступна. Использую офлайн-режим");
        O(false);
      } finally {
        wait(false);
      }
    }
    const m = topics.findIndex((t) => x.includes(t.toLowerCase().slice(0, 6))),
      g = grammar.findIndex((t) => x.includes(t.toLowerCase())),
      target = m >= 0 ? math(m) : g >= 0 ? eng(g) : q;
    let reply =
      "Я работаю по локальным правилам. Выбери действие, введи слово из словаря или название темы, например «Проценты».";
    if (/похож|проверь/.test(x)) {
      const j = topics.indexOf(target.t),
        k = grammar.indexOf(target.t);
      begin(
        session(
          "Практика Flow",
          list(3, (i) =>
            j >= 0
              ? math(j)
              : k >= 0
                ? eng(k, i + 1)
                : target.s === 2
                  ? vocab(i + 1)
                  : read(i + 1),
          ),
        ),
      );
      return;
    }
    if (glossary[x]) reply = glossary[x];
    else if (/перев/.test(x)) reply = target.r;
    else if (/подсказ/.test(x)) reply = target.h;
    else if (/ошиб/.test(x))
      reply =
        last && !last.ok
          ? `Ты выбрал «${last.x}». Верно: ${q.a}. ${q.e}`
          : "Для этого задания нет недавнего неверного ответа.";
    else if (/проще|пример|решени|шаг|объясн/.test(x) || m >= 0 || g >= 0)
      reply = target.h + "\n" + target.p + "\n" + target.e;
    set({ chat: [...d.chat, [text, reply]].slice(-40) });
    I("");
    setTimeout(
      () =>
        window.scrollTo({
          top: document.body.scrollHeight,
          behavior: "smooth",
        }),
      50,
    );
  }
  if (locked)
    return (
      <div className="panel stack">
        Во время теста подсказки отключены.
        <button className="primary" onClick={() => go(13)}>
          Вернуться
        </button>
      </div>
    );
  return (
    <>
      <section className="aiCard flex">
        <div className="orb">
          <Sparkles />
        </div>
        <div>
          <h2>{online ? "Онлайн-модель" : "Офлайн-помощник"}</h2>
          <small>
            {online
              ? "Запрос и условие передаются модели"
              : "Локальные объяснения и тренажёр"}
          </small>
          {available && (
            <button className="text" onClick={() => O(!online)}>
              {online ? "Работать локально" : "Подключить модель"}
            </button>
          )}
        </div>
      </section>
      <section className="panel stack">
        <div className="between">
          <b>
            {base ? "Текущее задание" : "Пример"} · {q.t}
          </b>
          {s && (
            <button className="text" onClick={() => go(13)}>
              К уроку
            </button>
          )}
        </div>
        <p>{q.p}</p>
        <div className="wrap">
          {choices.map((v) => (
            <button className="soft" key={v} onClick={() => ask(v)}>
              {v}
            </button>
          ))}
        </div>
        <button
          className="text"
          onClick={() => {
            navigator.clipboard
              .writeText(
                `Объясни по-русски для уровня ${d.english}: ${q.t}. ${q.p} ${q.o.join(" / ")}. Мой ответ: ${last?.x || "нет"}`,
              )
              .then(() => notice("Задание скопировано"))
              .catch(() => notice("Не удалось скопировать"));
            window.open("https://chatgpt.com/", "_blank", "noopener");
          }}
        >
          Скопировать задание и открыть ChatGPT ↗
        </button>
      </section>
      {d.chat.map(([a, b], i) => (
        <div className="stack chat" key={i}>
          <span>{a}</span>
          <p className="panel">{b}</p>
        </div>
      ))}
      {busy && <div className="skeleton" />}
      <form
        className="panel flex"
        onSubmit={(e) => {
          e.preventDefault();
          ask(input);
        }}
      >
        <input
          className="grow"
          placeholder="Тема, слово или вопрос"
          value={input}
          onChange={(e) => I(e.target.value)}
        />
        <button className="primary" aria-label="Отправить">
          <Send size={19} />
        </button>
      </form>
      {!!d.chat.length && (
        <button className="text" onClick={() => set({ chat: [] })}>
          Очистить историю
        </button>
      )}
    </>
  );
}
