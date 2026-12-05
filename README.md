# Task Tracker

[![CI and Docker delivery](https://github.com/Enotik339/task-tracker/actions/workflows/ci.yml/badge.svg)](https://github.com/Enotik339/task-tracker/actions/workflows/ci.yml)

Це невеликий застосунок зі списком завдань. Він працює на Node.js, Express та SQLite.

## Запуск локально

```powershell
npm ci
npm start
```

Сервер відкривається за адресою `http://localhost:3000`.

## API

- `GET /health` перевіряє, чи працює сервер.
- `GET /items` повертає початковий список.
- `/tasks` має запити для створення, перегляду, зміни та видалення завдань.

Документація API: [openapi.yaml](docs/api/openapi.yaml).

## Запуск у Docker

Збірка образу та запуск контейнера:

```powershell
docker build -t task-tracker-api:local .
docker run --name task-tracker-api --rm -d -p 3001:3000 task-tracker-api:local
curl.exe -i http://localhost:3001/health
docker logs task-tracker-api
docker stop task-tracker-api
```

Порт `3001` на комп'ютері спрямовується на порт `3000` у контейнері.

## CI/CD

GitHub Actions запускає `npm test` для push і pull request у `main`.
Після злиття змін у `main` збирається та публікується Docker-образ.

Образ у GHCR: `ghcr.io/enotik339/task-tracker-api:latest`.

Workflow: [переглянути запуски](https://github.com/Enotik339/task-tracker/actions/workflows/ci.yml).
