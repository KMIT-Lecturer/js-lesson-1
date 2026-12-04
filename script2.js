// console.log("Hi at Lesson 2")

/*
// Цикл while («поки»):

// while (перевірка умови) { виконання логіки }
let i = 1;
while (i <= 5) {
    console.log(i);
    // i = i + 1;
    i++;
}


// Цикл for

for (let i = 1; i <= 5; i++) {
    console.log("i = ", i);
}



for (let i = 10; i >= 1; i--) {
    console.log(i);
}
console.log('Start engine')


let sum = 0;

for (let i = 1; i <= 100; i++) {
    // sum = sum + i;
    sum += i;
}

console.log(sum);

// 1+100, 2+99... дають по 101



for (let i = 1; i <= 10; i++) {
    console.log(`7 X ${i} = ${7 * i}`)
}



// continue і break

for (let i = 1; i <= 10; i++) {
    if (i % 2 === 0) {
        continue; // пропустити цю ітерацію
    }
    console.log(i)
}



*
**
***



let row = "";
for (let i = 1; i <= 5; i++) {
    row += "*";
    console.log(row)
}



// Функції

function greet(name) {
    console.log(`Hi there ${name}!`)
}

greet('Anton')
greet('Steve')



function add(a, b) {
    console.log(a + b)
}

add(3, 5)



// return

function celsiusToFahrenheit(c) {
    return c * 9 / 5 + 32;
    // console.log('test') // не виконається
}

console.log(celsiusToFahrenheit(-5))
const f = celsiusToFahrenheit(36.6)
console.log(f)

function add(a, b) {
     a + b
}

console.log(add(10, 12)) // undefined



function isEven(n) {
    console.log(n % 2);
    return n % 2 === 0;
}

console.log(isEven(4))
console.log(isEven(5))
console.log(isEven('abs'))



function circleArea(r) {
    return Math.PI * r ** 2
}

console.log(circleArea(5).toFixed(2))



// Значення за замовчуванням

function power(base, exponent = 2) {
    return base ** exponent
}

console.log(power(5));
console.log(power(2, 10));



// Функція як значення, і стрілкові функції

// function square(x) {
//     return x * x;
// }

const square = function (x) {
    return x * x;
}

const cube = (x) => x * x * x;

console.log(cube(3))

*/

// Область видимості

const secret = 'No Value';
function demo() {
    const secret = 42;
    console.log(secret)
}


demo()
console.log(secret) //ReferenceError: secret is not defined