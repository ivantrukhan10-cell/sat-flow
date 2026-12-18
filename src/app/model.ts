import { eng, grammar, Q, read, vocab } from "./english";
import { correct, list, math, moduleSet, topics } from "./math";
export function date(offset = 0, from = new Date()) {
  const d = new Date(from);
  d.setDate(d.getDate() + offset);
  return [
    d.getFullYear(),
    String(d.getMonth() + 1).padStart(2, "0"),
    String(d.getDate()).padStart(2, "0"),
  ].join("-");
}
export const gap = (a: string, b: string) =>
  Math.round((Date.parse(a) - Date.parse(b)) / 86400000);
export const pct = (a: number, b: number) =>
  b ? Math.round((100 * a) / b) : 0;
export const levels =
    "Beginner Explorer Learner Builder Thinker Analyst Scholar Expert Master SAT-Legend".split(
      " ",
    ),
  thresholds = [0, 500, 1500, 3000, 5000, 8000, 12000, 18000, 25000, 35000];
export const stages = ["Foundation", "Development", "SAT Mode", "Mastery"];
export const defaults = {
  name: "Алекс",
  avatar: "",
  goal: 1400,
  exam: date(365),
  start: date(),
  minutes: 40,
  count: 5,
  english: "A1–A2",
  math: "Начальный",
  theme: "Светлая",
  sound: false,
  voice: true,
  motion: true,
  notify: false,
  size: 16,
  setup: false,
  logs: [] as Entry[],
  done: [] as string[],
  stars: [] as number[],
  saved: [] as string[],
  cards: {} as Record<number, { next: string; step: number; day: string }>,
  chat: [] as string[][],
  session: null as Session | null,
  last: null as Q | null,
  reports: [] as Report[],
};
export type Data = typeof defaults;
export type Entry = {
  q: Q;
  x: string;
  ok: boolean;
  time: number;
  day: string;
  hint: boolean;
  card?: number;
};
export type Report = { title: string; rows: Entry[]; day: string };
export type Session = {
  title: string;
  qs: Q[];
  i: number;
  key: string;
  x: string[];
  rows: Entry[];
  flags: number[];
  due: number;
  mode: string;
  m: number;
  intro: boolean;
  hint: boolean;
  elapsed: number[];
  free: boolean;
};
export function session(
  title: string,
  qs: Q[],
  key = "",
  mode = "",
  minutes = 0,
  m = 0,
): Session {
  return {
    title,
    qs,
    key,
    i: 0,
    x: [],
    rows: [],
    flags: [],
    due: minutes ? Date.now() + minutes * 60000 : 0,
    mode,
    m,
    intro: !mode,
    hint: false,
    elapsed: [],
    free: false,
  };
}
export function exam(n: number, m = 0) {
  return session(
    n === 134
      ? "Digital SAT"
      : n === 32
        ? "Reading & Writing"
        : n === 35
          ? "Mathematics"
          : `Тест • ${n} мин`,
    n >= 32
      ? moduleSet(m, m === 2 ? 22 : 27, false)
      : list(n, (i) =>
          i % 2 ? math(i % 24) : i % 4 ? read(i % 20) : eng(i % 16, i),
        ),
    "",
    n === 134 ? "full" : "test",
    n === 134 ? 32 : n,
    m,
  );
}
export function entry(s: Session, i = s.i): Entry {
  const q = s.qs[i],
    x = s.x[i] || "—";
  return {
    q,
    x,
    day: date(),
    ok: correct(q, x),
    hint: s.hint,
    time: s.elapsed[i] || 1,
  };
}
export function summaries(logs: Entry[]) {
  const map = new Map<string, Entry[]>();
  for (const l of logs) {
    const a = map.get(l.q.t) || [];
    a.push(l);
    map.set(l.q.t, a);
  }
  return Array.from(map, ([t, rows]) => {
    const recent = rows.slice(-15),
      n = recent.length,
      rate = pct(recent.filter((r) => r.ok).length, n),
      cost = recent.filter((r) => r.hint || r.time > 90 * r.q.d).length / n;
    const advice =
      n < 3
        ? "Ещё несколько заданий"
        : rate < 40
          ? "Вернуться к основам"
          : rate < 60
            ? "Теория и простая практика"
            : rate < 80
              ? "Закрепление"
              : rate < 90
                ? "Повысить сложность"
                : "Проверка следующего уровня";
    return {
      t,
      n,
      rate,
      advice,
      d: n < 3 ? 0 : rate < 60 ? 1 : rate < 80 || cost > 0.4 ? 2 : 3,
      s: rows[0].q.s,
    };
  }).sort((a, b) => a.rate - b.rate);
}
export function mistakes(logs: Entry[]) {
  const map = new Map<
    string,
    { l: Entry; n: number; count: number; next: string }
  >();
  for (const l of logs) {
    const id = l.q.t + l.q.p,
      old = map.get(id);
    if (!l.ok)
      map.set(id, { l, n: 0, count: (old?.count || 0) + 1, next: l.day });
    else if (old)
      map.set(id, {
        ...old,
        n: old.n + 1,
        count: old.count + 1,
        next: date(old.n ? 7 : 1, new Date(l.day + "T12:00")),
      });
  }
  return [...map.values()].reverse();
}
export function stats(data: Data, today: string) {
  const logs = data.logs,
    days = Array.from(new Set(logs.map((l) => l.day))),
    day = Math.min(365, Math.max(1, gap(today, data.start) + 1)),
    todayLogs = logs.filter((l) => l.day === today),
    xp = logs.reduce((a, l) => a + (l.ok ? 10 : 2), 0),
    lv = thresholds.filter((v) => v <= xp).length - 1;
  let streak = 0;
  const start = days.includes(today) ? 0 : 1;
  while (days.includes(date(-start - streak))) streak++;
  const progress = [0, 1, 2].map((s) =>
    Math.min(
      100,
      pct(todayLogs.filter((l) => l.q.s === s).length, [8, 5, data.count][s]),
    ),
  );
  return { day, days, xp, lv, streak, progress, todayLogs };
}
export const planNames = [
  "English Foundations",
  "Mathematics",
  "Vocabulary",
  "Reading",
  "Review",
];
export function plan(day: number, data: Data) {
  const k = day - 1,
    stage = Math.min(3, Math.floor(k / 90)),
    m =
      stage === 0
        ? k % 13
        : stage === 1
          ? 13 + (k % 9)
          : stage === 2
            ? 20 + (k % 10)
            : (k * 7) % 30,
    g = stage === 0 ? k % 8 : 8 + (k % 8),
    history = summaries(data.logs),
    weak = history.find((t) => t.n >= 3 && t.rate < 60),
    base = mistakes(data.logs).filter((e) => e.n < 3 && e.next <= date()),
    diff =
      history.find((t) => t.t === topics[m])?.d ||
      Math.min(3, 1 + stage + (data.math === "Продвинутый" ? 1 : 0)),
    ri = stage * 5 + (k % 5);
  const titles = [
    grammar[g],
    topics[m],
    `${data.count} слов на сегодня`,
    ["Простые тексты", "Главная мысль", "Анализ текста", "Выводы и аргументы"][
      stage
    ],
    weak?.t || "Повторение изученного",
  ];
  return {
    stage,
    titles,
    get: (i: number) =>
      [
        () => list(5, (j) => eng(g, j + k)),
        () => list(5, (j) => math(m, diff, day * 71 + j * 13)),
        () => list(data.count, (j) => vocab(k * data.count + j)),
        () => [read(ri), read(stage * 5 + ((k + 1) % 5))],
        () => [
          ...base.slice(0, 3).map((e) => e.l.q),
          ...(weak?.t === "Проценты"
            ? [math(3), math(5)]
            : [
                eng(Math.max(0, g - 1), day),
                math(Math.max(0, m - 1), diff),
                vocab(Math.max(0, k - 1) * data.count),
              ]),
        ],
      ][i](),
  };
}
export function awards(d: Data) {
  const { days, streak } = stats(d, date()),
    logs = d.logs;
  let run = 0,
    best = 0;
  for (const l of logs) {
    run = l.ok ? run + 1 : 0;
    best = Math.max(best, run);
  }
  return [
    "Первый шаг",
    "Первый верный ответ",
    "Неделя подряд",
    "30 дней занятий",
    "100 заданий",
    "1000 заданий",
    "100 слов",
    "10 верных подряд",
    "Первый экзамен",
    "Мастер алгебры • 50",
    "Мастер грамматики • 50",
    "365 дней подготовки",
  ].map((name, i) => ({
    name,
    got: [
      logs.length > 0,
      logs.some((l) => l.ok),
      days.some((a) =>
        list(7, (j) => days.includes(date(-j, new Date(a + "T12:00")))).every(
          Boolean,
        ),
      ),
      days.length >= 30,
      logs.length >= 100,
      logs.length >= 1000,
      Object.keys(d.cards).length >= 100,
      best >= 10,
      d.reports.some((r) => r.title !== "Диагностика"),
      logs.filter(
        (l) =>
          l.ok && [9, 10, 13, 14, 15, 20, 21].includes(topics.indexOf(l.q.t)),
      ).length >= 50,
      logs.filter((l) => l.ok && grammar.includes(l.q.t)).length >= 50,
      days.length >= 365,
    ][i],
  }));
}
export function restore(raw: string): Data {
  const v = JSON.parse(raw);
  if (
    !v ||
    !["logs", "done", "stars", "saved", "chat", "reports"].every((k) =>
      Array.isArray(v[k]),
    ) ||
    !v.logs.every(
      (l: Entry) =>
        l.q && typeof l.q.p === "string" && typeof l.ok === "boolean",
    ) ||
    !v.start ||
    typeof v.name !== "string" ||
    !v.cards ||
    !(v.count >= 1 && v.count <= 30) ||
    (v.session && !v.session.qs?.[v.session.i])
  )
    throw Error();
  const question = (q: Q) =>
    q &&
    typeof q.p === "string" &&
    typeof q.a === "string" &&
    typeof q.t === "string" &&
    Array.isArray(q.o) &&
    q.o.every((x) => typeof x === "string") &&
    [0, 1, 2].includes(q.s);
  const valid = (l: Entry) =>
    question(l.q) &&
    typeof l.x === "string" &&
    typeof l.day === "string" &&
    typeof l.ok === "boolean" &&
    Number.isFinite(l.time);
  if (
    !v.logs.every(valid) ||
    !v.done.every((x: unknown) => typeof x === "string") ||
    !v.chat.every(
      (a: string[]) =>
        Array.isArray(a) &&
        a.length === 2 &&
        a.every((x) => typeof x === "string"),
    ) ||
    !v.reports.every(
      (r: Report) =>
        typeof r.title === "string" &&
        Array.isArray(r.rows) &&
        r.rows.every(valid),
    ) ||
    !Number.isFinite(Date.parse(v.start)) ||
    !Number.isFinite(Date.parse(v.exam)) ||
    !Number.isInteger(v.count) ||
    (v.session &&
      (!["rows", "flags", "qs", "elapsed", "x"].every((k) =>
        Array.isArray(v.session[k]),
      ) ||
        !v.session.qs.every(question) ||
        !v.session.rows.every(valid)))
  )
    throw Error();
  for (const [k, x] of Object.entries(defaults)) {
    if (
      x !== null &&
      typeof x !== "object" &&
      k in v &&
      typeof v[k] !== typeof x
    )
      throw Error();
  }
  return { ...defaults, ...v };
}
export const duration = (sec: number) =>
  `${Math.floor(sec / 60)}:${String(Math.floor(sec % 60)).padStart(2, "0")}`;
