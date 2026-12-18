"use client";
import { useEffect, useState, useRef } from "react";
import { MotionConfig, AnimatePresence, motion } from "motion/react";
import { Bell, Play, X } from "lucide-react";
import {
  date,
  Data,
  defaults,
  plan,
  planNames,
  Report,
  restore,
  session,
  Session,
  stats,
} from "./model";
import { Header, Home, Logo, Nav, Props } from "./home";
import { Lesson, Results, Screen, Tools } from "./lesson";
import { Settings } from "./settings";
import { loadLocal, saveLocal } from "./storage";
import { Deck } from "./deck";
import { Course } from "./course";
import { Assistant, Insights } from "./insights";
export default function Page() {
  const [d, update] = useState(defaults),
    [ready, R] = useState(false),
    [p, P] = useState(0),
    [sheet, modal] = useState(""),
    [msg, N] = useState(""),
    [now, clock] = useState(0),
    [result, B] = useState<Report | null>(null),
    [deckDay, V] = useState(0),
    [dark, A] = useState(false),
    timer = useRef(0),
    tick = useRef(0),
    [invalid, bad] = useState(false);
  const today = date(),
    s = d.session,
    active = p === 13 && !!s,
    focus = active && s.mode && s.mode !== "diag",
    isDark = d.theme === "Тёмная" || (d.theme === "Автоматическая" && dark);
  function notice(x: string) {
    N(x);
    clearTimeout(timer.current);
    timer.current = window.setTimeout(() => N(""), 3000);
  }
  function set(v: Partial<Data>) {
    update((old) => ({ ...old, ...v }));
    if (v.start) bad(false);
  }
  function go(i: number) {
    P(i);
    modal("");
    if (i === 4) V(0);
    window.scrollTo(0, 0);
    tick.current = Date.now();
  }
  function begin(next: Session) {
    if (
      s &&
      !confirm("Текущее занятие не завершено. Начать новое вместо него?")
    )
      return;
    clock(Date.now());
    set({ session: next });
    go(13);
  }
  function start(day: number, i: number) {
    const key = day + "-" + i;
    if (s?.key === key) {
      go(13);
      return;
    }
    if (i === 2) {
      go(4);
      V(day);
      return;
    }
    begin(session(planNames[i], plan(day, d).get(i), key));
  }
  function say(text: string) {
    if (!d.voice) return notice("Включи озвучивание в настройках");
    if (!window.speechSynthesis) return notice("Браузер не поддерживает речь");
    speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text.replace("____", " blank "));
    u.lang = "en-US";
    u.rate = 0.84;
    u.onerror = (e) => {
      if (e.error !== "interrupted") notice("Голос недоступен на устройстве");
    };
    speechSynthesis.speak(u);
  }
  useEffect(() => {
    loadLocal()
      .then((v) => {
        if (v) {
          update(v);
          if (v.session) P(13);
          else if (v.notify && !v.logs.some((l) => l.day === date()))
            notice("Сегодня ещё нет занятий. Начнём?");
        }
      })
      .catch(() => bad(true))
      .finally(() => {
        clock(Date.now());
        R(true);
      });
    const mq = matchMedia("(prefers-color-scheme: dark)"),
      handle = () => A(mq.matches);
    handle();
    mq.addEventListener("change", handle);
    if ("serviceWorker" in navigator && process.env.NODE_ENV === "production")
      navigator.serviceWorker
        .register("/sw.js")
        .then(() => navigator.serviceWorker.ready)
        .then((reg) =>
          reg.active?.postMessage(
            performance
              .getEntriesByType("resource")
              .map((r) => r.name)
              .filter((u) => u.startsWith(location.origin + "/_next/static/")),
          ),
        )
        .catch(() => notice("Офлайн-кэш недоступен"));
    const key = (e: KeyboardEvent) => {
      if (e.key === "Escape") modal("");
    };
    window.addEventListener("keydown", key);
    return () => {
      mq.removeEventListener("change", handle);
      window.removeEventListener("keydown", key);
    };
  }, []);
  useEffect(() => {
    if (!ready || invalid) return;
    saveLocal(d).catch(() =>
      notice("Не удалось сохранить. Экспортируй данные в JSON."),
    );
  }, [d, ready, invalid]);
  useEffect(() => {
    document.body.dataset.theme = isDark ? "dark" : "light";
    document.body.dataset.motion = d.motion ? "on" : "off";
    document.documentElement.style.fontSize = d.size + "px";
  }, [isDark, d.motion, d.size]);
  useEffect(() => {
    if (!ready) return;
    tick.current = Date.now();
    function step() {
      const t = Date.now();
      clock(t);
      if (!active && s?.due && t >= s.due) go(13);
      if (
        active &&
        s &&
        !s.intro &&
        s.mode !== "break" &&
        (!s.rows[s.i] || s.due) &&
        !document.hidden &&
        t - tick.current >= 950
      ) {
        const delta = Math.min(5, Math.round((t - tick.current) / 1000));
        tick.current = t;
        update((old) => {
          if (!old.session) return old;
          const elapsed = old.session.elapsed.slice();
          elapsed[old.session.i] = (elapsed[old.session.i] || 0) + delta;
          return { ...old, session: { ...old.session, elapsed } };
        });
      }
    }
    const id = setInterval(step, s ? 1000 : 15000);
    document.addEventListener("visibilitychange", step);
    return () => {
      clearInterval(id);
      document.removeEventListener("visibilitychange", step);
    };
  }, [active, ready, s?.i, s?.intro, s?.rows.length, s?.due]);
  if (!ready)
    return (
      <div className="splash">
        <Logo />
        <div className="skeleton" />
      </div>
    );
  const props: Screen = {
    d,
    set,
    go,
    modal,
    start,
    today,
    notice,
    begin,
    say,
    report: (r) => {
      B(r);
      go(14);
    },
  };
  return (
    <MotionConfig reducedMotion={d.motion ? "user" : "always"}>
      <div className={"shell " + (focus ? "focus" : "")}>
        {!focus && (
          <>
            <Nav {...props} p={p} />
            <Nav {...props} p={p} mobile />
          </>
        )}
        <main>
          {p < 13 && <Header {...props} p={p} />}
          <motion.div
            className="stack page"
            key={p}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.26 }}
          >
            {invalid && (
              <div className="note wrong">
                Хранилище недоступно или копия повреждена. Восстанови данные в
                настройках.
              </div>
            )}
            {s && !active && p !== 0 && (
              <button className="soft" onClick={() => go(13)}>
                Продолжить · {s.title}
              </button>
            )}
            {p === 0 ? (
              <Home {...props} />
            ) : p === 4 ? (
              <Deck {...props} day={deckDay || stats(d, today).day} />
            ) : p === 7 ? (
              <Assistant {...props} />
            ) : p === 9 || p === 10 ? (
              <Insights {...props} p={p} />
            ) : p === 12 ? (
              <Settings {...props} />
            ) : active ? (
              <Lesson {...props} now={now} />
            ) : p === 14 && result ? (
              <Results r={result} begin={begin} go={go} />
            ) : (
              <Course {...props} p={p} />
            )}
          </motion.div>
        </main>
      </div>
      <AnimatePresence>
        {sheet && (
          <motion.div
            className="shade"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => modal("")}
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              className="sheet stack"
              initial={{ y: 55, scale: 0.97 }}
              animate={{ y: 0, scale: 1 }}
              exit={{ y: 55, opacity: 0 }}
              transition={{ type: "spring", stiffness: 330, damping: 30 }}
              onClick={(e) => e.stopPropagation()}
            >
              <button
                className="round close"
                aria-label="Закрыть"
                onClick={() => modal("")}
              >
                <X size={18} />
              </button>
              {sheet === "menu" ? (
                <Nav {...props} p={p} />
              ) : sheet === "intro" ? (
                <Settings {...props} intro />
              ) : sheet === "calc" ? (
                <Tools locked={!!s?.due} />
              ) : (
                <>
                  <h2>Уведомления</h2>
                  <p>
                    {stats(d, today).todayLogs.length
                      ? "Прогресс за сегодня сохранён."
                      : "Твой план на сегодня готов."}
                  </p>
                  <button className="primary" onClick={() => modal("intro")}>
                    Настроить SAT Flow
                  </button>
                  <button className="soft" onClick={() => go(12)}>
                    Настройки и напоминания
                  </button>
                </>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
      {msg && (
        <div role="status" className="toast">
          {msg}
        </div>
      )}
    </MotionConfig>
  );
}
