// var, let, const

// Типы данных
// string
// number
// boolean(true/false)

const name = "Zhakyp";
let age = 99;
let isStudent = false;

console.log(typeof name);
console.log(typeof age);
console.log(typeof isStudent);

// 📝 Задача 1:
// Создай переменные разных типов данных, выведи их значения и тип данных в консоль.
// 1) Имя пользователя (строка)
// 2) Возраст (число)
// 3) Флаг "онлайн" (boolean)

let user = {
  name: "Zhakyp",
  age: 99,
  isStudent: false,
};

console.log(user);
console.log(user.name);
console.log(user.age);
console.log(user.isStudent);

// 📝 Задача 2
// Создай объект phone, у которого есть свойства:
// brand
// model
// price
// Выведи в консоль: Телефон: Samsung Galaxy S24, цена: 50000 сом

let phone = {
  brand: "Samsung",
  model: "Galaxy S24",
  price: 50000,
};

console.log(phone)
console.log(`Телефон: ${phone.brand} ${phone.model}, цена: ${phone.price} сом`)


// 📝 Задача 3
// Создай объект book, у которого есть свойства:
// title — название книги
// author — автор
// year — год издания
// Выведи в консоль: Книга "Мастер и Маргарита", автор: Михаил Булгаков, год: 1967

// 📝 Задача 4
// Создай объект student, у которого есть свойства:
// name
// grade — оценка
// subject — предмет
// Выведи в консоль: Студент Асан получил 5 по предмету Математика

// 📝 Задача 5
// Создай объект car, который описывает машину.
// В объекте должны быть такие свойства:
// brand — марка машины
// model — модель
// year — год выпуска
// owner — объект, в котором есть свойства:
//    name — имя владельца
//    age — возраст владельца
// Выведи в консоль: Машина: Toyota Camry, год: 2020, владелец: Айбек (30 лет)


// 📝 Задача 6
// Создай переменные:
// Название книги (строка)
// Количество страниц (число)
// Доступна ли книга в библиотеке (boolean)
// Объект book, в котором будут поля: title, pages, available
// Выведи значения и их типы в консоль.

// 📝 Задача 7
// Создай объект city с полями name, country, population, area, founded, isCapital

// 📝 Задача 8
// Создай объект movie с полями title, year, genre, rating, country, duration.

// 📝 Задача 9
// Создай объект actor с полями:
// name — имя актёра
// age — возраст
// moviesCount — количество фильмов
// country — страна
// awards — награды
// activeYears — годы активности
// Выведи в консоль строку: Актёр: Том Хэнкс, возраст: 67, страна: США, фильмов: 80, награды: Оскар, годы активности: 1978–настоящее время
