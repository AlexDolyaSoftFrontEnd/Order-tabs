import { lazy, Suspense, useState } from "react";
import styles from "./Tabs.module.css";

/* -------------------------------------------------------
   commit: ленивые импорты вкладок (lazy)
   details:
   - Компоненты вкладок не попадают в основной бандл
   - Они загружаются только при первом открытии
   - Улучшает производительность больших карточек товара
-------------------------------------------------------- */
const Overview = lazy(() => import("./Panels/Overview"));
const Specs = lazy(() => import("./Panels/Specs"));
const Reviews = lazy(() => import("./Panels/Reviews"));

export default function Tabs() {
  /* -------------------------------------------------------
     commit: состояние активной вкладки
     details:
     - Храним название вкладки (overview, specs, reviews)
     - Позволяет легко расширять список
  -------------------------------------------------------- */
  const [active, setActive] = useState("overview");

  return (
    <div className={styles.tabs}>
      {/* -------------------------------------------------------
         commit: заголовки вкладок
         details:
         - Каждая кнопка переключает состояние
         - BEM-классы повышают читаемость стилей
      -------------------------------------------------------- */}
      <div className={styles.tabs__header}>
        <button
          className={`${styles.tabs__btn} ${
            active === "overview" ? styles["tabs__btn--active"] : ""
          }`}
          onClick={() => setActive("overview")}
        >
          Огляд
        </button>

        <button
          className={`${styles.tabs__btn} ${
            active === "specs" ? styles["tabs__btn--active"] : ""
          }`}
          onClick={() => setActive("specs")}
        >
          Характеристики
        </button>

        <button
          className={`${styles.tabs__btn} ${
            active === "reviews" ? styles["tabs__btn--active"] : ""
          }`}
          onClick={() => setActive("reviews")}
        >
          Відгуки (0)
        </button>
      </div>

      {/* -------------------------------------------------------
         commit: контейнер контента
         details:
         - Suspense показывает fallback пока вкладка загружается
         - Улучшает UX
      -------------------------------------------------------- */}
      <div className={styles.tabs__content}>
        <Suspense fallback={<div className={styles.tabs__loading}>Завантаження...</div>}>
          {active === "overview" && <Overview />}
          {active === "specs" && <Specs />}
          {active === "reviews" && <Reviews />}
        </Suspense>
      </div>
    </div>
  );
}

