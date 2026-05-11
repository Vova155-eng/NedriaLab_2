"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
//Guard функція для завантажуваного стану
function isLoadingState(state) {
    return state.status === "loading";
}
//Guard функція для успішного стану
function isSuccessState(state) {
    return state.status === "success";
}
//Guard функція для провального стану
function isErrorState(state) {
    return state.status === "error";
}
//функція для повернення рядку залежно від стану
function renderState(state, renderData) {
    if (isLoadingState(state)) {
        return "⏳ Завантаження...";
    }
    if (isSuccessState(state)) {
        return "✅ Завантажено о " + state.loadedAt.toLocaleTimeString() + ": " + renderData(state.data);
    }
    if (isErrorState(state)) {
        return "❌ Помилка " + state.code + ": " + state.message;
    }
    return "Невідомий стан";
}
function processValue(value) {
    if (value === null || value === undefined) {
        return "(порожнє значення)";
    }
    //перевірка на рядок
    if (typeof value === "string") {
        return "Рядок: '" + value + "' (" + value.length + " символів)";
    }
    //перевірка на число
    if (typeof value === "number") {
        let parity;
        if (value % 2 === 0) {
            parity = "парне";
        }
        else {
            parity = "непарне";
        }
        return "Число: " + value + " (" + parity + ")";
    }
    //перевірка на булеве значення
    if (typeof value === "boolean") {
        let boolText;
        if (value === true) {
            boolText = "так";
        }
        else {
            boolText = "ні";
        }
        return "Булеве: " + boolText;
    }
    return "Невідомий тип";
}
//функція, що повертає повертає мітку статусу
function getStatusLabel(status) {
    switch (status) {
        case "todo":
            return "Очікує виконання";
        case "in_progress":
            return "У процесі";
        case "done":
            return "Завершено";
        case "cancelled":
            return "Скасовано";
        default:
            //обробка випадку неіснуючого статусу
            const _exhaustiveCheck = status;
            return _exhaustiveCheck;
    }
}
console.log("=== Завдання 5: Type Guards та звуження типів ===");
const states = [
    { status: "loading" },
    { status: "success", data: [], loadedAt: new Date() },
    { status: "error", message: "Not found", code: 404 },
];
states.forEach((state) => {
    console.log(renderState(state, (tasks) => `${tasks.length} задач`));
});
// Демонстрація processValue
const values = [
    "TypeScript",
    42,
    true,
    null,
    undefined,
    0,
    "",
];
values.forEach((v) => console.log(processValue(v)));
//# sourceMappingURL=task-5.js.map