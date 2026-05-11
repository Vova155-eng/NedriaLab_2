"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const tasks = [
    {
        id: 1,
        title: "Розробити API",
        description: "Реалізувати REST API для управління задачами",
        status: "in_progress",
        priority: "high",
        assignee: "Іван Петренко",
        createdAt: new Date("2025-01-10"),
        dueDate: new Date("2025-02-01"),
    },
    {
        id: 2,
        title: "Написати тести",
        description: "Покрити unit-тестами основну логіку",
        status: "todo",
        priority: "medium",
        assignee: null,
        createdAt: new Date("2025-01-12"),
        dueDate: new Date("2025-02-15"),
    },
    {
        id: 3,
        title: "Налаштувати БД",
        description: "Підключити PostgreSQL, виконати міграції",
        status: "done",
        priority: "critical",
        assignee: "Олена Коваль",
        createdAt: new Date("2025-01-05"),
        dueDate: new Date("2025-01-20"),
    },
    {
        id: 4,
        title: "Оновити документацію",
        description: "Описати API у Swagger",
        status: "todo",
        priority: "low",
        assignee: null,
        createdAt: new Date("2025-01-15"),
        dueDate: null,
    },
    {
        id: 5,
        title: "Code review",
        description: "Перевірити pull request від команди",
        status: "cancelled",
        priority: "medium",
        assignee: "Андрій Лисенко",
        createdAt: new Date("2025-01-18"),
        dueDate: new Date("2025-01-25"),
    },
];
function getTaskStats(tasks) {
    let _total = 0;
    //оголошуємо змінну для обліку статусів
    let _byStatus = {
        todo: 0,
        in_progress: 0,
        done: 0,
        cancelled: 0
    };
    let _overdue = 0;
    //цикл, в якому проходимо по усім завданням
    for (let i = 0; i < tasks.length; i++) {
        let task = tasks[i]; //отримуємо об'єкт завдання
        //проходимо по кожному статусу в змінній обліку статусів
        for (let key of Object.keys(_byStatus)) {
            if (key == task.status) //перевіряємо, чи відповідає статус статусу поля завдання
             {
                _byStatus[key] += 1;
            } //якщо так, то збільшуємо це статус на 1 у змінній _byStatus
        }
        //перевірка, чи просрочене завдання.  
        if (task.dueDate && task.dueDate < new Date && (task.status != "done" && task.status != "cancelled")) {
            _overdue += 1;
        }
        _total += 1;
    }
    const taskStatus = { total: _total, byStatus: _byStatus, overdue: _overdue };
    return taskStatus; //повертаємо об'єкт
}
//функція форматування завдання
function formatTask(task) {
    return "[*" + task.id + "] " + task.description + " (" + task.priority + ", " + task.status + ")";
}
//виводимо результати:
console.log("=== Завдання 1: Базові типи, інтерфейси та type aliases ===");
for (let task of tasks) {
    console.log(formatTask(task));
}
console.log("Аналіз:");
console.log(getTaskStats(tasks));
//# sourceMappingURL=task-1.js.map