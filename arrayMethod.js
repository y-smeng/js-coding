//Ex for Array-Method
//Group-10 JavaScript Week2

// 1: Add and Remove Fruits
let fruits = ['apple', 'banana'];
fruits.push('mango');
let removedFruit = fruits.pop();
console.log('Removed fruit:', removedFruit);
console.log('Updated fruits:', fruits);

// 2: Insert at Beginning
let colors = ['red', 'green'];
colors.unshift('blue', 'yellow');
let removedColor = colors.shift();
console.log('Removed color:', removedColor);
console.log('Updated colors:', colors);

// 3: Join Fruits into String
fruits = ['apple', 'banana', 'orange'];
let fruitString = fruits.join(' - ');
console.log('Joined fruits:', fruitString);

// 4: Replace Middle Elements
let numbers = [1, 2, 3, 4, 5];
numbers.splice(1, 2, 99, 100);
console.log('Updated numbers:', numbers);

// 5: Combine and Sort
let arr1 = ['banana', 'apple'];
let arr2 = ['mango', 'pear'];
let combined = arr1.concat(arr2);
combined.sort();
console.log('Sorted array:', combined);

// 6: Flatten and Reverse
let nested = [1, [2, [3, 4]], 5, [6, 7]];
let flat = nested.flat(Infinity);
flat.reverse();
console.log('Flattened and reversed:', flat);
