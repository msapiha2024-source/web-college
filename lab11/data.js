const todos = [
  {
    id: "1",
    userId: 19,
    title: "Спроєктувати REST API на Express.js",
    description: "Налаштувати express.json() та маршрути GET, POST, PUT, DELETE",
    tag: "Навчання",
    deadline: "2026-12-13",
    createdAt: 1796230000,
    isDone: false
  },
  {
    id: "2",
    userId: 19,
    title: "Підключити інтерактивний Swagger UI",
    description: "Описати OpenAPI 3.0 схеми й перевірити запити на /api-docs",
    tag: "Практика",
    deadline: "2026-12-19",
    createdAt: 1796230600,
    isDone: false
  }
];

module.exports = { todos };
