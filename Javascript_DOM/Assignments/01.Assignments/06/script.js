// Create a colored box. When the user presses the Space key, change the box background to a random color (use keydown).
document.addEventListener("keydown", keyfun)
let box = document.getElementById("box")

function keyfun(){
    let a = Math.random()*256
    let b = Math.random()*256
    let c = Math.random()*256
    box.style.backgroundColor = `rgb(${a},${b},${c})`
console.log(box)
}
