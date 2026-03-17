/**
 * ЗАВДАННЯ 21: Promise Queue - Черга Промісів
 * 
 * Черга промісів дозволяє контролювати порядок виконання асинхронних операцій
 * Це важливо коли порядок має значення
 */


// ==================== ЗАВДАННЯ 21.4 ⭐ ====================
/**
 * Створіть чергу з обмеженням часу виконання
 * Якщо завдання не виконується за заданий час - скасуйте його
 */
class TimedQueue {
    constructor(timeout = 5000) {
        this.queue = [];
        this.timeout = timeout;
        this.processing = false;
    }

    add(promiseFactory) {
        // TODO: Додайте з таймаутом
        this.queue.push(promiseFactory);
        if (!this.processing) this.process();
    }

    async process() {
        // TODO: Обробіть з таймаутом для кожного завдання
        // Використайте Promise.race() з таймером
        if (this.processing) return;
        this.processing = true;
        while (this.queue.length > 0) {
            const factory = this.queue.shift();
            const timeoutPromise = new Promise((_, reject) =>
                setTimeout(() => reject(new Error('Task timed out')), this.timeout)
            );
            try {
                await Promise.race([factory(), timeoutPromise]);
            } catch (err) {
                console.log('  Task failed:', err.message);
            }
        }
        this.processing = false;
    }
}

// Перевірка:
const queue4 = new TimedQueue(500);

queue4.add(() => new Promise(resolve => {
    setTimeout(() => {
        console.log('  Fast task completed');
        resolve();
    }, 200);
}));

queue4.add(() => new Promise(resolve => {
    setTimeout(() => {
        console.log('  This should not print');
        resolve();
    }, 1000);
}));

console.log(' Тест 21.4: Черга з таймаутом');


// ==================== ЗАВДАННЯ 21.5 ====================
/**
 * Створіть чергу з автоматичним retry
 * Якщо завдання падає - спробуйте ще раз
 */
class RetryQueue {
    constructor(maxRetries = 3) {
        this.queue = [];
        this.maxRetries = maxRetries;
        this.processing = false;
    }

    add(promiseFactory, retries = 0) {
        // TODO: Додайте з можливістю retry
        this.queue.push({ factory: promiseFactory, retries });
        if (!this.processing) this.process();
    }

    async process() {
        // TODO: Обробіть з retry логікою
        // Якщо завдання падає і retries < maxRetries - спробуйте знову
        if (this.processing) return;
        this.processing = true;
        while (this.queue.length > 0) {
            const { factory, retries } = this.queue.shift();
            try {
                await factory();
            } catch (err) {
                if (retries < this.maxRetries) {
                    this.queue.unshift({ factory, retries: retries + 1 });
                } else {
                    console.log('  Task failed after max retries:', err.message);
                }
            }
        }
        this.processing = false;
    }
}

// Перевірка:
const queue5 = new RetryQueue(3);
let attempt = 0;

queue5.add(() => {
    attempt++;
    console.log(`  Attempt ${attempt}`);
    if (attempt < 3) {
        return Promise.reject(new Error('Failed'));
    }
    return Promise.resolve('Success!');
});

console.log(' Тест 21.5: Черга з retry');


// ==================== ЗАВДАННЯ 21.6 ====================
/**
 * Створіть чергу з callback'ами для моніторингу
 */
class MonitoredQueue {
    constructor(options = {}) {
        this.queue = [];
        this.processing = false;
        this.onStart = options.onStart || (() => {});
        this.onComplete = options.onComplete || (() => {});
        this.onError = options.onError || (() => {});
        this.stats = {
            total: 0,
            completed: 0,
            failed: 0
        };
    }

    add(promiseFactory) {
        // TODO: Додайте з моніторингом
        this.stats.total++;
        this.queue.push(promiseFactory);
        if (!this.processing) this.process();
    }

    async process() {
        // TODO: Обробіть з викликом callback'ів
        // onStart перед кожним завданням
        // onComplete після успішного виконання
        // onError при помилці
        if (this.processing) return;
        this.processing = true;
        let index = 0;
        while (this.queue.length > 0) {
            const factory = this.queue.shift();
            this.onStart(index);
            try {
                const result = await factory();
                this.stats.completed++;
                this.onComplete(index, result);
            } catch (err) {
                this.stats.failed++;
                this.onError(index, err);
            }
            index++;
        }
        this.processing = false;
    }

    getStats() {
        return this.stats;
    }
}

// Перевірка:
const queue6 = new MonitoredQueue({
    onStart: (index) => console.log(`  Starting task ${index + 1}`),
    onComplete: (index, result) => console.log(`  Task ${index + 1} completed`),
    onError: (index, error) => console.log(`  Task ${index + 1} failed:`, error.message)
});

queue6.add(() => Promise.resolve('OK'));
queue6.add(() => Promise.reject(new Error('Fail')));
queue6.add(() => Promise.resolve('OK'));

console.log('Тест 21.6: Черга з моніторингом');


/**
 * ПИТАННЯ ДЛЯ САМОПЕРЕВІРКИ:
 * 
 * 1. Яка різниця між чергою та паралельним виконанням?
 * 2. Коли краще використовувати чергу з пріоритетами?
 * 3. Як реалізувати LIFO (Last In, First Out) чергу?
 * 4. Чи потрібна черга якщо є concurrency limit?
 * 5. Як захистити чергу від memory leaks?
 * 6. Що таке backpressure і як черга допомагає з ним?
 * 7. Як тестувати асинхронні черги?
 */
