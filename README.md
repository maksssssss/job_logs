# Журнал работ на строительном объекте

Тестовое задание: простой «Журнал работ», в котором прораб ведёт учёт выполненных работ — дата, вид работ, объём, исполнитель. Поддерживаются CRUD-операции, сортировка и фильтрация по дате, а также справочник видов работ.

## Стек и почему он

| Слой | Технология | Почему |
|---|---|---|
| Frontend | **React 19 + TypeScript + Vite** | Современный SPA-стек с быстрой dev-итерацией |
| UI | **HeroUI v3** (Tailwind CSS v4) | Готовые `Table`/`Modal`/`Select`/`Input` на React Aria — accessibility и UX из коробки. Все стили — utility-классы Tailwind в `rem`, никаких пикселей |
| State / API | **Redux Toolkit + RTK Query** | Декларативное получение данных, кэш-инвалидация по тегам, минимум boilerplate |
| Формы | **react-hook-form + zod** | Типобезопасная валидация на клиенте, зеркалит DTO бэкенда |
| Backend | **NestJS** | Модульная архитектура с DI, глобальный `ValidationPipe` + `class-validator` |
| ORM | **Prisma** | Декларативная схема (`schema.prisma`), типизированный клиент (`findMany`/`create`/`update`/`delete`), миграции и сид через CLI, FK-ограничения |
| База данных | **PostgreSQL 16** | Реляционная БД с поддержкой нормализованного справочника видов работ |
| Запуск | **Docker Compose** | Один контейнер на каждый слой, поднимается одной командой |

## Быстрый старт

Требуется только Docker.

**Windows (PowerShell) — одна команда:**
```powershell
.\start.ps1
```
Скрипт скопирует `.env`, поднимет контейнеры, дождётся готовности сервера и выведет адреса.

**Linux / macOS / вручную:**
```bash
cp .env.example .env
docker compose up --build
```

После старта доступно:
- Frontend (UI): <http://localhost:5173>
- Backend (API): <http://localhost:3000/api>
- Database:      `postgres://postgres:postgres@localhost:5432/journal`

При первом старте сервер дождётся PostgreSQL, прогонит `prisma migrate deploy`, выполнит `prisma db seed` (10 типовых видов работ, идемпотентный `createMany skipDuplicates`) и поднимет NestJS.

## Структура проекта

```
test-project/
├── client/                 # Vite + React 19 + HeroUI v3
│   ├── src/
│   │   ├── api/            # RTK Query слайсы (baseApi, workTypes, workEntries)
│   │   ├── components/     # WorkEntriesTable, WorkEntryFormModal, FiltersBar, ...
│   │   ├── pages/          # JournalPage
│   │   ├── schemas/        # zod-схемы форм
│   │   ├── store/          # Redux store
│   │   └── types/          # TS-интерфейсы доменных моделей
│   ├── Dockerfile          # multi-stage: node build → nginx
│   └── nginx.conf          # /api → server:3000
├── server/                 # NestJS + Prisma
│   ├── prisma/
│   │   ├── schema.prisma   # модели WorkType, WorkEntry
│   │   ├── migrations/     # генерируются `prisma migrate dev`
│   │   └── seed.ts         # createMany skipDuplicates для work_types
│   ├── src/
│   │   ├── prisma/         # PrismaService + global PrismaModule
│   │   ├── work-types/     # CRUD /api/work-types
│   │   ├── work-entries/   # CRUD /api/work-entries
│   │   ├── app.module.ts
│   │   └── main.ts
│   ├── Dockerfile
│   └── docker-entrypoint.sh   # wait-for db → prisma migrate deploy → prisma db seed → node dist/main
├── docker-compose.yml
├── .env.example
└── README.md
```

## API

Базовый префикс: `/api`

| Метод | Путь | Назначение |
|---|---|---|
| GET | `/work-types` | Список видов работ (для dropdown) |
| GET | `/work-entries?dateFrom=&dateTo=&workTypeId=&sortBy=performedAt&order=DESC` | Список записей с фильтром/сортировкой |
| POST | `/work-entries` | Создать запись |
| PATCH | `/work-entries/:id` | Обновить запись |
| DELETE | `/work-entries/:id` | Удалить запись (204) |

**Тело запроса для POST/PATCH:**
```json
{
  "performedAt": "2026-05-28",
  "workTypeId": "<uuid>",
  "volume": 24.5,
  "executorFullName": "Иванов Иван Иванович"
}
```

Валидация на сервере — `class-validator` с глобальным `ValidationPipe({ whitelist: true, transform: true, forbidNonWhitelisted: true })`. Невалидные запросы возвращают `400 Bad Request` со списком ошибок.

## Локальная разработка без Docker

```bash
# PostgreSQL — поднимите вручную или через `docker compose up db`
# затем:

# Server
cd server
npm install                  # postinstall выполнит prisma generate
DATABASE_URL=postgresql://postgres:postgres@localhost:5432/journal?schema=public \
  npm run prisma:migrate:deploy
DATABASE_URL=postgresql://postgres:postgres@localhost:5432/journal?schema=public \
  npm run prisma:seed
DATABASE_URL=postgresql://postgres:postgres@localhost:5432/journal?schema=public \
  npm run start:dev          # http://localhost:3000

# Client (в другом терминале)
cd client
npm install
npm run dev                  # http://localhost:5173 (Vite проксирует /api → :3000)
```

## Миграции и сид

```bash
cd server
npm run prisma:migrate:dev      # создать новую миграцию по изменениям в schema.prisma
npm run prisma:migrate:deploy   # применить накопленные миграции (prod)
npm run prisma:seed             # вставить типовые виды работ (idempotent)
npm run prisma:studio           # GUI для просмотра данных (http://localhost:5555)
```

Сид использует `prisma.workType.createMany({ skipDuplicates: true })` — повторный запуск ничего не сломает.

## Что можно улучшить дальше

- Аутентификация (роли «прораб»/«админ»)
- Пагинация и поиск по ФИО исполнителя
- Экспорт журнала в Excel/PDF
- Аудит изменений (кто/когда менял запись)
- E2E-тесты (Playwright) и unit-тесты сервисов NestJS
