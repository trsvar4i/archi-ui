# ARCHI UI — план расширения до 100 компонентов

Дата: 2026-12-15

## Цель

Расширить каталог с 40 до 100 компонентов: добавить 60 новых, реально интерактивных и визуально различающихся вариантов. Текущие 40 компонентов не переименовывать и не считать повторно.

## Источники и правила происхождения

- [shadcn/ui](https://ui.shadcn.com/docs/components) — источник доступных primitive-паттернов; upstream MIT. Использовать как reference/adapt, не копировать без сохранения MIT notice.
- [Watermelon UI](https://registry.watermelon.sh/animated-components) — источник animated React patterns; заявлена MIT-лицензия. Перед адаптацией конкретного исходника проверить страницу компонента и его зависимости.
- [Magic UI](https://magicui.design/docs/components) — reference для text/background/micro-interactions; проверять лицензию каждого конкретного элемента.
- [Motion Primitives](https://motion-primitives.com/) — reference для Motion-переходов и состояний.

Для ARCHI UI предпочтительна независимая реализация общей идеи (`implementation: independent`). Исходный код нельзя выдавать за original, если он адаптирован. Платные или неясно лицензированные элементы не вендорить.

## Новые 60 компонентов

| Категория | Варианты |
|---|---|
| Tabs | Sliding Indicator, Underline Reveal, Vertical Rail, Segmented Morph, Scrollable Tabs |
| Dialogs | Scale In, Blur Backdrop, Side Sheet, Bottom Sheet, Command Dialog |
| Tooltips | Fade, Magnetic, Rich Card, Shortcut, Follow Cursor |
| Toggles | Magnetic Switch, Neon Toggle, Segmented Toggle, Icon Toggle, Press-and-Hold |
| Selects | Morph Select, Search Select, Multi Select, Color Select, Command Select |
| Progress | Circular Ring, Segmented Bar, Number Ticker, Steps Progress, Gradient Meter |
| Carousels | Spring Track, Peek Cards, Vertical Reel, Cursor Scrub, Testimonial Stack |
| Badges | Pulse Status, Counter Badge, Gradient Badge, Notification Dot, Rotating Badge |
| Breadcrumbs | Slide Trail, Collapsible Trail, Animated Separator, Step Breadcrumbs, Overflow Breadcrumbs |
| Alerts | Slide In, Toast Stack, Action Alert, Progress Alert, Dismissible Banner |
| Chips | Filter Chips, Choice Chips, Removable Chips, Magnetic Chips, Stagger Chips |
| Timelines | Reveal Timeline, Alternating Timeline, Progress Timeline, Horizontal Timeline, Cursor Timeline |

## Реализационные правила

- Каждая запись получает отдельный исходник, отдельное demo key и registry entry.
- Shared primitives допустимы только для внутренней механики; внешний вариант должен иметь самостоятельное поведение и визуальную цель.
- Не добавлять Radix/Tailwind только ради одного компонента. Текущий ARCHI UI остаётся React + TypeScript + CSS + Motion.
- Каждая интеракция должна иметь keyboard/focus состояние, touch fallback и `prefers-reduced-motion` режим.
- Infinite motion останавливать вне viewport; listeners, timers и animation frames очищать.
- Добавлять партиями по 10–20 компонентов. После каждой партии: typecheck, registry validation, tests, build и browser smoke check.
- `status: ready` ставить только после проверки live demo; до этого `planned` или `validated`.

## Порядок партий

1. Tabs, Dialogs, Tooltips, Toggles — 20 компонентов.
2. Selects, Progress, Carousels — 15 компонентов.
3. Badges, Breadcrumbs, Alerts — 15 компонентов.
4. Chips, Timelines — 10 компонентов.

## Критерий завершения

В реестре ровно 100 уникальных IDs, 20 категорий, по 5 вариантов в каждой новой категории; все 100 имеют существующий componentPath, demo и проверенный build. Каталог не должен скрывать незавершённые варианты под статусом `ready`.
