"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class BaseNotifier {
    constructor(name) {
        this.name = name;
    }
    // Шаблонний метод — спільна логіка для всіх нащадків
    notify(to, subject, body) {
        console.log(`[${this.name}] Надсилання сповіщення...`);
        this.send(to, subject, body);
        console.log(`[${this.name}] Сповіщення надіслано`);
    }
}
//клас для емейл розсилки
class EmailNotifier extends BaseNotifier {
    constructor(smtpServer) {
        super("Email");
        this.smtpServer = smtpServer;
    }
    //реалізація абстрактного методу батьківського класу
    send(to, subject, body) {
        const shortBody = body.substring(0, 50);
        console.log("📧 Email → " + to + ": \"" + subject +
            "\" | Тіло: " + shortBody + " через " + this.smtpServer);
    }
}
//клас для смс розсилки
class SmsNotifier extends BaseNotifier {
    constructor(phonePrefix = "+380") {
        super("SMS");
        this.phonePrefix = phonePrefix;
    }
    //реалізація абстрактного методу батьківського класу
    send(to, subject, body) {
        const shortBody = body.substring(0, 160);
        console.log("📱 SMS → " + this.phonePrefix + to + ": \"" + shortBody + "\"");
    }
}
//функція для розсилки сповіщень через усі канали
function sendBulkNotification(notifiers, to, subject, body) {
    notifiers.forEach(function (notifier) {
        //виклик спільниого шаблонного методу
        notifier.notify(to, subject, body);
    });
}
console.log("=== Завдання 4: Наслідування та поліморфізм ===");
const notifiers = [
    new EmailNotifier("smtp.gmail.com"),
    new SmsNotifier(),
];
// Параметр to — рядок-адресат; його формат залежить від каналу
sendBulkNotification(notifiers, "user@example.com", "Нова задача призначена", "Вам призначено задачу 'Розробити API' з пріоритетом high. Дедлайн: 01.02.2025");
//# sourceMappingURL=task-4.js.map