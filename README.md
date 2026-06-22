# Дошка оголошень

Веб-застосунок для публікації та перегляду оголошень. Реалізовано на Express, EJS та Prisma (SQLite).

## Можливості

- Перегляд списку оголошень з пошуком, сортуванням та пагінацією
- Детальний перегляд оголошення
- Створення нового оголошення з серверною валідацією
- Видалення оголошення через DELETE запит

## Запуск

```bash
npm install
npx prisma migrate dev --name init
npm start
```

Сервер доступний за адресою: http://localhost:3000

## Структура проєкту

```
announcement-board/
├── prisma/schema.prisma
├── public/styles.css
├── views/
├── app.js
└── package.json
```
