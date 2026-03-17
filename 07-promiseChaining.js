/**
 * ЗАВДАННЯ 7: Ланцюжки промісів (Promise Chaining)
 * Ланцюжки промісів - потужний інструмент для послідовної обробки даних
 * Кожен .then() повертає новий проміс
 */

// ==================== ЗАВДАННЯ 7.1 ====================
/**
 * Створіть ланцюжок, який:
 * 1. Починається з числа 5
 * 2. Множить на 2
 * 3. Додає 10
 * 4. Конвертує в рядок
 * 
 * Очікуваний результат: "20"
 */
function simpleChain() {
    return Promise.resolve(5)
        .then((value) => value * 2)
        .then((value) => value + 10)
        .then((value) => String(value));
        // TODO: Додайте .then() для множення на 2
        // TODO: Додайте .then() для додавання 10
        // TODO: Додайте .then() для конвертації в рядок
}

// Перевірка:
simpleChain()
    .then(result => console.log(' Тест 7.1:', result)); // "20"




// ==================== ЗАВДАННЯ 7.4 ====================
/**
 * Створіть ланцюжок з обробкою помилок
 * Якщо number < 0 - кинути помилку
 * Інакше виконати обчислення
 */

function validateNumber(number) {
    if (number < 0) {
        throw new Error('Number must be positive');
    }
    return number;
}

/**
 * Створіть функцію, яка:
 * 1. Валідує число (використовуйте validateNumber)
 * 2. Множить на 2
 * 3. Додає 5
 * 4. Повертає результат у форматі {original: number, result: number}
 * 5. Обробляє помилки та повертає {error: string}
 * 
 * @param {number} number 
 * @returns {Promise<{original?: number, result?: number, error?: string}>}
 */
function safeCalculation(number) {
    return Promise.resolve(number)
        .then(n => validateNumber(n))
        .then(n => ({ original: number, result: n * 2 + 5 }))
        .catch(err => ({ error: err.message }));
    // TODO: Реалізуйте з обробкою помилок
}

// Перевірка:
safeCalculation(10)
    .then(result => console.log(' Тест 7.4a:', result));
// Очікується: { original: 10, result: 25 }

safeCalculation(-5)
    .then(result => console.log(' Тест 7.4b:', result));
// Очікується: { error: 'Number must be positive' }


// ==================== БОНУСНЕ ЗАВДАННЯ 7.6 🔥 ====================
/**
 * Створіть функцію, яка виконує серію трансформацій над рядком
 * і повертає історію всіх змін
 * 
 * @param {string} text 
 * @returns {Promise<{original: string, steps: string[], final: string}>}
 */
function transformWithHistory(text) {
    const original = text;
    return Promise.resolve(text)
        .then(t => t.toLowerCase())
        .then(t => t.replace(/\s/g,''))
        .then(t => t.split('').reverse().join(''))
        .then(final => ({ original, steps: [text.toLowerCase(), text.toLowerCase().replace(/\s/g, ''), final], final }));
    // TODO: Створіть ланцюжок, який:
    // 1. Зберігає оригінальний текст
    // 2. Конвертує в нижній регістр (зберегти в історію)
    // 3. Видаляє пробіли (зберегти в історію)
    // 4. Інвертує рядок (зберегти в історію)
    // 5. Повертає об'єкт з original, steps[], final
}

 transformWithHistory('Hello World')
     .then(result => console.log(' Тест 7.6:', result));
// Очікується: {
//   original: 'Hello World',
//   steps: ['hello world', 'helloworld', 'dlrowolleh'],
//   final: 'dlrowolleh'
// }


/**
 * ПИТАННЯ ДЛЯ САМОПЕРЕВІРКИ:
 * 
 * 1. Що повертає .then()?
 * 2. Чи можна повернути проміс з .then()?
 * 3. Що станеться якщо в .then() кинути помилку?
 * 4. Як працює .catch() в середині ланцюжка?
 * 5. Чи можна продовжити ланцюжок після .catch()?
 * 6. Яка різниця між return value та return Promise.resolve(value) в .then()?
 */
