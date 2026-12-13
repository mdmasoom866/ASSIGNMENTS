let btn = document.getElementById("btn")
let para = document.getElementById("para")
btn.addEventListener("click",btnfun)
function btnfun(){
    para.innerHTML = `<p> welcome to DOM !!</p>`
}