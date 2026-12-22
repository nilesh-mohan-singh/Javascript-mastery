// Fibonacci Sequence 
// It is a series of numbers where each number is the sum of the two preceding ones.
// 0, 1, 1, 2, 3, 5, 8, 13, 21, 34, 55, 89....
// 0 + 1 = 1
// 1 + 1 = 2
// 2 + 1 = 3
// 3 + 2 = 5
// 5 + 3 = 8
// 8 + 5 = 13
// 13 + 8 = 21
// 21 + 13 = 34
// 34 + 21 = 55
// 55 + 34 = 89



let num = 0;
// Sum of numbers from 1 to 10
for (let i = 1; i <= 10; i++){
    num += i;
    // console.log(num);
}


// Fibonacci Sequence
let fibonacci = [];
fibonacci.push(0 + 1);
fibonacci.push(1 + 1);
fibonacci.push(2 + 1);
fibonacci.push(3 + 2);
// console.log(fibonacci);





let first = 0
let second = 1

console.log(first)
console.log(second)

for (let i = 0; i <= 10; i++){
    let next = first + second;
    first = second
    second = next;
    console.log(next)
}

