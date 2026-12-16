let input = document.getElementById("input")
let btn = document.getElementById("btn")
let cont = document.getElementById("cont")
btn.addEventListener("submit",function(e){
    e.preventDefault()
    let li = document.createElement("li")
    li.innerHTML = `<p> ${input.value}
    <button>remove</button>
    `
    cont.append(li)

})