const numbers = [1, 2, 3];
const moreNumbers = [...numbers, 4, 5];
console.log(moreNumbers);

const person = { name: "Prosper", age: 18 };
const updatedPerson = { ...person, country: "Nigeria" };
console.log(updatedPerson);