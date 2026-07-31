// Linear search

// let arr = [1,3,6,8,9];

// function LinearSearch(arr, target){
//     for(let i = 0; i<arr.length; i++){
//         if(arr[i] === target) return i;
//     }
//     return -1;
// }

// console.log(LinearSearch(arr, 11));


// Binary search


let arr = [1,3,6,8,9];

function binarySearch(arr, target){
    let left = 0;
    let right = arr.length - 1;

    while(left <= right){
        let mid = Math.floor((left + right) / 2);
        if(arr[mid] === target) return mid;
        else if(arr[mid] < target) left = mid + 1;
        else right = mid - 1;
        }
    return -1;
}

console.log(binarySearch(arr, 13));
