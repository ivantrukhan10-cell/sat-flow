import { useEffect, useState } from "react";
import { motion } from "motion/react";
import {
  Calculator,
  Flag,
  Volume2,
  X,
  Check,
  ChevronRight,
  ArrowLeft,
  Bookmark,
  Maximize2,
} from "lucide-react";
import katex from "katex";
import confetti from "canvas-confetti";
import { Q } from "./english";
import { math, moduleSet, topics } from "./math";
import {
  date,
  duration,
  entry,
  Entry,
  pct,
  Report,
  session,
  Session,
  summaries,
} from "./model";
import { Bar, colors, Props } from "./home";
import { glossary } from "./words";
export type Screen = Props & {
  begin: (s: Session) => void;
  say: (s: string) => void;
  report: (r: Report) => void;
  notice: (s: string) => void;
};
export function Formula({ text }: { text: string }) {
  return (
    <div
      className="formula"
      dangerouslySetInnerHTML={{
        __html: katex.renderToString(text, { throwOnError: false }),
      }}
    />
  );
}
export function celebrate() {
  if (
    !matchMedia("(prefers-reduced-motion: reduce)").matches &&
    document.body.dataset.motion !== "off"
  )
    confetti({
      particleCount: 68,
      spread: 78,
      origin: { y: 0.68 },
      disableForReducedMotion: true,
    });
}
export function Results({
  r,
  begin,
  go,
}: {
  r: Report;
  begin: Screen["begin"];
  go: Props["go"];
}) {
  const rows = r.rows,
    correct = rows.filter((l) => l.ok).length,
    diag = r.title === "Диагностика",
    summary = summaries(
      diag
        ? rows.map((l, i) => ({
            ...l,
            q: {
              ...l.q,
              t:
                i < 8
                  ? "Грамматика"
                  : i < 13
                    ? "Лексика"
                    : i < 17
                      ? "Чтение"
                      : i < 22
                        ? "Арифметика"
                        : i < 27
                          ? "Алгебра"
                          : "Геометрия",
            },
          }))
        : rows,
    ),
    wrong = rows.filter((l) => !l.ok);
  return (
    <>
      <section className="panel stack">
        <small>
          {r.title} • {r.day}
        </small>
        <h1>{pct(correct, rows.length)}% верно</h1>
        <p>
          {correct} из {rows.length} заданий. Это учебная точность, не балл
          College Board.
        </p>
        {summary.map((t) => (
          <div key={t.t}>
            <div className="between">
              <b>{t.t}</b>
              {t.rate}%
            </div>
            <Bar value={t.rate} color={colors[t.s]} />
          </div>
        ))}
        <p>
          Сильные стороны:{" "}
          {summary
            .filter((t) => t.rate >= 80)
            .map((t) => t.t)
            .join(", ") || "нужно больше практики"}
          <br />
          Повторить:{" "}
          {summary
            .filter((t) => t.rate < 80)
            .map((t) => t.t)
            .join(", ") || "всё пройдено"}
        </p>
        <div className="wrap">
          {wrong.length > 0 && (
            <button
              className="primary"
              onClick={() =>
                begin(
                  session(
                    "Повторение",
                    wrong.map((l) => l.q),
                  ),
                )
              }
            >
              Начать с темы «{wrong[0].q.t}»
            </button>
          )}
          <button className="soft" onClick={() => go(1)}>
            Мой план
          </button>
        </div>
      </section>
      <h2>Разбор заданий</h2>
      {rows.map((l, i) => (
        <details className="panel" key={i}>
          <summary>
            {l.ok ? "✓" : "×"} {i + 1}. {l.q.t}
          </summary>
          <p>{l.q.p}</p>
          <p>
            Твой ответ: {l.x} · Верно: {l.q.a}
          </p>
          {l.q.e}
        </details>
      ))}
    </>
  );
}
export function Lesson(props: Screen & { now: number }) {
  const { d, set, go, modal, say, begin, notice, report, now } = props,
    s = d.session!,
    { i, qs, x, mode, rows } = s,
    q = qs[i],
    test = ["full", "test", "speed"].includes(mode),
    diag = mode === "diag",
    answer = x[i] || "",
    feedback = !test && !diag && rows[i],
    remaining = Math.max(0, Math.ceil((s.due - now) / 1000)),
    isBreak = mode === "break";
  const [help, H] = useState(""),
    [word, W] = useState(""),
    [demo, D] = useState(false);
  function change(v: Partial<Session>) {
    set({ session: { ...s, ...v } });
  }
  function choose(a: string) {
    if (!feedback) {
      const copy = x.slice();
      copy[i] = a;
      change({ x: copy });
    }
  }
  function advance(j: number) {
    H("");
    W("");
    change({
      i: j,
      hint: false,
      free: qs[j].s === 1 && (s.free || (!!x[j] && !qs[j].o.includes(x[j]))),
    });
  }
  function finish() {
    if (isBreak) {
      set({
        session: {
          ...session(s.title, moduleSet(2, 22, false), "", "full", 35, 2),
          rows,
        },
      });
      return;
    }
    const current = test ? qs.map((_, j) => entry(s, j)) : [],
      all = rows.concat(current);
    if (mode === "full" && s.m < 3) {
      const m = s.m + 1,
        hard = current.filter((l) => l.ok).length >= 0.65 * current.length;
      const next =
        m === 2
          ? session(s.title, qs, "", "break", 10, 2)
          : session(
              s.title,
              moduleSet(m, m === 1 ? 27 : 22, hard),
              "",
              "full",
              m === 1 ? 32 : 35,
              m,
            );
      set({
        session: { ...next, rows: all },
        logs: d.logs.concat(current.filter((l) => l.x !== "—")),
      });
      return;
    }
    const r = { title: s.title, rows: all, day: date() };
    set({
      session: null,
      logs: d.logs.concat(current.filter((l) => l.x !== "—")),
      done: s.key ? Array.from(new Set([...d.done, s.key])) : d.done,
      reports: diag || test ? [r, ...d.reports].slice(0, 20) : d.reports,
      last: q,
    });
    report(r);
    if (all.some((l) => l.ok)) celebrate();
  }
  function submit() {
    if (s.intro) {
      change({ intro: false });
      return;
    }
    if (test || feedback) {
      if (i < qs.length - 1) advance(i + 1);
      else if (
        !test ||
        confirm(
          "Завершить модуль? Неотвеченные задания будут учтены как ошибки.",
        )
      )
        finish();
      return;
    }
    if (!answer) return;
    const l = entry(s);
    if (d.sound && !diag) {
      try {
        const audio = new AudioContext(),
          osc = audio.createOscillator(),
          gain = audio.createGain();
        osc.frequency.value = l.ok ? 700 : 210;
        gain.gain.value = 0.045;
        osc.connect(gain).connect(audio.destination);
        osc.start();
        osc.stop(audio.currentTime + 0.16);
        osc.onended = () => audio.close();
      } catch {}
    }
    const updated = [...rows, l];
    if (diag && i === qs.length - 1) {
      const r = { title: s.title, rows: updated, day: l.day };
      set({
        logs: d.logs.concat(l),
        session: null,
        reports: [r, ...d.reports],
        last: q,
      });
      report(r);
      return;
    }
    H("");
    W("");
    set({
      session: { ...s, rows: updated, i: diag ? i + 1 : i, hint: false },
      last: q,
      logs: d.logs.concat(l),
    });
  }
  useEffect(() => {
    if (s.due && remaining === 0) finish();
  }, [now, s.due]);
  useEffect(() => {
    const key = (e: KeyboardEvent) => {
      if (e.repeat || isBreak || document.querySelector(".shade")) return;
      if (e.key === "Enter" && (e.target as HTMLElement).tagName !== "BUTTON") {
        e.preventDefault();
        submit();
      } else if (!s.intro && /^[1-4]$/.test(e.key) && !s.free)
        choose(q.o[+e.key - 1]);
    };
    window.addEventListener("keydown", key);
    return () => window.removeEventListener("keydown", key);
  });
  if (isBreak)
    return (
      <section className="panel center stack">
        <h1>Перерыв · {duration(remaining)}</h1>
        <p>Отдохни перед математикой.</p>
        <button className="primary" onClick={finish}>
          Перейти к математике
        </button>
      </section>
    );
  return (
    <div className="lesson stack">
      <div className="between">
        <button className="soft" onClick={() => go(0)}>
          <ArrowLeft size={17} /> Главная
        </button>
        {s.due > 0 && (
          <b className={remaining < 120 ? "red" : ""}>
            {remaining < 120 ? "Мало времени · " : ""}
            {duration(remaining)}
          </b>
        )}
        <button
          className="round"
          aria-label="Завершить занятие"
          onClick={() => {
            if (
              confirm(
                "Закрыть занятие без продолжения? Уже проверенные ответы сохранятся.",
              )
            ) {
              set({ session: null });
              go(0);
            }
          }}
        >
          <X />
        </button>
      </div>
      <section className="panel stack">
        <div className="between">
          <h2>
            {s.title}
            {mode === "full"
              ? " · " + (s.m < 2 ? "R&W" : "Math") + " " + ((s.m % 2) + 1)
              : ""}
          </h2>
          <b>
            {i + 1} / {qs.length}
          </b>
        </div>
        <Bar value={pct(i + Number(!!feedback), qs.length)} />
        {s.intro ? (
          <>
            <small>Коротко о теме • {q.t}</small>
            <h2>{q.h}</h2>
            <button className="soft" onClick={() => D(!demo)}>
              {demo ? "Скрыть пример" : "Посмотреть пример"}
            </button>
            {demo && (
              <div className="note">
                {q.p}
                <p>{q.e}</p>
              </div>
            )}
            <p>{qs.length} заданий • Без ограничения времени</p>
            <button className="primary" onClick={submit}>
              Начать практику <ChevronRight size={18} />
            </button>
          </>
        ) : (
          <motion.div
            key={i + "-" + s.m}
            className="stack"
            initial={{ opacity: 0, x: 14 }}
            animate={{ opacity: 1, x: 0 }}
          >
            <div className="between">
              <small>
                {test ? "Вопрос " + (i + 1) : q.t + " · Уровень " + q.d}
              </small>
              <div className="flex">
                {!test && (
                  <button
                    className="round"
                    onClick={() => say(q.p)}
                    aria-label="Озвучить"
                  >
                    <Volume2 size={20} />
                  </button>
                )}
                {q.s === 1 && (
                  <button className="soft" onClick={() => modal("calc")}>
                    <Calculator size={18} /> Формулы
                  </button>
                )}
                {test && (
                  <button
                    className="soft"
                    onClick={() =>
                      change({
                        flags: s.flags.includes(i)
                          ? s.flags.filter((j) => j !== i)
                          : [...s.flags, i],
                      })
                    }
                  >
                    <Flag
                      size={16}
                      fill={s.flags.includes(i) ? "currentColor" : "none"}
                    />
                    Review
                  </button>
                )}
              </div>
            </div>
            <div className="prompt" lang="en">
              {test || diag
                ? q.p
                : q.p.split(/([a-zA-Z]+)/g).map((v, k) =>
                    glossary[v.toLowerCase()] ? (
                      <button
                        className="term"
                        key={k}
                        onClick={() => W(v.toLowerCase())}
                      >
                        {v}
                      </button>
                    ) : (
                      v
                    ),
                  )}
            </div>
            {word && (
              <div className="note between">
                {word} — {glossary[word]}
                <button
                  className="soft"
                  onClick={() => {
                    set({ saved: Array.from(new Set([...d.saved, word])) });
                    notice("Сохранено в словаре");
                  }}
                >
                  <Bookmark size={17} />В словарь
                </button>
              </div>
            )}
            {q.f && !test && <Formula text={q.f} />}
            {q.s === 1 && !diag && !feedback && (
              <button
                className="text"
                onClick={() => {
                  const a = [...x];
                  a[i] = "";
                  change({ free: !s.free, x: a });
                }}
              >
                {s.free ? "Варианты ответа" : "Ввести число или дробь"}
              </button>
            )}
            {q.s === 1 && s.free ? (
              <input
                placeholder="Например, 0.5 или 1/2"
                value={answer}
                disabled={!!feedback}
                onChange={(e) => choose(e.target.value)}
              />
            ) : (
              <div className="options">
                {[...q.o, ...(diag ? ["Не знаю"] : [])].map((o, j) => (
                  <button
                    disabled={!!feedback}
                    key={o}
                    className={
                      feedback && o === q.a
                        ? "right"
                        : answer === o
                          ? feedback
                            ? "wrong"
                            : "selected"
                          : ""
                    }
                    onClick={(e) => {
                      choose(o);
                      e.currentTarget.blur();
                    }}
                  >
                    <b>{j + 1}</b>
                    {o}
                  </button>
                ))}
              </div>
            )}
            {!test && !diag && !feedback && (
              <>
                <div className="wrap">
                  {["Перевод", "Подсказка", "Объясни проще", "Flow AI"].map(
                    (v, j) => (
                      <button
                        key={v}
                        className="soft"
                        onClick={() => {
                          if (j === 3) {
                            go(7);
                            return;
                          }
                          H(help === v ? "" : v);
                          change({ hint: true });
                        }}
                      >
                        {help === v ? "Скрыть" : v}
                      </button>
                    ),
                  )}
                </div>
                {help && (
                  <div className="note">
                    {help === "Перевод"
                      ? q.r
                      : help === "Подсказка"
                        ? q.h
                        : q.e}
                  </div>
                )}
              </>
            )}
            {feedback && (
              <motion.div
                initial={feedback.ok ? { scale: 0.94 } : { x: -5 }}
                animate={feedback.ok ? { scale: 1 } : { x: [-5, 5, -3, 3, 0] }}
                className={"note " + (feedback.ok ? "right" : "wrong")}
              >
                <b>
                  {feedback.ok ? "Отлично! +10 XP" : "Попробуем ещё! +2 XP"} ·
                  Ответ: {q.a}
                </b>
                <p>{q.e}</p>
                {q.t === "Глагол to be" && (
                  <div className="stack" style={{ gap: 4, marginTop: 12 }}>
                    {q.o
                      .filter((o) => o !== q.a)
                      .map((o) => (
                        <p key={o}>
                          <b>{o}</b> —{" "}
                          {
                            (
                              {
                                am: "используется только с I (я).",
                                is: "нужен для he, she, it или одного предмета.",
                                are: "подходит для you, we, they и множественного числа.",
                                be: "начальная форма. Здесь нужна личная форма глагола.",
                              } as Record<string, string>
                            )[o]
                          }
                        </p>
                      ))}
                  </div>
                )}
                {!feedback.ok && (
                  <button className="text" onClick={() => go(7)}>
                    Я ничего не понимаю → Flow AI
                  </button>
                )}
              </motion.div>
            )}
            <div className="wrap">
              {test && i > 0 && (
                <button className="soft" onClick={() => advance(i - 1)}>
                  Назад
                </button>
              )}
              <button
                className="primary grow"
                disabled={!test && !feedback && !answer}
                onClick={submit}
              >
                {feedback || test || diag
                  ? i === qs.length - 1
                    ? "Завершить"
                    : "Далее"
                  : "Проверить"}{" "}
                <ChevronRight size={18} />
              </button>
            </div>
          </motion.div>
        )}
        {test && (
          <div className="wrap">
            {qs.map((_, j) => (
              <button
                className={
                  "num " + (i === j ? "selected" : x[j] ? "right" : "")
                }
                key={j}
                onClick={() => advance(j)}
              >
                {j + 1}
                {s.flags.includes(j) ? " ⚑" : ""}
              </button>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
export function Tools({ locked = false }: { locked?: boolean }) {
  const [x, X] = useState(""),
    [a, A] = useState(3),
    [b, B] = useState(5);
  function solve() {
    try {
      const parts: string[] = x.match(/\d*\.?\d+|[+*/-]/g) || [];
      if (parts.join("") !== x) throw Error();
      if (parts[0] === "-") parts.unshift("0");
      let total = 0,
        v = Number(parts[0]);
      for (let j = 1; j < parts.length; j += 2) {
        const y = Number(parts[j + 1]);
        if (parts[j] === "*") v *= y;
        else if (parts[j] === "/") v /= y;
        else {
          total += v;
          v = parts[j] === "-" ? -y : y;
        }
      }
      X(isFinite(total + v) ? String(+(total + v).toFixed(9)) : "Ошибка");
    } catch {
      X("Ошибка");
    }
  }
  return (
    <div className="stack">
      <h2>Калькулятор</h2>
      <input
        value={x}
        placeholder="0"
        onChange={(e) => X(e.target.value.replace(",", "."))}
      />
      <div className="keys">
        {"789/456*123-0.=+".split("").map((c) => (
          <button
            key={c}
            className="soft"
            onClick={() =>
              c === "=" ? solve() : X((x === "Ошибка" ? "" : x) + c)
            }
          >
            {c}
          </button>
        ))}
        <button className="soft" onClick={() => X("")}>
          AC
        </button>
        <button className="soft" onClick={() => X(x.slice(0, -1))}>
          ⌫
        </button>
        <button className="soft" onClick={() => X(String(Number(x) ** 2))}>
          x²
        </button>
        <button
          className="soft"
          onClick={() => X(String(Math.sqrt(Number(x))))}
        >
          √
        </button>
      </div>
      <details>
        <summary>Справочник формул</summary>
        {[
          "S=ab,\\ P=2(a+b)",
          "S_{△}=bh/2,\\ c^2=a^2+b^2",
          "S=\\pi r^2,\\ C=2\\pi r",
          "x=\\frac{-b\\pm\\sqrt{b^2-4ac}}{2a}",
          "\\sin A=\\frac{a}{c},\\ \\cos A=\\frac{b}{c}",
        ].map((t) => (
          <Formula key={t} text={t} />
        ))}
      </details>
      {!locked && (
        <>
          <h3>Математическая лаборатория</h3>
          <label>
            a = {a}
            <input
              type="range"
              min="1"
              max="10"
              value={a}
              onChange={(e) => A(+e.target.value)}
            />
          </label>
          <label>
            b = {b}
            <input
              type="range"
              min="1"
              max="10"
              value={b}
              onChange={(e) => B(+e.target.value)}
            />
          </label>
          Доля: {a}/10 = {a * 10}%<Bar value={a * 10} />
          <p>Прямоугольник a × b · Площадь {a * b}</p>
          <div
            style={{
              width: a * 16,
              height: b * 16,
              background: "#3193ff66",
              border: "2px solid var(--blue)",
            }}
          />
          Прямая y = {a}x + {b}
          <svg
            viewBox="-100 -100 200 200"
            style={{ height: 210, background: "var(--bg)" }}
          >
            <path d="M-100 0H100M0 -100V100" stroke="currentColor" />
            <line
              x1={-100}
              x2={100}
              y1={100 * a - 6 * b}
              y2={-100 * a - 6 * b}
              stroke="#168aff"
              strokeWidth={2}
            />
          </svg>
          <p>
            В Desmos введи y=ax+b и добавь ползунки. Меняй a для наклона, b для
            сдвига вверх.
          </p>
          <a href="https://www.desmos.com/calculator" target="_blank">
            Открыть Desmos ↗
          </a>
        </>
      )}
    </div>
  );
}
