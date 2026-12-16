let heading = document.getElementById("heading")
let btn = document.getElementById("btn")
btn.addEventListener("click",function(){
    heading.innerHTML="New title Updated."
    heading.style.color = "blue"
})