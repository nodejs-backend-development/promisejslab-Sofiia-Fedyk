/**
 * ЗАВДАННЯ 11: Promise.allSettled()
 * 
 * Promise.allSettled() чекає на завершення ВСІХ промісів,
 * незалежно від того, виконалися вони успішно чи з помилкою
 */

// ==================== ЗАВДАННЯ 11.1 ====================
/**
 * Використайте Promise.allSettled() для обробки масиву промісів
 * Порахуйте скільки успішних і скільки невдалих
 */
function analyzeResults(promises) {
    // TODO: Використайте Promise.allSettled()
    // Поверніть об'єкт {successful: number, failed: number, results: [...]}
    return Promise.allSettled(promises).then(results => ({
        successful: results.filter(r => r.status === 'fulfilled').length,
        failed: results.filter(r => r.status === 'rejected').length,
        results
    }));
}

// Перевірка:
const testPromises1 = [
    Promise.resolve(1),
    Promise.reject(new Error('Fail')),
    Promise.resolve(3),
    Promise.reject(new Error('Another fail')),
    Promise.resolve(5)
];

analyzeResults(testPromises1)
    .then(stats => {
        console.log(' Тест 11.1:', stats);
        // Очікується: {successful: 3, failed: 2, results: [...]}
    });


// ==================== ЗАВДАННЯ 11.2 ====================
/**
 * Відправити email всім користувачам
 * Повернути статистику: скільки відправлено, скільки помилок
 */

function sendEmail(email) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            // 30% шанс помилки
            if (Math.random() > 0.7) {
                reject(new Error(`Failed to send to ${email}`));
            } else {
                resolve(`Email sent to ${email}`);
            }
        }, 100);
    });
}

/**
 * @param {string[]} emails 
 * @returns {Promise<{sent: number, failed: number, details: object[]}>}
 */
async function sendBulkEmails(emails) {
    // TODO: Відправте email всім і поверніть статистику
    const results = await Promise.allSettled(emails.map(email => sendEmail(email)));
    const sent = results.filter(r => r.status === 'fulfilled').length;
    const failed = results.filter(r => r.status === 'rejected').length;
    return { sent, failed, details: results };
}

// Перевірка:
const emails = ['user1@test.com', 'user2@test.com', 'user3@test.com', 'user4@test.com'];
sendBulkEmails(emails)
    .then(result => console.log(' Тест 11.2:', result));


// ==================== ЗАВДАННЯ 11.3 ====================
/**
 * Завантажити дані з кількох API
 * Використати успішні результати, логувати помилки
 */

function fetchAPI(url) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (url.includes('broken')) {
                reject(new Error(`API ${url} is down`));
            } else {
                resolve({ url, data: `Data from ${url}` });
            }
        }, Math.random() * 300);
    });
}

/**
 * @param {string[]} urls 
 * @returns {Promise<{successful: object[], failed: Error[]}>}
 */
async function fetchMultipleAPIs(urls) {
    // TODO: Завантажте дані з усіх URL
    // Поверніть успішні результати та логи помилок
    const results = await Promise.allSettled(urls.map(url => fetchAPI(url)));
    return {
        successful: results.filter(r => r.status === 'fulfilled').map(r => r.value),
        failed: results.filter(r => r.status === 'rejected').map(r => r.reason)
    };
}

// Перевірка:
const apis = [
    'https://api1.com/data',
    'https://api2-broken.com/data',
    'https://api3.com/data',
    'https://api4-broken.com/data',
    'https://api5.com/data'
];

fetchMultipleAPIs(apis)
    .then(result => {
        console.log(' Тест 11.3:');
        console.log('  Successful:', result.successful.length);
        console.log('  Failed:', result.failed.length);
    });




// ==================== ЗАВДАННЯ 11.5 ====================
/**
 * Пакетна обробка даних з детальним звітом
 * Для кожного елемента треба виконати кілька операцій
 */

function validateData(data) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (data.value < 0) {
                reject(new Error('Negative value'));
            } else {
                resolve({ ...data, validated: true });
            }
        }, 50);
    });
}

function processData(data) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (data.value > 100) {
                reject(new Error('Value too large'));
            } else {
                resolve({ ...data, processed: true, result: data.value * 2 });
            }
        }, 50);
    });
}

function saveData(data) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (Math.random() > 0.8) {
                reject(new Error('Database error'));
            } else {
                resolve({ ...data, saved: true });
            }
        }, 50);
    });
}

/**
 * Для кожного item виконайте всі три операції
 * Використайте Promise.allSettled() на двох рівнях:
 * 1. Для операцій над одним item
 * 2. Для всіх items
 * 
 * @param {object[]} items 
 * @returns {Promise<{totalItems: number, fullyProcessed: number, partiallyProcessed: number, failed: number, details: object[]}>}
 */
async function processBatchWithDetails(items) {
    // TODO: Складна пакетна обробка з детальною статистикою
    const itemResults = await Promise.allSettled(
        items.map(item =>
            validateData(item)
                .then(d => processData(d))
                .then(d => saveData(d))
        )
    );

    let fullyProcessed = 0, partiallyProcessed = 0, failed = 0;
    const details = itemResults.map((result, i) => {
        if (result.status === 'fulfilled') {
            fullyProcessed++;
            return { id: items[i].id, status: 'success', data: result.value };
        }
        const err = result.reason.message;
        if (err === 'Negative value' || err === 'Value too large') {
            failed++;
            return { id: items[i].id, status: 'failed', error: err };
        }
        partiallyProcessed++;
        return { id: items[i].id, status: 'partial', error: err };
    });

    return { totalItems: items.length, fullyProcessed, partiallyProcessed, failed, details };
}

// Перевірка:
const dataItems = [
    { id: 1, value: 10 },
    { id: 2, value: -5 },
    { id: 3, value: 50 },
    { id: 4, value: 150 },
    { id: 5, value: 30 }
];

processBatchWithDetails(dataItems)
    .then(report => {
        console.log(' Тест 11.5: Batch Processing Report');
        console.log(report);
    });

/**
 * ПИТАННЯ ДЛЯ САМОПЕРЕВІРКИ:
 * 
 * 1. Яка різниця між Promise.all() та Promise.allSettled()?
 * 2. Коли краще використовувати Promise.allSettled()?
 * 3. Який формат результату у Promise.allSettled()?
 * 4. Чи може Promise.allSettled() кинути помилку?
 * 5. Як обробити результати Promise.allSettled()?
 * 6. Чи виконуються всі проміси до кінця?
 */
