/*
21. **Largest & Second Largest (or Min & Second Min)**
Find the largest and second largest unique numbers in an array (and similarly smallest and second smallest).
* **Input:** `[12, 35, 1, 10, 34, 1]`
*/

let inp = [12, 35, 1, 10, 34, 1];
function findNum (inp){
 let largest = -Infinity;
 let secLargest = -Infinity;

    for(let i =0; i < inp.length; i++){
        if(inp[i]> largest){
            secLargest = largest;
            largest = inp[i];
        } else if (inp[i] > secLargest){
            secLargest = inp[i];
        }
    }
 return {largest,secLargest}
}
console.log(findNum(inp));
