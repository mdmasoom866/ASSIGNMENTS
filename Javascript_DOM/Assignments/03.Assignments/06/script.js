// Save the number of siblings you have under "siblings". Retrieve it and show it using typeof to confirm it’s a number.
localStorage.setItem("siblings",JSON.stringify(6))
let a = JSON.parse(localStorage.getItem("siblings"))
console.log(typeof(a))
