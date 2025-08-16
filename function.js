// 1: Function with Parameters and Return Value
function addNumbers(a, b) {
  return a + b;
}
console.log('Sum:', addNumbers(5, 7));

// 2: Function without Parameters but with Return Value
function getRandomNumber() {
  return Math.floor(Math.random() * 10) + 1;
}
console.log('Random number:', getRandomNumber());

// 3: Function with Parameters and No Return Value
function greetUser(name) {
  console.log('Hello, ' + name + '!');
}
greetUser('Meng');

// 4: Function that Calculates and Returns an Average
function calculateAverage(arr) {
  let sum = arr.reduce((a, b) => a + b, 0);
  return sum / arr.length;
}
console.log('Average:', calculateAverage([10, 20, 30, 40]));

// 5: Function with Default Parameters
function multiply(a, b = 2) {
  return a * b;
}
console.log('Multiply with two numbers:', multiply(4, 5));
console.log('Multiply with one number:', multiply(6));
