// Store the number 25 and the boolean true in localStorage. Then retrieve both values and convert them back to their original types.

let number = 25 ;
let isPresent = true;
localStorage.setItem("number",JSON.stringify(number));
let num = JSON.parse(localStorage.getItem("number"));
localStorage.setItem("boolean",JSON.stringify(isPresent));
let bool = JSON.parse(localStorage.getItem("boolean"))
console.log(typeof(num))
console.log(typeof(bool))


