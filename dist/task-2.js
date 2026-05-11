"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const config_1 = require("./config");
const tasks = [
    {
        id: 1 + config_1.VARIANT,
        title: "Розробити API",
        description: "Реалізувати REST API для управління задачами",
        status: "in_progress",
        priority: "high",
        assignee: "Іван Петренко",
        createdAt: new Date("2025-01-10"),
        dueDate: new Date("2025-02-01"),
    },
    {
        id: 2 + config_1.VARIANT,
        title: "Написати тести",
        description: "Покрити unit-тестами основну логіку",
        status: "todo",
        priority: "medium",
        assignee: null,
        createdAt: new Date("2025-01-12"),
        dueDate: new Date("2025-02-15"),
    },
    {
        id: 3 + config_1.VARIANT,
        title: "Налаштувати БД",
        description: "Підключити PostgreSQL, виконати міграції",
        status: "done",
        priority: "critical",
        assignee: "Олена Коваль",
        createdAt: new Date("2025-01-05"),
        dueDate: new Date("2025-01-20"),
    },
    {
        id: 4 + config_1.VARIANT,
        title: "Оновити документацію",
        description: "Описати API у Swagger",
        status: "todo",
        priority: "low",
        assignee: null,
        createdAt: new Date("2025-01-15"),
        dueDate: null,
    },
    {
        id: 5 + config_1.VARIANT,
        title: "Code review",
        description: "Перевірити pull request від команди",
        status: "cancelled",
        priority: "medium",
        assignee: "Андрій Лисенко",
        createdAt: new Date("2025-01-18"),
        dueDate: new Date("2025-01-25"),
    },
];
//метод повернення успішної відповіді
function createSuccessResponse(data) {
    return { data, status: 1, message: "Success", timestamp: new Date() };
}
//метод повернення провальної відповіді
function createErrorResponse(message) {
    return { data: null, status: 0, message, timestamp: new Date() };
}
const newTask = {
    //вилучили поля ID та createdAt
    title: "задача",
    description: "Опис задачі",
    status: "todo",
    priority: "medium",
    assignee: null,
    dueDate: new Date("2012-12-12")
};
const updatedTask = {
    status: "done" //немає обов'язкових полів і можна передати навіть одне
};
function filterTasks(tasks, key, value) {
    return tasks.filter((task) => task[key] === value);
}
console.log("=== Завдання 2: Generics та Utility Types ===");
console.log("Варіант:", config_1.VARIANT);
//фільтрація за статусом
const inProgress = filterTasks(tasks, "status", "in_progress");
console.log("Задачі в роботі:", inProgress);
//фільтрація за пріоритетом
const highPriority = filterTasks(tasks, "priority", "high");
console.log("Високий пріоритет:", highPriority);
//фільтрація за ід
const specificTask = filterTasks(tasks, "id", 3 + config_1.VARIANT);
console.log("Задача за ID:", specificTask);
//# sourceMappingURL=task-2.js.map