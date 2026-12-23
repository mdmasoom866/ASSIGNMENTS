// Create two functions:
// saveTodos(todosArray)
// getTodos()
// that correctly store and retrieve an array of todo objects using localStorage.



function saveTodos(todo,status){
    let obj ={
        task : todo,
        status : status
    }
    let prevStore = JSON.parse(localStorage.getItem("Todo")) 
    if(!prevStore){
        prevStore = []
    }
    prevStore.push(todo)
    localStorage.setItem("Todo",JSON.stringify(prevStore))
}
function getTodos(){
    return JSON.parse(localStorage.getItem("Todo"))
}
saveTodos("Revision","pending")
console.log(getTodos())
saveTodos("Assignment")
console.log(getTodos())