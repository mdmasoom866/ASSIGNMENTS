// Write code for a Todo app that can:

// Mark a todo as completed
// Delete a todo
// and keep the changes permanently in localStorage.

let inp = document.getElementById("inp");
let btn = document.getElementById("btn");
let list = document.getElementById("list")

let arr = JSON.parse(localStorage.getItem("todo")) || []
displayTodo()
btn.addEventListener("click",function(){
    let currtodo = {
        title:inp.value ,
        status:true,
    }  
    console.log(currtodo)
    arr.push(currtodo)
    localStorage.setItem("todo",JSON.stringify(arr))
    displayTodo()
})


function displayTodo(){
    list.innerHTML = ""
    for(let i=0; i<=arr.length-1; i++){
        let li = document.createElement("li")
        li.innerHTML = `<p> ${arr[i]} </p>`
        list.append(li)

    }
}
