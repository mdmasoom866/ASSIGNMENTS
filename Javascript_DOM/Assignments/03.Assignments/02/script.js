// Create an input + button. Save the user’s age under "userAge" when the button is clicked.

let inp = document.getElementById("inp")
let btn = document.getElementById("btn")
localStorage.setItem("userAge",JSON.stringify(inp))
console.log(inp)
btn.addEventListener("click",function(){
    JSON.parse(localStorage.getItem("userAge"))
})
