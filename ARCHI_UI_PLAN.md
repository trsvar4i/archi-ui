# ARCHI UI — техническое задание для Codex

## 1. Цель

Создать отдельную интерактивную библиотеку компонентов для лендингов, HTML-презентаций, учебных и коммерческих веб-проектов. Это одновременно UI Kit, каталог анимаций, визуальный справочник и ресурс для coding-агентов. Не привязывать библиотеку к конкретному лендингу.

## 2. Источники

Изучить живые демонстрации, документацию и лицензии следующих ресурсов. Отбирать лучшие, действительно различающиеся компоненты, а не копировать каталоги целиком.

| Источник | Что изучить |
|---|---|
| [React Bits](https://reactbits.dev/) | Текст, фоны, курсоры, reveal, hover |
| [Aceternity UI](https://ui.aceternity.com/) | Hero, параллакс, 3D, spotlight, навигация |
| [Magic UI](https://magicui.design/) | Bento, карточки, кнопки, marquee, границы |
| [Motion Primitives](https://motion-primitives.com/) | Переходы, accordion, tabs, dialogs, микроанимации |
| [Animate UI](https://animate-ui.com/) | Иконки, формы, меню, интерактивные элементы |
| [Cult UI](https://www.cult-ui.com/) | Необычные интерфейсные паттерны |
| [Uiverse](https://uiverse.io/) | Кнопки, переключатели, загрузчики, поля |
| [Codrops](https://tympanus.net/codrops/) | Scroll, WebGL, переходы, экспериментальные эффекты |
| [aliakseych/components](https://github.com/aliakseych/components) | Приоритетный источник: Prompt Bar, rotating placeholders, Magnetic Button, Lattice Loader, Gooey Loader, Wave Spinner, FAQ, формы, карточки, навигация |
| [shadcn/ui](https://ui.shadcn.com/) | Доступные базовые компоненты |
| [21st.dev](https://21st.dev/) | Компоненты и секции |
| [Origin UI](https://originui.com/) | Формы и функциональные элементы |
| [Tailark](https://tailark.com/) | Секции лендингов |
| [Animata](https://animata.design/) | Дополнительные анимации |

Проверять лицензию каждого заимствования до включения. Если перераспространение не разрешено или лицензия неясна, не копировать исходник: сохранить ссылку, описание и допустимую команду установки либо создать независимую реализацию общей идеи. Особенно внимательно проверить React Bits, Aceternity и aliakseych/components. Не обходить ограничения платных компонентов. Сохранять необходимые уведомления об авторских правах.

## 3. Первая версия: минимум 40 живых компонентов

В каждой категории минимум пять визуально и функционально различных вариантов.

| Категория | Обязательные варианты | Дополнительные идеи |
|---|---|---|
| Buttons | Magnetic, Shine, Ripple, Slide Icon, Pulse CTA | Gooey, Morph, Gradient Border, Hold, Expand |
| Inputs | Floating Label, Glow Focus, Underline Draw, Morph Search, Rotating Placeholder | Textarea, OTP, command input, chat composer, dropzone |
| FAQ / Accordion | Simple, Rotating Plus, Split Index, Glow, Stagger | Все варианты реально открываются и закрываются |
| Text animations | Fade Up, Blur Reveal, Split Letters, Gradient Sweep, Typewriter | Word reveal, scramble, rotating words, mask reveal, kinetic typography |
| Cards | 3D Tilt, Pointer Spotlight, Lift, Border Beam, Flip | Parallax, image reveal, glass, expandable, stack |
| Loaders / Progress | Lattice, Gooey, Wave Spinner, Orbit, Text Dots | Liquid, skeleton, circular progress, number progress, morph |
| Navigation | Pill, Underline, Hover, Floating Dock, Reveal Menu | Mega menu, sidebar, radial menu, command menu, mobile sheet |
| Backgrounds | Spotlight, Grid Glow, Aurora, Noise Gradient, Interactive Dots | Particles, mesh, waves, shader, liquid gradient, animated lines |

## 4. Расширение

Добавить минимум по пять вариантов в каждой следующей категории: Hero Sections, Pricing, Tabs, Modals / Dialogs, Tooltips, Cursor Effects, Scroll Effects, Carousels, Testimonials, Forms, Menus, Progress, Charts, Bento, Marquee, Feature Sections, CTA Sections, Footers, Headers, Page Transitions, 3D / WebGL.

Цель второй версии — около 20 категорий и 100–150 компонентов; полный список является дальнейшим backlog. Качество важнее количества, не считать почти одинаковые варианты отдельными компонентами.

## 5. Интерфейс доски

Название: **ARCHI UI — Interactive Component Library**.

- Отдельное приложение с адаптивной сеткой карточек и боковой навигацией по категориям.
- Главный экран: счетчики компонентов и категорий, поиск, фильтр All, переключатель Light / Dark, Replay All.
- Фильтрация по категории, названию, движку и источнику.
- Все категории доступны из одной доски; тяжелые демонстрации загружать по необходимости.
- Карточка содержит название, живое превью, категорию, источник, движок, статус, оценку сложности и кнопки Replay, Code, Source.
- Не заменять рабочие демонстрации скриншотами. Кнопки нажимаются, поля принимают ввод, FAQ раскрываются, меню переключаются, scroll-эффекты реагируют на прокрутку.
- Replay повторяет анимацию или сбрасывает демонстрацию в начальное состояние.
- Вкладки Preview / Code / Props; предусмотреть Copy Code. Для внешних компонентов показывать разрешенную инструкцию подключения вместо запрещенного к распространению кода.
- Настройки превью: скорость, задержка, направление, blur, stagger для текста; strength, scale, radius, duration для кнопок; speed, density, intensity, pointer interaction для фонов.
- Изолировать стили и события демонстраций, чтобы они не ломали соседние карточки.

## 6. Реестр компонентов

Единый источник метаданных — `registry/components.json`. Codex должен иметь возможность искать компоненты по назначению и идентификатору.

```json
{
  "id": "magnetic-button",
  "name": "Magnetic Button",
  "category": "buttons",
  "source": "aliakseych/components",
  "sourceUrl": "https://github.com/aliakseych/components",
  "implementation": "independent",
  "license": "to-be-verified",
  "engine": "motion",
  "dependencies": ["motion"],
  "interactive": true,
  "mobileFriendly": true,
  "reducedMotion": true,
  "complexity": "light",
  "status": "planned",
  "componentPath": "src/components/buttons/MagneticButton.tsx",
  "tags": ["cta", "hover", "button"]
}
```

Это пример схемы, не подтверждение лицензии или готовности компонента. Дополнительно хранить props, путь к демо, desktopOnly/fallback, install-команду при необходимости. Статус ready присваивать только после проверки.

## 7. Структура репозитория

```text
archi-ui/
├── src/
│   ├── components/
│   │   ├── buttons/
│   │   ├── inputs/
│   │   ├── accordion/
│   │   ├── text/
│   │   ├── cards/
│   │   ├── loaders/
│   │   ├── navigation/
│   │   ├── backgrounds/
│   │   ├── hero/
│   │   ├── scroll/
│   │   ├── cursor/
│   │   └── three/
│   ├── playground/
│   │   ├── ComponentCard.tsx
│   │   ├── CategoryFilter.tsx
│   │   ├── Search.tsx
│   │   └── Playground.tsx
│   ├── registry/
│   ├── styles/
│   └── utils/
├── public/
├── registry/components.json
├── scripts/
│   ├── validate-components.ts
│   ├── build-registry.ts
│   └── search-components.ts
├── tests/
├── AGENTS.md
├── THIRD_PARTY_NOTICES.md
├── README.md
└── package.json
```

## 8. Стек

React, TypeScript, Vite, Tailwind CSS, Motion, GSAP, Lenis, Lucide React. При необходимости — Three.js, React Three Fiber, Spline, SVG, CSS animations, WebGL. Не подключать тяжелую зависимость ради одного простого эффекта. Использовать единые дизайн-токены и настраиваемые props. Компоненты должны переноситься в React/Next.js проекты независимо от доски.

## 9. Качество и производительность

- Плавные, уместные анимации, пригодные для коммерческих сайтов.
- Поддержка `prefers-reduced-motion`.
- Оценка сложности Light / Medium / Heavy с учетом фактической реализации, а не только названия библиотеки.
- Останавливать бесконечные анимации вне видимой области, очищать listeners и animation frames при размонтировании.
- Проверить ширины 375, 768 и 1440 px; для hover-only эффектов предусмотреть touch fallback.
- Семантический HTML, клавиатурная навигация, focus states, контраст, aria-атрибуты, доступные labels, accordion и dialogs.
- Проверить отсутствие ошибок консоли, конфликтов CSS и горизонтального переполнения.

## 10. Документация и лицензии

В `THIRD_PARTY_NOTICES.md` фиксировать источник, ссылку, лицензию, необходимые copyright notices и тип реализации: original / independent / adapted / external. Не утверждать, что код переписан независимо, если он фактически скопирован.

В README описать установку, запуск, сборку, добавление компонентов, структуру реестра и правила использования.

В `AGENTS.md` прописать:

1. Сначала искать компонент в реестре.
2. Переиспользовать существующие решения, не создавать дубликаты.
3. Соблюдать адаптивность, accessibility и reduced motion.
4. Предпочитать легковесные реализации.
5. Проверять источник и лицензию.
6. Обновлять реестр и документацию при каждом добавлении.
7. Проверять компонент в playground перед присвоением статуса ready.

## 11. Этапы реализации

1. Изучить существующий проект и источники, провести аудит лицензий.
2. Создать архитектуру и реестр, настроить Vite и TypeScript.
3. Реализовать первые восемь категорий по пять компонентов.
4. Собрать интерактивную доску, поиск, фильтры, счетчики, темы и Replay.
5. Добавить Code / Props и настройки превью.
6. Проверить каждую демонстрацию в браузере, адаптивность и доступность.
7. Выполнить typecheck, тесты и production build.
8. Подготовить README, AGENTS.md и THIRD_PARTY_NOTICES.md.
9. Загрузить в отдельный репозиторий `archi-ui` на GitHub после получения доступа; предпочтительно приватный. Не смешивать с `archi-studio`.
10. При необходимости опубликовать доску на подходящем хостинге с учетом условий использования.
11. Расширять библиотеку по backlog, сохраняя качество.

## 12. Критерии приемки

- Не менее 40 реально работающих компонентов, минимум пять в каждой из восьми стартовых категорий.
- Поиск, фильтрация, темы, счетчики и Replay работают.
- Каждый компонент имеет отдельный исходник, живое превью и запись в реестре.
- Источники и лицензии задокументированы.
- Нет критических ошибок браузера; проверены мобильный и десктопный режимы.
- `npm install`, `npm run dev` и `npm run build` работают; результаты проверок зафиксированы.
- Не выдавать заглушки, непроверенные эффекты или незавершенные операции за готовые.

## 13. Сценарий дальнейшего использования

Открыть ARCHI UI → выбрать Hero, фон, текстовую анимацию, карточки, FAQ и CTA → передать идентификаторы Codex → агент находит компоненты в реестре, проверяет зависимости и собирает новый сайт или HTML-презентацию.

В перспективе создать skill `archi-ui-search` и shadcn-совместимый registry для установки выбранных компонентов в другие проекты.
