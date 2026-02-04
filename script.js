// var xxx = 3;
// console.log(typeof xxx); // numer

// var yyy = "3";
// console.log(typeof yyy); //string

// var zzz = true;
// console.log(typeof zzz);

// let array = ["appelsin", "banana", "mandarin", "kiwi"];

// console.log(array[0]);

// array[2] = "druer";

// console.log(array[2]);
// console.log(array,length);


// let arr = [3,1,2,5,7,6]

// console.log(arr.sort())

// arr2 = [200, 3, "1", "44", "Danylo", "alaa", "Bare"]
// console.log(arr2.sort());

// let numbers = [1,2,5,9,3,7,4]


// numbers.forEach(Element => {
//     console.log(Element*Element)
// })

// for (const element of numbers) {
//     console.log(element*element);
// }


//oppg1
let animals = ["katt", "hund", "fugl", "fisk"];

function getFirstElement(arr) {
  return arr[0];
}


//oppg2
console.log(getFirstElement(animals)); // katt

function getLastElement(arr) {
  return arr[arr.length - 1];
}

console.log(getLastElement(animals)); // fisk


//oppg3
let numbers = [1, 2, 3, 4, 5];

function sumArray(arr) {
  let sum = 0;
  for (let number of arr) {
    sum += number;
  }
  return sum;
}

console.log(sumArray(numbers)); // 15


//oppg4

let animals2 = ["katt", "hund", "fugl", "fisk"];

function findBirdIndex(arr) {
  return arr.indexOf("fugl");
}

console.log(findBirdIndex(animals)); // 2


//oppg5

let numbers1 = [2, 5, 8, 2, 4, 2, 9];

function findLastIndexOfTwo(arr) {
  return arr.lastIndexOf(2);
}

console.log(findLastIndexOfTwo(numbers)); // 5


//oppg6
let fruits = ["eple", "banan", "appelsin"];

function modifyFruits(arr) {
  arr.push("druer");   // legger til på slutten
  arr.shift();         // fjerner første element
  return arr;
}

console.log(modifyFruits(fruits)); // ["banan", "appelsin", "druer"]


//oppg7

let numbers2 = [12, 5, 8, 1, 19, 3];

function sortNumbers(arr) {
  return arr.sort((a, b) => a - b);
}

console.log(sortNumbers(numbers2));
// Resultat: [1, 3, 5, 8, 12, 19]


//oppg8
let list1 = [1, 2, 3, 4, 5];
let list2 = [0, 1, 2, 3, 4];

function sumLists(arr1, arr2) {
  let result = [];
  for (let i = 0; i < arr1.length; i++) {
    result.push(arr1[i] + arr2[i]);
  }
  return result;
}

console.log(sumLists(list1, list2));
// Output: [1, 3, 5, 7, 9]


//utfordring1

let numbers3 = [1, 2, 3, 4, 5, 6, 7, 8, 9];

function findEvenAndOdd(arr) {
  let even = [];
  let odd = [];

  for (let num of arr) {
    if (num % 2 === 0) {
      even.push(num);
    } else {
      odd.push(num);
    }
  }

  return { even, odd };
}

console.log(findEvenAndOdd(numbers3));
// { even: [2, 4, 6, 8], odd: [1, 3, 5, 7, 9] }


//utfordring 2

let numbers4 = [12, 5, 8, 1, 19, 3];

function findMax(arr) {
  return Math.max(...arr);
}

console.log(findMax(numbers4)); // 19