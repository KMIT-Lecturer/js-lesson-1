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



// Область видимості

// const secret = 'No Value';
function demo() {
    const secret = 42;
    console.log(secret)
}


demo()
console.log(secret) //ReferenceError: secret is not defined


// Масиви

const r1 =100;
const r2 = 220;
const r3 = 470;
const r4 = 1000;

const resistors = [100, 220, 470, 1000];

console.log(resistors)
// console.log(resistors[0])
// console.log(resistors.length)
// console.log(resistors[5]) // undefined

resistors.push(2200) // додати в кінець
console.log(resistors)

resistors.pop()  // видалити останній
console.log(resistors)

resistors[0] = 150 // замінити елемент
console.log(resistors)


console.log(resistors.includes(220))
console.log(resistors.join('; '))
console.log(resistors)

// Цикл по масиву
for (let i = 0; i < resistors.length; i++) {
    console.log(`Резистор №${i + 1}: ${resistors[i]} Ом`);
}

for (const r of resistors) {
    console.log(r)
}

// resistors.forEach((i) => console.log(`Елемент ${i}`))



function average(numbers) {
    let sum = 0;
    for (const n of numbers) {
        sum += n;
    }
    return sum / numbers.length
}

console.log(average([4, 5, 6, 5, 3, 10]))

*/

function buildTable(n) {
    const lines = [];
    for (let i = 1; i <= 10; i++) {
        lines.push(`${n} X ${i} = ${n * i}`)
    }
    return lines.join("\n")
}

const input = document.getElementById("num");
const button = document.getElementById("btn");
const output = document.getElementById("output");

function showTable() {
    if (!input.value) {
        output.textContent = "Введіть число";
        return;
    }
    const n = Number(input.value);
    output.textContent = buildTable(n)
}

button.addEventListener("click", showTable)