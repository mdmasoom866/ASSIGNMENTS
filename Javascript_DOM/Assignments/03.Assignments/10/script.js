// Save a floating number (example: 4.75) and retrieve it correctly as a number (not a string).

localStorage.setItem("number",JSON.stringify(4.75))
let a = JSON.parse(localStorage.getItem("number"))
console.log(a)
console.log(typeof(a))