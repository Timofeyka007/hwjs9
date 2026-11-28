
console.log("--- Завдання 1 ---");

const logItems = function (array) {
  for (let i = 0; i < array.length; i++) {
    console.log(`${i + 1} - ${array[i]}`);
  }
};

logItems(['Mango', 'Poly', 'Ajax']);
logItems([5, 10, 15, 20, 25, 30, 35, 40, 45, 50]);


console.log("--- Завдання 2 ---");

const calculateEngravingPrice = function (message, pricePerWord) {
  const words = message.split(' ');
  return words.length * pricePerWord;
};

console.log(calculateEngravingPrice('Pro JavaScript', 10)); // 20
console.log(calculateEngravingPrice('Donec orci lectus aliquam est magnis', 40)); // 240
console.log(calculateEngravingPrice('Donec orci lectus aliquam est magnis', 20)); // 120


console.log("--- Завдання 3 ---");

const findLongestWord = function (string) {
  const words = string.split(' ');
  let longestWord = words[0];

  for (let i = 1; i < words.length; i++) {
    if (words[i].length > longestWord.length) {
      longestWord = words[i];
    }
  }

  return longestWord;
};

console.log(findLongestWord('The quick brown fox jumped over the lazy dog')); // 'jumped'
console.log(findLongestWord('Google do a roll')); // 'Google'
console.log(findLongestWord('May the force be with you')); // 'force'



console.log("--- Завдання 4 ---");

const formatString = function (string) {
  if (string.length <= 40) {
    return string;
  }
  return string.slice(0, 40) + '...';
};

console.log(formatString('Curabitur ligula sapien, tincidunt non.'));
console.log(formatString('Vestibulum facilisis, purus nec pulvinar iaculis.'));
console.log(formatString('Curabitur ligula sapien.'));
console.log(formatString('Nunc sed turpis. Curabitur a felis in nunc fringilla tristique.'));



console.log("--- Завдання 5 ---");

const checkForSpam = function (message) {
  const normalizedMessage = message.toLowerCase();
  return normalizedMessage.includes('spam') || normalizedMessage.includes('sale');
};

console.log(checkForSpam('Latest technology news')); // false
console.log(checkForSpam('JavaScript weekly newsletter')); // false
console.log(checkForSpam('Get best sale offers now!')); // true
console.log(checkForSpam('[SPAM] How to earn fast money?')); // true



console.log("--- Завдання 6 ---");

let input;
const numbers = [];
let total = 0;

while (true) {
  input = prompt('Введіть число:');

  // Якщо користувач натиснув Cancel (null), завершуємо введення
  if (input === null) {
    break;
  }

  const parsedNumber = Number(input);

  if (Number.isNaN(parsedNumber) || input.trim() === '') {
    alert('Було введено не число, попробуйте ще раз');
    continue;
  }

  numbers.push(parsedNumber);
}

if (numbers.length > 0) {
  for (const number of numbers) {
    total += number;
  }
  console.log(`Загальна сума чисел дорівнює ${total}`);
} else {
  console.log('Масив чисел порожній (користувач не ввів жодного числа).');
}



console.log("--- Завдання 7 ---");

const logins = ['user123', 'admin', 'moderator', 'guest'];

const isLoginValid = function (login) {
  return login.length >= 4 && login.length <= 16;
};

const isLoginUnique = function (allLogins, login) {
  return !allLogins.includes(login);
};

const addLogin = function (allLogins, login) {
  if (!isLoginValid(login)) {
    return 'Помилка! Логін повинен бути від 4 до 16 символів';
  }

  if (!isLoginUnique(allLogins, login)) {
    return 'Такий логін уже використовується!';
  }

  allLogins.push(login);
  return 'Логін успішно доданий!';
};

console.log(addLogin(logins, 'cat')); // 'Помилка! Логін повинен бути від 4 до 16 символів'
console.log(addLogin(logins, 'admin')); // 'Такий логін уже використовується!'
console.log(addLogin(logins, 'new_user')); // 'Логін успішно доданий!'
console.log('Поточний список логінів:', logins);
