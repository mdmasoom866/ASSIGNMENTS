let head = document.getElementById("head")
let btn = document.getElementById("btn")
btn.addEventListener("click",btnfun)
function btnfun(){
    head.style.backgroundColor = "red"
    head.style.fontSize = "50px"
    head.style.color = "black"   
}