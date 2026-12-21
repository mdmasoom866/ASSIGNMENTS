let input = document.getElementById("input")
// let btn = document.getElementById("btn")
let list = document.getElementById("list")
let form = document.getElementById("form")

form.addEventListener("submit",function(e){
    e.preventDefault()
    let li = document.createElement("li")
    li.innerHTML = `<p> ${input.value}</p>
    <button>remove</button>
    `
    cont.append(li)

})