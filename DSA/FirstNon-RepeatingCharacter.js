/*
1. First Non-Repeating CharacterPattern: 
Frequency Map (Two-Pass)Steps:Create a Map (or plain object/array of 26 if lowercase ASCII only) to store the frequency of each character.
First pass: Loop through the string and count how many times each character appears.
Second pass: Loop through the string again from left to right. The very first character whose count in the map is 1 is 
your answer (return the character or its index).If the loop finishes with no character having count 1, return null (or -1).
Why two passes? You can't know if a character will repeat later in the string until you've seen the whole string—so count first, 
then find the first one with count 1.Time: $O(n)$ | Space: $O(k)$ (where $k$ is the number of unique characters)
*/



// First Non-Repeating Character

// Find the first character in a string that does not repeat (or return its index / -1 if none exists).

let inp = "leetclocdetod"

//Output: 'l' (index 0);
function findNonRepadting(str){
    let map = new Map();
    for(let char of str){
        map.set(char,((map.get(char)||0) +1))
    }
    for(let i=0; i < str.length; i++){
       if(map.get(str[i]) === 1){
        return {key:str[i],inidc:i}
       } 
    }
    return -1;
}
console.log(findNonRepadting(inp))
