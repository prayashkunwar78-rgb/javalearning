// 3. Swap values without third variable
let a = 5;
let b = 10;

a = a + b;
b = a - b;
a = a - b;

console.log("After swapping:");
console.log("a =", a);
console.log("b =", b);