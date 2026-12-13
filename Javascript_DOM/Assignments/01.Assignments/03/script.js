let container=document.getElementById("container")
let para = document.getElementById("para") 
let btn = document.getElementById("btn")
btn.addEventListener("click", clickfun)

function clickfun(){
    if(container.style.backgroundColor == "yellow"){
        container.style.backgroundColor = "pink"
        para.innerHTML = `let goo!!`
    }else{
        container.style.backgroundColor = "yellow"
        para.innerHTML = `wake Up !!`
    }
} 