import { useEffect, useState } from "react";
import { animate, motion, useReducedMotion } from "motion/react";
import {
  House,
  GraduationCap,
  Calculator,
  BookOpen,
  Layers3,
  Dumbbell,
  ClipboardList,
  Sparkles,
  CircleAlert,
  ChartNoAxesColumn,
  Trophy,
  CalendarDays,
  Settings2,
  MoreHorizontal,
  Flame,
  Zap,
  Bell,
  ChevronRight,
  Clock3,
  Play,
  Flag,
  Check,
  ArrowUpRight,
  BookOpenText,
  RotateCcw,
  CheckCircle2,
  NotebookText,
  Languages,
  Target,
  Sun,
  Moon,
  Compass,
} from "lucide-react";
import {
  Data,
  levels,
  thresholds,
  stats,
  date,
  plan,
  planNames,
  gap,
  awards,
  summaries,
  stages,
} from "./model";
export const names = [
  "Главная",
  "Обучение",
  "Математика",
  "Английский",
  "Словарь",
  "Практика",
  "Пробные экзамены",
  "Flow AI",
  "Мои ошибки",
  "Статистика",
  "Достижения",
  "Календарь",
  "Настройки",
];
const icons = [
  House,
  GraduationCap,
  Calculator,
  BookOpen,
  Layers3,
  Dumbbell,
  ClipboardList,
  Sparkles,
  CircleAlert,
  ChartNoAxesColumn,
  Trophy,
  CalendarDays,
  Settings2,
];
export const colors = ["#9856f6", "#2588ff", "#ff9c28", "#2ac496", "#ff6178"];
export type Props = {
  d: Data;
  set: (v: Partial<Data>) => void;
  go: (i: number) => void;
  modal: (x: string) => void;
  today: string;
  start: (day: number, i: number) => void;
};
function Counter({ n }: { n: number }) {
  const [count, C] = useState(0),
    reduce = useReducedMotion();
  useEffect(() => {
    const a = animate(0, n, {
      duration: reduce || document.body.dataset.motion === "off" ? 0 : 0.44,
      onUpdate: (v) => C(Math.round(v)),
    });
    return () => a.stop();
  }, [n, reduce]);
  return <>{count}</>;
}
export function Logo() {
  return (
    <div className="logo">
      <img src="/logo.svg" alt="" />
      SAT Flow
    </div>
  );
}
export function Nav({
  p,
  d,
  go,
  modal,
  today,
  mobile = false,
}: Props & { p: number; mobile?: boolean }) {
  const { xp, lv } = stats(d, today);
  const item = (i: number) => {
    const I = icons[i] || MoreHorizontal;
    return (
      <button
        key={i}
        className={"navitem " + (p === i ? "active" : "")}
        onClick={() => (i === 13 ? modal("menu") : go(i))}
      >
        {p === i && (
          <motion.span
            className="highlight"
            layoutId={mobile ? "bottom" : "side"}
            transition={{ type: "spring", damping: 29, stiffness: 330 }}
          />
        )}
        <I size={21} strokeWidth={1.85} />
        <span>{names[i] || "Ещё"}</span>
        {i === 7 && <i className="ai-dot" />}
      </button>
    );
  };
  if (mobile) return <nav className="dock">{[0, 1, 5, 7, 13].map(item)}</nav>;
  return (
    <aside>
      <button onClick={() => go(0)}>
        <Logo />
      </button>
      <nav>
        {names.map((_, i) => (
          <div key={i}>
            {[2, 8, 12].includes(i) && <hr />}
            {item(i)}
          </div>
        ))}
      </nav>
      <button className="level" onClick={() => go(10)}>
        <div className="flex">
          <div className="lv">
            <GraduationCap size={22} />
          </div>
          <div>
            <b>{levels[lv]}</b>
            <small>Уровень {lv + 1}</small>
          </div>
          <ChevronRight size={17} />
        </div>
        <Bar
          value={
            ((xp - thresholds[lv]) * 100) /
            ((thresholds[lv + 1] || xp + 1) - thresholds[lv])
          }
        />
        <small>
          {xp} / {thresholds[lv + 1] || "MAX"} XP
        </small>
      </button>
    </aside>
  );
}
export function Bar({
  value,
  color = "var(--blue)",
}: {
  value: number;
  color?: string;
}) {
  return (
    <div className="bar">
      <motion.div
        initial={{ width: 0 }}
        animate={{ width: `${Math.min(100, value)}%` }}
        transition={{ duration: 0.48 }}
        style={{ background: color }}
      />
    </div>
  );
}
export function Header({ p, d, set, modal, go, today }: Props & { p: number }) {
  const { xp, streak } = stats(d, today),
    dt = new Date().toLocaleDateString("ru-RU", {
      weekday: "long",
      day: "numeric",
      month: "long",
    });
  return (
    <header>
      <div>
        <span className="date">{dt[0].toUpperCase() + dt.slice(1)}</span>
        <h1>
          {p === 0 ? (
            <>
              Привет{d.name ? ", " + d.name : ""}!{" "}
              <img
                className="hand"
                alt=""
                src="/hand.svg"
                style={{ width: "1em", verticalAlign: "-.1em" }}
              />
            </>
          ) : (
            names[p] || "Занятие"
          )}
        </h1>
      </div>
      <div className="flex actions">
        <button className="chip" onClick={() => go(11)} aria-label="Серия дней">
          <Flame size={21} color="#ff801d" fill="#ff952b" />
          {streak}
        </button>
        <button className="chip" onClick={() => go(10)}>
          <Zap size={20} color="#ffb300" fill="#ffc122" />
          <Counter n={xp} /> XP
        </button>
        <button
          className="round bell"
          aria-label="Уведомления"
          onClick={() => modal("bell")}
        >
          <Bell size={21} />
          {!d.setup && <i />}
        </button>
        <button
          aria-label="Профиль"
          onClick={() => (d.setup ? go(12) : modal("intro"))}
        >
          <img className="avatar" alt="" src={d.avatar || "/me.webp"} />
        </button>
      </div>
    </header>
  );
}
export function Rings({ progress }: { progress: number[] }) {
  return (
    <div className="rings">
      <svg viewBox="0 0 160 160">
        {progress.map((v, i) => {
          const r = 70 - 17 * i;
          return (
            <g
              key={i}
              transform="rotate(-90 80 80)"
              strokeWidth={13}
              fill="none"
              stroke={colors[i]}
            >
              <circle cx={80} cy={80} r={r} opacity=".19" />
              <motion.circle
                cx={80}
                cy={80}
                r={r}
                strokeLinecap="round"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: Math.max(0.0001, v / 100) }}
                transition={{ duration: 0.7, delay: 0.1 * i }}
              />
              <circle
                cx={80 + r}
                cy="80"
                r="6.5"
                stroke="none"
                fill={colors[i]}
              />
            </g>
          );
        })}
      </svg>
      <Zap size={27} fill="currentColor" />
    </div>
  );
}
export function Activity({ d, go, today }: Props) {
  const { progress, days } = stats(d, today),
    wd = (new Date().getDay() + 6) % 7;
  return (
    <section className="panel activity">
      <div className="between">
        <h2>Активность</h2>
        <button className="text flex" onClick={() => go(9)}>
          Статистика <ChevronRight size={16} />
        </button>
      </div>
      <div className="ringrow">
        <Rings progress={progress} />
        <div className="legend">
          {["Английский", "Математика", "Словарь"].map((n, i) => (
            <div key={i} className="flex">
              <i style={{ background: colors[i] }} />
              {n}
              <b>{progress[i]}%</b>
            </div>
          ))}
        </div>
      </div>
      <button className="week" onClick={() => go(11)}>
        {["Пн", "Вт", "Ср", "Чт", "Пт", "Сб", "Вс"].map((n, i) => (
          <div key={i} className={i === wd ? "current" : ""}>
            {n}
            <span className={days.includes(date(i - wd)) ? "hit" : ""}>
              {days.includes(date(i - wd)) ? (
                <Check size={15} />
              ) : (
                new Date(date(i - wd) + "T12:00").getDate()
              )}
            </span>
          </div>
        ))}
      </button>
    </section>
  );
}
export function Plan({
  day,
  d,
  start,
  today,
}: {
  day: number;
  d: Data;
  start: Props["start"];
  today: string;
}) {
  const { titles } = plan(day, d),
    completed = (i: number) => d.done.includes(day + "-" + i);
  return (
    <section className="panel plan">
      <div className="between">
        <h2>
          {day === stats(d, today).day ? "План на сегодня" : "День " + day}
        </h2>
        <span className="flex time">
          <Clock3 size={16} />
          {d.minutes} мин
        </span>
      </div>
      {planNames.map((n, i) => {
        const I = [BookOpen, Calculator, Layers3, BookOpenText, RotateCcw][i];
        return (
          <button key={n} className="task" onClick={() => start(day, i)}>
            <div className={"tile c" + i}>
              <I size={25} strokeWidth={2} />
            </div>
            <div className="taskname">
              <b>{n}</b>
              <small>{titles[i]}</small>
            </div>
            <span>
              {Math.round(d.minutes * [0.25, 0.375, 0.125, 0.125, 0.125][i])}{" "}
              мин
            </span>
            {completed(i) ? (
              <CheckCircle2 color="#24bb87" />
            ) : (
              <div className="arrow">
                <ChevronRight size={18} />
              </div>
            )}
          </button>
        );
      })}
    </section>
  );
}
export function Home(props: Props) {
  const { d, go, today, start, modal } = props,
    { day } = stats(d, today),
    idx = planNames.findIndex((_, i) => !d.done.includes(day + "-" + i)),
    left = Math.max(0, gap(d.exam, today)),
    weak = summaries(d.logs).find((t) => t.n >= 3 && t.rate < 60);
  return (
    <>
      <div className="hero">
        <div className="day">
          <Flag size={15} fill="currentColor" />
          День {day} из 365
        </div>
        <h2>
          Цель — <Counter n={d.goal} /> баллов
        </h2>
        <div className="countdown">
          <CalendarDays size={18} />
          До экзамена {left}{" "}
          {left % 10 === 1 && left % 100 !== 11
            ? "день"
            : [2, 3, 4].includes(left % 10) &&
                ![12, 13, 14].includes(left % 100)
              ? "дня"
              : "дней"}
        </div>
        <button
          className="primary continue"
          onClick={() =>
            d.session ? go(13) : idx < 0 ? go(1) : start(day, idx)
          }
        >
          <Play size={17} fill="white" />
          Продолжить обучение
        </button>
      </div>
      <div className="columns">
        <div className="stack">
          <Plan {...props} day={day} />
          <button className="panel between" onClick={() => go(1)}>
            <div>
              <small>{weak ? "Слабая тема" : "Рекомендуем сегодня"}</small>
              <h3>{weak?.t || plan(day, d).titles[Math.max(0, idx)]}</h3>
            </div>
            <ChevronRight />
          </button>
        </div>
        <div className="stack">
          <Activity {...props} />
          <button className="aiCard between" onClick={() => go(7)}>
            <div className="orb">
              <Sparkles size={28} fill="white" />
            </div>
            <div>
              <h2>Flow AI</h2>
              <small>Твой личный помощник</small>
            </div>
            <div className="round">
              <ArrowUpRight size={20} />
            </div>
          </button>
          <button className="panel between" onClick={() => go(10)}>
            <div>
              <h3>Достижения</h3>
              <small>
                {awards(d)
                  .filter((a) => a.got)
                  .pop()?.name || "Сделай первый шаг"}
              </small>
            </div>
            <Trophy color="#ffa51c" />
          </button>
        </div>
      </div>
      <button className="panel between" onClick={() => modal("intro")}>
        <div>
          <b>Маленькие шаги. Большие результаты.</b>
          <small>Настроить SAT Flow под себя</small>
        </div>
        <ChevronRight />
      </button>
    </>
  );
}
