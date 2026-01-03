// 5. Find largest number in array
let numbers = [10, 45, 2, 99, 23];
let largest = numbers[0];

for (let i = 1; i < numbers.length; i++) {
  if (numbers[i] > largest) {
    largest = numbers[i];
  }
}

console.log("Largest number:", largest);