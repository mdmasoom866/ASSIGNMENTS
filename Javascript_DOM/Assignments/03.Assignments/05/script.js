// Save three different values (your name, hobby, and country) under three different keys and display all of them on the page.

let head1 = document.getElementById("head1")
let head2 = document.getElementById("head2")
let head3 = document.getElementById("head3")

localStorage.setItem("name","Sheenu")
let a = localStorage.getItem("name")
console.log(a)
head1.innerHTML = a

localStorage.setItem("hobby","Football")
let b = localStorage.getItem("hobby")
console.log(b)
head2.innerHTML = b

localStorage.setItem("country","India")
let c = localStorage.getItem("country")
console.log(c)
head3.innerHTML = c