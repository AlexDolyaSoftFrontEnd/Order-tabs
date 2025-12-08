# Tabs Component — React + Lazy Loading + BEM + CSS Modules

Компонент вкладок (табы) с плавной анимацией, ленивой загрузкой контента и современным дизайном.
Оптимизирован под карточки товара, каталоги и интерфейсы с большим объёмом информации.

---

## Особенности

* Lazy Loading вкладок (React.lazy + Suspense)
  Загружает вкладку только при первом открытии, уменьшая размер бандла.

* BEM + CSS Modules
  Структурированный, масштабируемый и легко поддерживаемый код.

* Плавная анимация underline и контента

* Адаптивный дизайн

* Простое расширение — добавление новых вкладок занимает минимум кода.

---

## Структура файлов

```
Tabs/
 ├── Tabs.jsx
 ├── Tabs.module.css
 └── Panels/
        ├── Overview.jsx
        ├── Specs.jsx
        └── Reviews.jsx
```

---

## Использование

```jsx
import Tabs from "./Tabs/Tabs";

function App() {
  return (
    <div>
      <Tabs />
    </div>
  );
}

export default App;
```

---

## Реализация ленивой загрузки вкладок

```jsx
const Overview = lazy(() => import("./Panels/Overview"));
const Specs = lazy(() => import("./Panels/Specs"));
const Reviews = lazy(() => import("./Panels/Reviews"));
```

Lazy-loading помогает:

* уменьшить размер первоначального бандла
* повысить скорость загрузки страницы
* загружать панели только при необходимости

---

## Принцип работы

1. Компонент хранит активную вкладку в `useState`.
2. Кнопки переключают состояние на `"overview"`, `"specs"` или `"reviews"`.
3. `Suspense` показывает fallback, пока вкладка загружается.
4. Вкладки рендерятся через React.lazy.

---

## Пример панели

`Overview.jsx`:

```jsx
export default function Overview() {
  return (
    <div>
      <h2>Портативний світлодіодний ліхтарик</h2>
      <p>Опис товару...</p>
    </div>
  );
}
```

---

## Стилизация (BEM)

Структура классов:

```
tabs
tabs__header
tabs__btn
tabs__btn--active
tabs__content
tabs__panel
```

Это обеспечивает:

* предсказуемость
* независимость стилей
* расширяемость

---

## Преимущества Lazy-Tabs

| Функция              | Польза                  |
| -------------------- | ----------------------- |
| Lazy loading         | Уменьшает размер бандла |
| Suspense fallback    | Улучшает UX             |
| Изолированные модули | Проще поддерживать      |
| BEM структура        | Аккуратный и чистый код |

---

## Как добавить новую вкладку

1. Создать файл:

```
Tabs/Panels/Delivery.jsx
```

2. Добавить ленивый импорт:

```jsx
const Delivery = lazy(() => import("./Panels/Delivery"));
```

3. Добавить кнопку:

```jsx
<button onClick={() => setActive("delivery")}>Доставка</button>
```

4. Отобразить контент:

```jsx
{active === "delivery" && <Delivery />}
```
