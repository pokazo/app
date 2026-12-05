# Лендинг pokazo.ru

> Проверено: 2026-03-05 · пивот B2B (школа/студенты сняты)

## Вердикт

Одна главная + SEO-посадочные **только под бизнес**. Герой — карточка-промпт. H1 = Wordstat «Нейросеть для презентаций». Учебные URL `/urok` `/doklad` `/shkola` `/studenty` → **301 на /**.

## IA и маршруты

`/`, `/login`, `/app`, плеер `/p/:id` на API. «Создать» без сессии → `/login?next=/app&topic=`.

SEO-посадочные (slashless canonical, prerender):

| Path | H1 |
|------|-----|
| `/business` | Презентация компании или продукта |
| `/pitch` | Питч и презентация для инвесторов |
| `/sales` | Презентация для продаж и КП |
| `/report` | Презентация отчёта о работе |

Чипы «Для кого» на главной: Компания · Питч · Продажи · Отчёт.

## Копирайт (канон)

**H1:** Нейросеть для презентаций  
**Placeholder:** Например: «Питч стартапа инвесторам, 10 слайдов»  
**CTA:** Создать  
Источник правды — `apps/web/src/home-copy.json`, аудитории — `apps/web/src/audience.json`.

Не писать: школа, урок, доклад как учебный сценарий, «лучше Gamma», «бесплатно навсегда».

## Метрика (счётчик 113441492)

| Goal id | Когда |
|---------|--------|
| `cta_create` | любой CTA Создать (`data-pk`) |
| `cta_create_business` | CTA с `/business` |
| `cta_create_pitch` | CTA с `/pitch` |
| `cta_create_sales` | CTA с `/sales` |
| `cta_create_report` | CTA с `/report` |
| `deck_free_ready` | первая бесплатная колода ready |
| `deck_free_ready_business` / `_pitch` / `_sales` / `_report` | free ready с audience slug |
| `payment_*` / `pricing_view` | оплаты и тарифы (без дублей по slug) |

Wiring: `apps/web/src/metrika.ts`, `free-deck-metrika.ts`. В стратегию Директа — только денежные цели.

## SEO

После `vite build` — `scripts/seo-build.mjs`. Nginx: `deploy/landing/spa.conf` (учебные path → 301 `/`, B2B try_files).

## История правок

| Дата | Что изменили |
|------|----------------|
| 2026-03-05 | Пивот B2B: убраны школа/студенты; `/pitch` `/sales` `/report`; цели Метрики по slug |
| 2026-11-07 | Канон `/business` (301 с `/biznes`) |
| 2026-10-12 | SEO-посадочные аудиторий (позже сняты учебные) |
| 2026-10-04 | Каркас Presentia + Wordstat |
