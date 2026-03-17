/**
 * ЗАВДАННЯ 1: Створення промісів з конструктором
 * 
 * Проміси можуть бути у трьох станах: pending, fulfilled, rejected
 * Ви повинні навчитися створювати проміси вручну
 */

// ==================== ЗАВДАННЯ 1.1 ====================
/**
 * Створіть проміс, який resolve або reject залежно від параметра
 * 
 * @param {boolean} itShouldResolve - Чи повинен проміс успішно виконатися
 * @returns {Promise<string, string>}
 */
function makePromiseWithConstructor(itShouldResolve) {

    return new Promise((resolve, reject) => {
  setTimeout(() => {
    if (itShouldResolve === true) {
        resolve('Success!');
    } else {
        reject('Failed!');
    }
    
  }, 300);
});
    // TODO: Створіть новий Promise
    // Якщо itShouldResolve === true, викличте resolve('Success!')
    // Інакше викличте reject('Failed!')
}

// Перевірка:
makePromiseWithConstructor(true)
    .then(result => console.log(' Тест 1.1 (resolve):', result))
    .catch(error => console.log('   Помилка:', error));

makePromiseWithConstructor(false)
    .then(result => console.log('   Не повинно виконатися'))
    .catch(error => console.log(' Тест 1.1 (reject):', error));



// ==================== ЗАВДАННЯ 1.3 ====================
/**
 * Створіть проміс з валідацією email
 * Якщо email містить @ та . - resolve з email
 * Інакше - reject з повідомленням про помилку
 * 
 * @param {string} email 
 * @returns {Promise<string, string>}
 */
function validateEmail(email) {

    return new Promise((resolve, reject) => {
  setTimeout(() => {
    if (email.includes('@') && email.includes('.')) {
        resolve(email);
    } else {
        reject("Error");
    }
    
  }, 300);
});
    // TODO: Реалізуйте функцію
    // Підказка: використовуйте includes('@') та includes('.')
}

// Перевірка:
validateEmail('test@example.com')
    .then(email => console.log(' Тест 1.3 (валідний):', email))
    .catch(err => console.log('   Помилка:', err));

validateEmail('invalid-email')
    .then(email => console.log('   Не повинно виконатися'))
    .catch(err => console.log(' Тест 1.3 (невалідний):', err));



// ==================== ЗАВДАННЯ 1.5 ====================
/**
 * Створіть функцію, яка перевіряє вік користувача
 * - age < 0: reject 'Invalid age'
 * - age < 18: reject 'Too young'
 * - age >= 18 та age < 65: resolve {age, category: 'adult'}
 * - age >= 65: resolve {age, category: 'senior'}
 * 
 * @param {number} age 
 * @returns {Promise<{age: number, category: string}, string>}
 */
function checkAge(age) {

    return new Promise((resolve, reject) => {
    setTimeout(() => {

    if (age < 0) {
        reject('Тест 1.5 (невалідний):' + "Invalid age");
    } else if ( age < 18) {
        reject('Тест 1.5 (невалідний):' + "Too young");
    } else if ( age >= 18 && age < 65) {
        resolve ({age, category: 'adult'});
    } else if ( age >= 65) {
        resolve ({age, category: 'senior'});
    }
    
  }, 300);
    });
    // TODO: Реалізуйте функцію
}

checkAge(25).then(console.log).catch(console.error);
checkAge(70).then(console.log).catch(console.error);
checkAge(15).then(console.log).catch(console.error);
checkAge(-5).then(console.log).catch(console.error);


/**
 * ПИТАННЯ ДЛЯ САМОПЕРЕВІРКИ:
 * 
 * 1. Що таке executor function в Promise конструкторі?
 * 2. Чи можна викликати resolve/reject більше одного разу?
 * 3. Що станеться якщо викликати і resolve, і reject?
 * 4. Чи виконується код після resolve/reject в executor?
 * 5. Яка різниця між throw new Error() та reject() в промісі?
 */
