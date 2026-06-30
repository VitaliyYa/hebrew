# Иврить: новая версия сайта на Astro

Это новая статическая версия сайта `https://serbel.net/he/` для проекта об изучении современного иврита русскоязычной аудиторией. На первом этапе перенесена только часть контента: главная, несколько курсов, несколько материалов, страница-заглушка справочника предлогов и сокращенная страница об авторе.

## Быстрый старт после клонирования

Для локальной разработки нужен Node.js 24 или новее и npm. Удобнее всего установить Node через `nvm`, `fnm`, Volta или официальный installer с `https://nodejs.org/`.

Проверьте версии:

```bash
node --version
npm --version
```

Склонируйте репозиторий, перейдите в папку проекта и установите зависимости:

```bash
git clone <repo-url>
cd hebrew
npm install
```

Запустите dev-сервер:

```bash
npm run dev
```

Локальный сайт будет доступен по адресу, который Astro покажет в терминале. Для GitHub Pages base path используется адрес вида `http://localhost:4321/hebrew/`.

## Стек

- Astro 7+
- TypeScript
- Tailwind CSS 4.3
- Markdown для курсов и материалов
- TypeScript data-файлы для настроек сайта, UI-строк и навигации
- полностью статическая сборка для GitHub Pages

MDX, React, Svelte, backend и базы данных не используются.

## Структура проекта

```text
src/
  components/        Astro-компоненты интерфейса
  content/
    courses/         Markdown-страницы курсов
    materials/       Markdown-страницы материалов
  data/
    navigation.ts    основная навигация
    site.ts          настройки сайта
    ui.ts            UI-строки и задел под i18n
    prepositions/    место для будущих данных справочника
  layouts/           базовый и контентный layouts
  pages/             маршруты Astro
docs/
  decisions.md       архитектурные решения
  url-mapping.md     сопоставление старых и новых URL
```

## Локальный запуск

```bash
npm install
npm run dev
```

Astro покажет локальный адрес в терминале.

## Production build

```bash
npm run build
```

Результат сборки появится в `dist/`.

## Preview production build

```bash
npm run preview
```

Команда показывает уже собранный production-сайт локально.

## Проверка типов и Astro

```bash
npm run check
```

## Как устроен контент

Курсы и материалы лежат в Markdown-коллекциях:

- `src/content/courses/`
- `src/content/materials/`

Каждый файл содержит frontmatter с заголовком, описанием, кратким резюме, порядком сортировки и тегами. Динамические страницы строятся из slug имени файла.

## Как добавить новый курс

Создайте файл `src/content/courses/my-course.md`:

```md
---
title: 'Название курса'
description: 'SEO-описание курса.'
summary: 'Краткий текст для карточки.'
level: 'ב / A2'
kind: 'basic'
order: 40
tags: ['бет', 'грамматика']
featured: false
---

Основной текст курса.
```

После этого страница появится по адресу `/courses/my-course/`.

## Как добавить новый материал

Создайте файл `src/content/materials/my-material.md`:

```md
---
title: 'Название материала'
description: 'SEO-описание материала.'
summary: 'Краткий текст для карточки.'
category: 'Глаголы'
order: 50
tags: ['глаголы']
featured: false
oldUrl: 'https://serbel.net/he/materials/example.html'
---

Основной текст материала.
```

После этого страница появится по адресу `/materials/my-material/`.

## Страница-заглушка справочника

Маршрут `/prepositions/` уже создан как красивая заглушка. Реальные данные справочника предлогов на этом этапе не извлекались из текущего HTML и не добавлялись в проект.

## Как позже добавить JSON-данные справочника

Место для будущих данных: `src/data/prepositions/`. В `src/data/prepositions/README.md` описан пример формата JSON. Рекомендуемый следующий шаг - добавить `prepositions.json`, TypeScript-тип и валидатор, а затем заменить заглушку `/prepositions/` на интерфейс поиска и карточки слов.

## Задел под i18n

Сейчас сайт использует русский язык и `lang="ru"`. Основные UI-строки находятся в `src/data/ui.ts`, настройки проекта - в `src/data/site.ts`, навигация - в `src/data/navigation.ts`.

Для будущих языков `ru`, `he`, `en` можно:

1. Расширить `UI` объектами `he` и `en`.
2. Добавить локализованные настройки сайта.
3. Выбрать URL-стратегию: `/ru/`, `/he/`, `/en/` или русский без префикса.
4. Разделить контентные коллекции по языкам или добавить поле `locale` во frontmatter.
5. Для иврита использовать `lang="he"` и `dir="rtl"` на уровне страниц или отдельных фрагментов.

## Deploy на GitHub Pages

В `astro.config.mjs` настроено:

```js
site: 'https://serbelnet.github.io',
base: '/hebrew/'
```

Если репозиторий принадлежит другому GitHub username, замените `site` на `https://<username>.github.io`.

Workflow `.github/workflows/deploy.yml` запускается при push в ветку `main`, собирает Astro-проект и публикует `dist` через GitHub Pages.

Чтобы включить GitHub Pages:

1. Откройте настройки репозитория на GitHub.
2. Перейдите в `Settings -> Pages`.
3. В `Build and deployment` выберите source `GitHub Actions`.
4. Сделайте push в `main`.
5. Проверьте деплой по адресу `https://<username>.github.io/hebrew/`.

## Известные ограничения / TODO

- Перенесена только часть старого контента.
- Справочник предлогов пока является заглушкой.
- Старые `.html` URL не имеют автоматических redirect-страниц.
- Поиск и фильтрация материалов пока не реализованы.
- `site` в `astro.config.mjs` может потребовать замену username перед публикацией.
- Полноценная мультиязычность еще не реализована.
