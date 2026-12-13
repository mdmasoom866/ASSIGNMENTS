let input = document.getElementById("input")
console.log(input)
let para = document.getElementById("para")

// let typevalue = 0 ;
input.addEventListener("input", count)

function count(){
    let length = input.value.length
    para.innerHTML = length
    if(length>40){
        para.style.color = "red"
    }
}