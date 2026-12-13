// Create a form with a name input and submit button. On submit, stop page reload, show a thank-you message using innerHTML, and clear the input.

let form = document.getElementById("form")
let names = document.getElementById("name")
let submit = document.getElementById("submit")
let display = document.getElementById("display")

form.addEventListener("submit",function(e){
    e.preventDefault();
    // let a = names.value

    display.innerHTML="Thank you!!"
    names.value = " "
})
