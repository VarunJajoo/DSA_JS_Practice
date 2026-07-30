
// Sum of n numbers using recursion

// let n = 5;

// function sum(n){
//     if(n===0) return 0;
//     return n + sum(n-1);    
// }

// console.log(sum(n))

// Sum of all elements in an array

let arr = [1,2,3,4,10];

function sumArray(n){
    if(n <= 0) return arr[0];
    return arr[n] + sumArray(n-1);
}

console.log(sumArray(arr.length-1));





