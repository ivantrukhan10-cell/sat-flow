import { useState } from "react";
import { motion } from "motion/react";
import { Star, Volume2, RotateCcw } from "lucide-react";
import { groups, words, glossary } from "./words";
import { date, stats } from "./model";
import { vocab } from "./english";
import { Screen, celebrate } from "./lesson";
import { Bar } from "./home";
export function Deck({
  d,
  set,
  today,
  say,
  notice,
  go,
  day,
}: Screen & { day: number }) {
  const [filter, F] = useState("Все"),
    [search, S] = useState(""),
    [flip, T] = useState(false),
    [selected, I] = useState(-1),
    [time, M] = useState(Date.now()),
    cards = d.cards,
    seen = Object.values(cards).filter((c) => c.day === today).length,
    previous = new Set(
      d.logs
        .filter((l) => l.card !== undefined && l.day < today)
        .map((l) => l.card),
    ),
    newCount = d.logs.filter(
      (l) => l.day === today && l.card !== undefined && !previous.has(l.card),
    ).length,
    due = words.map((_, i) => i).filter((i) => cards[i]?.next <= today),
    list = words
      .map((w, i) => ({ ...w, i }))
      .filter(
        (w) =>
          (filter === "Все" ||
            filter === w.group ||
            (filter === "Избранное" && d.stars.includes(w.i)) ||
            (filter === "Повторить" && due.includes(w.i))) &&
          (w.word + " " + w.ru).toLowerCase().includes(search.toLowerCase()),
      ),
    i =
      selected >= 0
        ? selected
        : ((newCount < d.count
            ? list.find((w) => !cards[w.i])?.i
            : undefined) ??
          list.find((w) => due.includes(w.i))?.i ??
          list.find((w) => !cards[w.i])?.i ??
          list.find((w) => cards[w.i]?.day !== today)?.i ??
          list[0]?.i),
    w = words[i];
  function rate(n: number) {
    const old = cards[i],
      step =
        n < 1
          ? 0
          : n === 1
            ? 0
            : n === 2
              ? Math.max(0, old?.step || 0)
              : Math.min(5, (old?.step ?? -1) + 1),
      interval = [1, 3, 7, 14, 30, 60][step];
    if (old?.day !== today) {
      const q = vocab(i),
        l = {
          q,
          x: n >= 2 ? q.a : "Не знаю",
          day: today,
          time: Math.max(
            1,
            Math.min(180, Math.round((Date.now() - time) / 1000)),
          ),
          hint: false,
          ok: n >= 2,
          card: i,
        };
      set({
        cards: { ...cards, [i]: { day: today, step, next: date(interval) } },
        logs: [...d.logs, l],
        done:
          seen + 1 >= d.count
            ? Array.from(new Set([...d.done, day + "-2"]))
            : d.done,
        last: q,
      });
      if (seen + 1 === d.count) celebrate();
      notice("Повторение через " + interval + " дн.");
    } else notice("Уже учтено сегодня");
    I(-1);
    T(false);
    M(Date.now());
  }
  function star(j: number) {
    set({
      stars: d.stars.includes(j)
        ? d.stars.filter((k) => k !== j)
        : d.stars.concat(j),
    });
  }
  return (
    <>
      <section className="panel stack">
        <div className="between">
          <h2>Слова дня</h2>
          <b>
            {seen} / {d.count}
          </b>
        </div>
        <small>
          Новых: {newCount} · К повторению: {due.length} · В базе:{" "}
          {words.length}
        </small>
        <Bar value={(seen / d.count) * 100} color="#ff9c28" />
        {seen >= d.count && (
          <div className="note between">
            Цель выполнена!
            <button className="text" onClick={() => go(0)}>
              К плану →
            </button>
          </div>
        )}
        <div className="wrap">
          <input
            className="grow"
            value={search}
            placeholder={`Поиск • ${words.length} слов`}
            onChange={(e) => {
              S(e.target.value);
              I(-1);
              T(false);
            }}
          />
          <select
            value={filter}
            onChange={(e) => {
              F(e.target.value);
              I(-1);
              T(false);
            }}
          >
            {["Все", "Избранное", "Повторить", ...groups].map((g) => (
              <option key={g}>{g}</option>
            ))}
          </select>
        </div>
        {w ? (
          <>
            <div className="between">
              <small>{w.group}</small>
              <div className="flex">
                <button
                  className="round"
                  aria-label="Озвучить"
                  onClick={() => say(w.word + ". " + w.en)}
                >
                  <Volume2 />
                </button>
                <button
                  className="round"
                  aria-label="В избранное"
                  onClick={() => star(i)}
                >
                  <Star fill={d.stars.includes(i) ? "#ffbd22" : "none"} />
                </button>
              </div>
            </div>
            <div style={{ perspective: 1000 }}>
              <motion.button
                className="flash"
                key={i}
                drag="x"
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={0.3}
                onDragEnd={(_, e) => {
                  if (Math.abs(e.offset.x) > 75) rate(e.offset.x > 0 ? 3 : 0);
                }}
                animate={{ rotateY: flip ? 180 : 0 }}
                transition={{ duration: 0.36 }}
                onClick={() => T(!flip)}
              >
                <span>
                  <h1>{w.word}</h1>
                  {w.en}
                  <small>Нажми, чтобы перевернуть</small>
                </span>
                <span>
                  <h1>{w.ru}</h1>
                  {w.tr}
                  <small>
                    {w.word} · {w.group}
                  </small>
                </span>
              </motion.button>
            </div>
            <div className="wrap">
              {["Не знаю", "Сложно", "Почти знаю", "Знаю"].map((v, j) => (
                <button
                  key={v}
                  className={(j === 3 ? "primary" : "soft") + " grow"}
                  onClick={() => rate(j)}
                >
                  {v}
                </button>
              ))}
            </div>
          </>
        ) : (
          <p>Слов по этому фильтру нет. Выбери другую категорию.</p>
        )}
      </section>
      {d.saved.length > 0 && (
        <section className="panel stack">
          <h2>Мои слова</h2>
          {d.saved.map((v) => (
            <div className="between" key={v}>
              <button onClick={() => say(v)}>
                {v} — {glossary[v]}
              </button>
              <button
                className="text"
                onClick={() => set({ saved: d.saved.filter((x) => x !== v) })}
              >
                Убрать
              </button>
            </div>
          ))}
        </section>
      )}
      <section className="panel">
        <h2>Словарь · {list.length}</h2>
        {list.map((w) => (
          <button
            key={w.word}
            className="task between"
            onClick={() => {
              I(w.i);
              T(false);
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
          >
            <b>{w.word}</b>
            <small>{w.ru}</small>
          </button>
        ))}
      </section>
    </>
  );
}
