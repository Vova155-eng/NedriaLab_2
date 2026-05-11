"use strict";
var __classPrivateFieldGet = (this && this.__classPrivateFieldGet) || function (receiver, state, kind, f) {
    if (kind === "a" && !f) throw new TypeError("Private accessor was defined without a getter");
    if (typeof state === "function" ? receiver !== state || !f : !state.has(receiver)) throw new TypeError("Cannot read private member from an object whose class did not declare it");
    return kind === "m" ? f : kind === "a" ? f.call(receiver) : f ? f.value : state.get(receiver);
};
var __classPrivateFieldSet = (this && this.__classPrivateFieldSet) || function (receiver, state, value, kind, f) {
    if (kind === "m") throw new TypeError("Private method is not writable");
    if (kind === "a" && !f) throw new TypeError("Private accessor was defined without a setter");
    if (typeof state === "function" ? receiver !== state || !f : !state.has(receiver)) throw new TypeError("Cannot write private member to an object whose class did not declare it");
    return (kind === "a" ? f.call(receiver, value) : f ? f.value = value : state.set(receiver, value)), value;
};
var _TaskManager_tasks, _TaskManager_nextId;
Object.defineProperty(exports, "__esModule", { value: true });
class TaskManager {
    constructor(initialTasks = []) {
        _TaskManager_tasks.set(this, []);
        _TaskManager_nextId.set(this, 1);
        initialTasks.forEach(task => this.addTask(task));
    }
    //метод додавання завдання. передаємо завдання і вилучаємо id та createdAt
    addTask(dto) {
        var _a, _b;
        //створюємо нове завдання
        const newTask = {
            //копіюємо поля
            title: dto.title,
            description: dto.description,
            status: dto.status,
            priority: dto.priority,
            assignee: dto.assignee,
            dueDate: dto.dueDate,
            //змінюємо поля
            id: (__classPrivateFieldSet(this, _TaskManager_nextId, (_b = __classPrivateFieldGet(this, _TaskManager_nextId, "f"), _a = _b++, _b), "f"), _a),
            createdAt: new Date()
        };
        //додаємо в масив нове завдання
        __classPrivateFieldGet(this, _TaskManager_tasks, "f").push(newTask);
        return newTask;
    }
    //метод оновлення задачі
    updateTask(id, updates) {
        //
        const index = __classPrivateFieldGet(this, _TaskManager_tasks, "f").findIndex(task => task.id === id);
        if (index === -1)
            return null;
        //об'єднуємо старі дані задачі з новими оновленнями
        __classPrivateFieldGet(this, _TaskManager_tasks, "f")[index] = { ...__classPrivateFieldGet(this, _TaskManager_tasks, "f")[index], ...updates };
        return __classPrivateFieldGet(this, _TaskManager_tasks, "f")[index];
    }
    deleteTask(id) {
        const initialLength = __classPrivateFieldGet(this, _TaskManager_tasks, "f").length;
        //залишаємо в масиві тільки ті задачі, ід яких не збігається з переданим
        __classPrivateFieldSet(this, _TaskManager_tasks, __classPrivateFieldGet(this, _TaskManager_tasks, "f").filter(t => t.id !== id), "f");
        //якщо довжина змінилася то видалення пройшло успішно
        return __classPrivateFieldGet(this, _TaskManager_tasks, "f").length < initialLength;
    }
    //гетер масиву задач
    get tasks() {
        return [...__classPrivateFieldGet(this, _TaskManager_tasks, "f")];
    }
    //геттер кількості задач
    get count() {
        return __classPrivateFieldGet(this, _TaskManager_tasks, "f").length;
    }
    //метод пошуку за ід
    getById(id) {
        return __classPrivateFieldGet(this, _TaskManager_tasks, "f").find(task => task.id === id);
    }
}
_TaskManager_tasks = new WeakMap(), _TaskManager_nextId = new WeakMap();
class FilteredTaskManager extends TaskManager {
    //метод фільтрації за статусом
    getByStatus(status) {
        return this.tasks.filter(task => task.status === status);
    }
    //метод фільтрації за пріоритетом
    getByPriority(priority) {
        return this.tasks.filter(task => task.priority === priority);
    }
    //метод фільтрації за робітником
    getByAssignee(assignee) {
        return this.tasks.filter(task => task.assignee === assignee);
    }
    //метод повернення просрочених задач
    getOverdue() {
        const now = new Date();
        return this.tasks.filter(task => task.dueDate && task.dueDate < now &&
            (task.status !== "done" && task.status !== "cancelled"));
    }
}
console.log("=== Завдання 3: Класи та модифікатори доступу ===");
const manager = new FilteredTaskManager();
const task1 = manager.addTask({
    title: "Розробити API",
    description: "REST API для задач",
    status: "in_progress",
    priority: "high",
    assignee: "Іван",
    dueDate: new Date("2025-02-01"),
});
manager.addTask({
    title: "Написати тести",
    description: "Покрити unit-тестами основну логіку",
    status: "todo",
    priority: "medium",
    assignee: null,
    dueDate: new Date("2025-02-15"),
});
manager.addTask({
    title: "Налаштувати БД",
    description: "Підключити PostgreSQL, виконати міграції",
    status: "done",
    priority: "critical",
    assignee: "Олена Коваль",
    dueDate: new Date("2025-01-20"),
});
manager.addTask({
    title: "Оновити документацію",
    description: "Описати API у Swagger",
    status: "todo",
    priority: "low",
    assignee: null,
    dueDate: null,
});
manager.addTask({
    title: "Code review",
    description: "Перевірити pull request від команди",
    status: "cancelled",
    priority: "medium",
    assignee: "Андрій Лисенко",
    dueDate: new Date("2025-01-25"),
});
console.log("Додано:", task1);
console.log("Кількість задач:", manager.count);
console.log("Всього задач: " + manager.count);
console.log("\nПошук за статусом 'todo': ");
console.log(manager.getByStatus("todo"));
console.log("\nпошук за робітником 'Олена Коваль':");
console.log(manager.getByAssignee("Олена Коваль"));
console.log("\nпошук за статусом: ");
console.log(manager.getByPriority("high"));
console.log("\nперевірка прострочених задач: ");
console.log(manager.getOverdue());
console.log("\nоновлення задачі №1 (зміна статусу): ");
manager.updateTask(1, { status: "done", assignee: "DrPepper" });
console.log(manager.getById(1));
console.log("\nВидалення задачі №4:");
const isDeleted = manager.deleteTask(4);
console.log(" видалено: " + isDeleted + ". Залишилось задач:  " + manager.count);
//# sourceMappingURL=task-3.js.map