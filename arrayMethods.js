const numbers = [1, 2, 3, 4, 5];

// map
const squares = numbers.map(num => num * num);
console.log(squares);

// filter
const evens = numbers.filter(num => num % 2 === 0);
console.log(evens);

// reduce
const sum = numbers.reduce((acc, num) => acc + num, 0);
console.log(sum);