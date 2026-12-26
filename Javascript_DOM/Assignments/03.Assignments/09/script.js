// Create a score counter. Every time a button is clicked, add 10 points and save the score. The score should continue after page reload.

let btn = document.querySelector("#btn")
let cont = document.querySelector("#cont")

let score = JSON.parse(localStorage.getItem("score"));
btn.addEventListener("click",clickfun)
function clickfun(){
    score+=10
    console.log(score)
    localStorage.setItem("score",JSON.stringify(score))
    cont.innerHTML = score
}
