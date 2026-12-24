// Save your favorite color under the key "favColor" and display it on the page when a button is clicked.
let btn = document.getElementById("btn")
let para = document.getElementById("para")
localStorage.setItem("favcolor","black")
btn.addEventListener("click",function(){
   
    let fav = localStorage.getItem("favcolor")
    document.body.style.backgroundColor = fav
    console.log(fav)
})

 document.body.style.backgroundColor =  localStorage.getItem("favcolor")