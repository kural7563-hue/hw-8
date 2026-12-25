function removeEverySecond(arr) {
    return arr.filter((item, index) => index % 2 === 0);
}

console.log(removeEverySecond(['Привет', 'Пока', 'Снова привет']));
console.log(removeEverySecond([1, 2, 3, 4, 5, 6, 7, 8, 9, 10]));
console.log(removeEverySecond(['Пока', {'Цвет': 'Синий'}]));


// Task 2 — Поменять знаки чисел

// function changeNumbers(arr) {
//     return arr.map(num => num * -1);
// }

// console.log(changeNumbers([1, 2, 3, 4, 5]));
// console.log(changeNumbers([1, -2, 3, -4, 5]));
// console.log(changeNumbers([]));
// console.log(changeNumbers([0]));