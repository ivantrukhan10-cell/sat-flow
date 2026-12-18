import { useState } from "react";
import { motion } from "motion/react";
import { Logo } from "./home";
import { Screen } from "./lesson";
import { diagnostic } from "./math";
import { defaults, restore, session, date } from "./model";
export function Settings(props: Screen & { intro?: boolean }) {
  const { d, set, modal, notice, intro, begin, go } = props,
    [step, S] = useState(0);
  const fields = [
    <div key="intro" className="welcome center">
      <Logo />
      <h2>
        Маленькие шаги.
        <br />
        Большие результаты.
      </h2>
      <small>Small steps. Big results.</small>
    </div>,
    <label key="name">
      Как тебя зовут?
      <input
        maxLength={24}
        value={d.name}
        onChange={(e) => set({ name: e.target.value })}
      />
    </label>,
    <label key="goal">
      Цель SAT<h1>{d.goal}</h1>
      <input
        type="range"
        min={400}
        max={1600}
        step={10}
        value={d.goal}
        onChange={(e) => set({ goal: +e.target.value })}
      />
    </label>,
    <label key="eng">
      Уровень английского
      <select
        value={d.english}
        onChange={(e) => set({ english: e.target.value })}
      >
        {["A1–A2", "B1", "B2", "C1–C2"].map((v) => (
          <option key={v}>{v}</option>
        ))}
      </select>
    </label>,
    <label key="math">
      Уровень математики
      <select value={d.math} onChange={(e) => set({ math: e.target.value })}>
        {["Начальный", "Средний", "Продвинутый"].map((v) => (
          <option key={v}>{v}</option>
        ))}
      </select>
    </label>,
    <label key="exam">
      Дата экзамена
      <input
        type="date"
        min={date()}
        value={d.exam}
        onChange={(e) => {
          if (e.target.value) set({ exam: e.target.value });
        }}
      />
    </label>,
    <label key="minutes">
      Занятия каждый день · {d.minutes} мин
      <input
        type="range"
        min={15}
        max={90}
        step={5}
        value={d.minutes}
        onChange={(e) => set({ minutes: +e.target.value })}
      />
    </label>,
    <div key="diag" className="stack">
      <h2>Начальная диагностика</h2>
      <p>
        30 вопросов по английскому и математике. Если ответ незнаком, выбери «Не
        знаю».
      </p>
    </div>,
  ];
  function diag() {
    set({ setup: true });
    begin(session("Диагностика", diagnostic(), "", "diag"));
  }
  if (intro)
    return (
      <div className="stack">
        <small>{step + 1} / 8</small>
        <motion.div
          key={step}
          initial={{ opacity: 0, x: 18 }}
          animate={{ opacity: 1, x: 0 }}
        >
          {fields[step]}
        </motion.div>
        <button
          className="primary"
          onClick={() => (step === 7 ? diag() : S(step + 1))}
        >
          {!step ? "Начать" : step === 7 ? "Пройти диагностику" : "Далее"}
        </button>
        <div className="between">
          {step > 0 && (
            <button className="text" onClick={() => S(step - 1)}>
              Назад
            </button>
          )}
          <button
            className="text"
            onClick={() => {
              set({ setup: true });
              modal("");
            }}
          >
            Пропустить
          </button>
        </div>
      </div>
    );
  function load(raw: string) {
    try {
      const next = restore(raw);
      if (confirm("Заменить текущие данные?")) {
        set(next);
        notice("Данные восстановлены");
        go(0);
      }
    } catch {
      notice("Не удалось прочитать копию SAT Flow");
    }
  }
  return (
    <>
      <section className="panel stack">
        <div className="between">
          <h2>Профиль</h2>
          <img className="avatar" src={d.avatar || "/me.webp"} alt="" />
        </div>
        <label>
          Аватар
          <input
            type="file"
            accept="image/*"
            onChange={(e) => {
              const f = e.target.files?.[0];
              if (!f) return;
              const img = new Image();
              img.onload = () => {
                const c = document.createElement("canvas");
                c.width = c.height = 200;
                const n = Math.min(img.width, img.height);
                c.getContext("2d")?.drawImage(
                  img,
                  (img.width - n) / 2,
                  (img.height - n) / 2,
                  n,
                  n,
                  0,
                  0,
                  200,
                  200,
                );
                set({ avatar: c.toDataURL("image/jpeg", 0.8) });
                URL.revokeObjectURL(img.src);
              };
              img.onerror = () => notice("Выбери изображение");
              img.src = URL.createObjectURL(f);
            }}
          />
        </label>
        {fields.slice(1, -1)}
        <label>
          Слов в день · {d.count}
          <input
            type="range"
            min={1}
            max={30}
            value={d.count}
            onChange={(e) => set({ count: +e.target.value })}
          />
        </label>
        <button className="soft" onClick={() => modal("intro")}>
          Знакомство с SAT Flow
        </button>
        <button className="soft" onClick={diag}>
          Пройти диагностику
        </button>
      </section>
      <section className="panel stack">
        <h2>Интерфейс</h2>
        <label>
          Тема
          <select
            value={d.theme}
            onChange={(e) => set({ theme: e.target.value })}
          >
            {["Светлая", "Тёмная", "Автоматическая"].map((v) => (
              <option key={v}>{v}</option>
            ))}
          </select>
        </label>
        <label>
          Размер текста · {d.size} px
          <input
            type="range"
            min={14}
            max={20}
            value={d.size}
            onChange={(e) => set({ size: +e.target.value })}
          />
        </label>
        {(["sound", "motion", "voice", "notify"] as const).map((k, i) => (
          <label className="between" key={k}>
            {
              ["Звуки", "Анимации", "Озвучивание", "Напоминания в приложении"][
                i
              ]
            }
            <input
              type="checkbox"
              checked={d[k]}
              onChange={(e) => set({ [k]: e.target.checked })}
            />
          </label>
        ))}
        <button
          className="soft"
          onClick={() =>
            document.fullscreenElement
              ? document.exitFullscreen()
              : document.documentElement
                  .requestFullscreen?.()
                  .catch(() => notice("Полный экран недоступен")) ||
                notice("Используй установку на экран «Домой»")
          }
        >
          Полноэкранный режим
        </button>
        <details>
          <summary>Установить приложение</summary>
          <p>
            iPhone: открой сайт в Safari → Поделиться → На экран «Домой». В
            Chrome или Edge выбери установку приложения в меню браузера. Для
            автономной работы сначала открой приложение с интернетом.
          </p>
          <small>
            Иллюстрация приветствия:{" "}
            <a target="_blank" href="https://github.com/twitter/twemoji">
              Twemoji, Twitter
            </a>{" "}
            ·{" "}
            <a
              target="_blank"
              href="https://creativecommons.org/licenses/by/4.0/"
            >
              CC BY 4.0
            </a>
          </small>
        </details>
      </section>
      <section className="panel stack">
        <h2>Данные на этом устройстве</h2>
        <button
          className="soft"
          onClick={() => {
            const a = document.createElement("a");
            a.href = URL.createObjectURL(
              new Blob([JSON.stringify(d)], { type: "application/json" }),
            );
            a.download = "SAT-Flow-" + date() + ".json";
            a.click();
            setTimeout(() => URL.revokeObjectURL(a.href), 1000);
          }}
        >
          Экспорт JSON
        </button>
        <label>
          Импорт JSON
          <input
            type="file"
            accept=".json"
            onChange={async (e) => {
              const f = e.target.files?.[0];
              if (f) load(await f.text());
              e.target.value = "";
            }}
          />
        </label>
        <button
          className="soft"
          onClick={() => {
            try {
              localStorage.setItem("flow-backup", JSON.stringify(d));
              notice("Резервная копия создана");
            } catch {
              notice("Недостаточно места. Экспортируй JSON.");
            }
          }}
        >
          Создать резервную копию
        </button>
        <button
          className="soft"
          onClick={() => load(localStorage.getItem("flow-backup") || "")}
        >
          Восстановить из копии
        </button>
        <button
          className="red"
          onClick={() => {
            if (
              confirm(
                "Сбросить профиль и весь прогресс? Резервная копия останется.",
              )
            ) {
              set({ ...defaults, start: date(), exam: date(365) });
              go(0);
            }
          }}
        >
          Сбросить прогресс
        </button>
      </section>
    </>
  );
}
