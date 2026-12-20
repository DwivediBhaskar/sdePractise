let input = "Hello , world how are you";
// input = input.split(' ').reverse().join(' ');


function reverseWStr(str){
    let result = " ";
    let word = "";
    for (let i= 0; i < str.length; i++){
        if(str[i] !== " " ){
            word = str[i] + word;
        } else {
            if(str[i] !== ""){
                result = result === "" ? word : result + " " + word;     
                word = ""; 
            }
        }
    }
    if(word !== ""){
        result = result === "" ? word : result + " " + word;
    }
    return result; // olleH , dlrow woh era uoy
}
function reverseStr(str){
    let result = " ";
    let word = "";
    for (let i= 0; i < str.length; i++){
        if(str[i] !== " " ){
            word = str[i] + word;
        } else {
            if(str[i] !== ""){
                result = result === "" ? word : word + " " + result;     
                word = ""; 
            }
        }
    }
    if(word !== ""){
        result = result === "" ? word : word + " " + result;
    }
    return result; // uoy era woh dlrow , olleH
}
function reverseStrWords(str){
    let result = " ";
    let word = "";
    for (let i= 0; i < str.length; i++){
        if(str[i] !== " " ){
            word += str[i] ;
        } else {
            if(str[i] !== ""){
                result = result === "" ? word : word + " " + result;     
                word = ""; 
            }
        }
    }
    if(word !== ""){
        result = result === "" ? word : word + " " + result;
    }
    return result; // you are how world , Hello 
}

 console.log('88',reverseWStr(input));
