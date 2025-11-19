# List of People

Проект для отображения списка людей с возможностью поиска и просмотра детальной информации.

## Структура проекта

Проект состоит из двух частей:

- **server** — бэкенд сервер (Fastify)
- **list-of-people** — фронтенд приложение (Next.js)

## Требования

- Node.js (версия 18 или выше)
- npm или yarn

## Установка и запуск

### Бэкенд (Server)

1. Перейдите в папку `server`:
```bash
cd server
```

2. Установите зависимости:
```bash
npm install
```

3. Запустите сервер разработки:
```bash
npm run dev
```

Сервер будет доступен по адресу: [http://localhost:3001](http://localhost:3001)

### Фронтенд (List of People)

1. Перейдите в папку `list-of-people`:
```bash
cd list-of-people
```

2. Установите зависимости:
```bash
npm install
```

3. Запустите приложение разработки:
```bash
npm run dev
```

Приложение будет доступно по адресу: [http://localhost:3000](http://localhost:3000)

## Порты

- **Фронтенд**: `http://localhost:3000`
- **Бэкенд**: `http://localhost:3001`

## Технологии

### Бэкенд
- Fastify — веб-фреймворк
- TypeScript
- CORS для кросс-доменных запросов

### Фронтенд
- Next.js 16
- React 19
- TypeScript
- Tailwind CSS 4
- SCSS

## Скрипты

### Server
- `npm run dev` — запуск сервера в режиме разработки
- `npm run build` — сборка проекта
- `npm run start` — запуск production версии
- `npm run docker:build` — сборка Docker образа
- `npm run docker:up` — запуск контейнера
- `npm run docker:stop` — остановка контейнера

### Frontend
- `npm run dev` — запуск в режиме разработки
- `npm run build` — сборка production версии
- `npm run start` — запуск production версии
- `npm run lint` — проверка кода линтером

## Особенности

- Поиск людей по имени
- Модальное окно с детальной информацией о человеке
- Адаптивный дизайн
- Блокировка скролла при открытии модального окна
- Оптимизированная работа со скроллбаром

# list-of-people-1
