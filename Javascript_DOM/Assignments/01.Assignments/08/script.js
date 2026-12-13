let button = document.getElementById("button")
let body = document.getElementById("body")
button.addEventListener("click",function(){
    if(body.style.backgroundColor == "pink"){
        body.style.backgroundColor = "black"
        button.innerHTML = "light mode"
    }
    else{
       body.style.backgroundColor = "pink"
        button.innerHTML = "Dark mode"   
    }
})