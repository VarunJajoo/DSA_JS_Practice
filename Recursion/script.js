
// Sum of n numbers using recursion

// let n = 5;

// function sum(n){
//     if(n===0) return 0;
//     return n + sum(n-1);    
// }

// console.log(sum(n))

// Sum of all elements in an array

// let arr = [1,2,3,4,10];

// function sumArray(n){
//     if(n <= 0) return arr[0];
//     return arr[n] + sumArray(n-1);
// }

// console.log(sumArray(arr.length-1));


// Factorial of a number 
// 5! = 5*4*3*2*1 = 120

// let n = 6;

// function fact(n){
//     if (n===1)return 1;
//     return n * fact(n-1);
// }

// console.log(fact(n));

// Power of two
// 16 = 2^4 = yes
// 3 != 2^n = no

// let n = 10;

// function power(n){
//     if(n === 1) return true;
//     if(n<1 ||( n % 2 !== 0)) return false;
//     return power(n / 2);
// }

// console.log(power(n));


// fibonacci Number
// f(n) = f(n-1) + f(n-2) , f(0) = 0, f(1) = 1

// function fib(n){
//     if(n<=1) return n;
//     return fib(n-1) + fib(n-2);
// }
// console.log(fib(6));