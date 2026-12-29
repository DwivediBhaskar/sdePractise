/*
20. **Find the Missing Number in an Array**
Given an array containing `n` distinct numbers taken from `1` to `n + 1` (or `0` to `n`), find the missing one.
* **Input:** `[1, 2, 4, 5, 6]`
* **Output:** `3`
*/

let inp = [1,2,4,5,6];
function findMissingNumber(nums){
    let n = nums.length +1;
    let expectedSum = (n*(n+1))/2;
    let actualSum = 0;
    for (let num of nums){
        actualSum += num;
    }

    return expectedSum - actualSum;
};
console.log(findMissingNumber(inp))
