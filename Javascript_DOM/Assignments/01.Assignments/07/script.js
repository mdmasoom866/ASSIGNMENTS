// Build a Counter App with Increase, Decrease, and Reset buttons. Show the number and change its color (green when positive, red when negative).

let digit = document.getElementById("count")
let increase = document.getElementById("increase")
let decrease = document.getElementById("decrease")
let reset = document.getElementById("reset")

let count = 0;
increase.addEventListener("click", function(){
    count++
    digit.innerHTML = count
    if(count>0){
        digit.style.color = "green"
    }
})
decrease.addEventListener("click", function(){
    count--
    digit.innerHTML = count
    if(count<0){
        digit.style.color = "red"
    }
})
reset.addEventListener("click",function(){
    count==0
    digit.style.color ="black"
})