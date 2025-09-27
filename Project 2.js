//1. Reverse a String

function reverseString(str) {
    return str.split('').reverse().join('');
}

function reverseStringLoop(str) {
    let reversed = '';
    for (let i = str.length - 1; i >= 0; i--) {
        reversed += str[i];
    }
    return reversed;
}

//2. Count Characters

function countCharacters(str) {
    return str.length;
}

function countCharactersNoSpaces(str) {
    return str.replace(/\s/g, '').length;
}

//3 . Capitalize Words

function capitalizeWords(sentence) {
    return sentence.split(' ').map(word => {
        return word.charAt(0).toUpperCase() + word.slice(1).toLowerCase();
    }).join(' ');
}

function capitalizeWordsRegex(sentence) {
    return sentence.replace(/\b\w/g, char => char.toUpperCase());
}

//4 . Find Maximum and Minimum

function findMax(arr) {
    if (arr.length === 0) return undefined;
    return Math.max(...arr);
}

function findMin(arr) {
    if (arr.length === 0) return undefined;
    return Math.min(...arr);
}

function findMaxManual(arr) {
    if (arr.length === 0) return undefined;
    let max = arr[0];
    for (let i = 1; i < arr.length; i++) {
        if (arr[i] > max) max = arr[i];
    }
    return max;
}

function findMinManual(arr) {
    if (arr.length === 0) return undefined;
    let min = arr[0];
    for (let i = 1; i < arr.length; i++) {
        if (arr[i] < min) min = arr[i];
    }
    return min;
}

// 5.Sum of Array

function sumArray(arr) {
    return arr.reduce((sum, num) => sum + num, 0);
}

function sumArrayLoop(arr) {
    let sum = 0;
    for (let i = 0; i < arr.length; i++) {
        sum += arr[i];
    }
    return sum;
}

// 6.Filter Array

function filterArray(arr, condition) {
    return arr.filter(condition);
}

function filterEvenNumbers(arr) {
    return arr.filter(num => num % 2 === 0);
}

function filterGreaterThan(arr, threshold) {
    return arr.filter(num => num > threshold);
}

function filterStringsLongerThan(arr, length) {
    return arr.filter(str => str.length > length);
}

// 7.Factorial

function factorial(n) {
    if (n < 0) return undefined;
    if (n === 0 || n === 1) return 1;
    
    let result = 1;
    for (let i = 2; i <= n; i++) {
        result *= i;
    }
    return result;
}

function factorialRecursive(n) {
    if (n < 0) return undefined;
    if (n === 0 || n === 1) return 1;
    return n * factorialRecursive(n - 1);
}

//8. Prime Number Check

function isPrime(n) {
    if (n <= 1) return false;
    if (n <= 3) return true;
    if (n % 2 === 0 || n % 3 === 0) return false;
    
    for (let i = 5; i * i <= n; i += 6) {
        if (n % i === 0 || n % (i + 2) === 0) return false;
    }
    return true;
}

function isPrimeSimple(n) {
    if (n <= 1) return false;
    if (n === 2) return true;
    if (n % 2 === 0) return false;
    
    for (let i = 3; i <= Math.sqrt(n); i += 2) {
        if (n % i === 0) return false;
    }
    return true;
}

//9. Fibonacci Sequence

function fibonacciSequence(terms) {
    if (terms <= 0) return [];
    if (terms === 1) return [0];
    if (terms === 2) return [0, 1];
    
    const sequence = [0, 1];
    for (let i = 2; i < terms; i++) {
        sequence.push(sequence[i-1] + sequence[i-2]);
    }
    return sequence;
}

function fibonacciRecursive(terms) {
    if (terms <= 0) return [];
    if (terms === 1) return [0];
    if (terms === 2) return [0, 1];
    
    const prev = fibonacciRecursive(terms - 1);
    return [...prev, prev[prev.length - 1] + prev[prev.length - 2]];
}

function fibonacciUpTo(maxNumber) {
    if (maxNumber < 0) return [];
    
    const sequence = [0, 1];
    let next = 1;
    
    while (next <= maxNumber) {
        sequence.push(next);
        next = sequence[sequence.length - 1] + sequence[sequence.length - 2];
    }
    
    return sequence;
}

console.log('=== String Manipulation Functions ===');
console.log('Reverse "hello":', reverseString('hello')); 
console.log('Character count "hello world":', countCharacters('hello world')); 
console.log('Capitalize words:', capitalizeWords('hello world javascript')); 

console.log('\n=== Array Functions ===');
const numbers = [3, 1, 4, 1, 5, 9, 2, 6];
console.log('Array:', numbers);
console.log('Max:', findMax(numbers));
console.log('Min:', findMin(numbers)); 
console.log('Sum:', sumArray(numbers)); 
console.log('Even numbers:', filterArray(numbers, n => n % 2 === 0)); 

console.log('\n=== Mathematical Functions ===');
console.log('Factorial of 5:', factorial(5)); 
console.log('Is 17 prime?', isPrime(17)); 
console.log('Is 15 prime?', isPrime(15)); 
console.log('Fibonacci sequence (8 terms):', fibonacciSequence(8));