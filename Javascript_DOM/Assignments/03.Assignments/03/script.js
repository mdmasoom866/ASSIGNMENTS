// Read the value of "userAge" and show it inside an <h2> tag.

let head = document.getElementById("head")
localStorage.setItem("UserAge",29)
localStorage.getItem("UserAge")
head.innerHTML= localStorage.getItem("UserAge")

