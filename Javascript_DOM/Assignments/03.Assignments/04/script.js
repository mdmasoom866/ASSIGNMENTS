// Create a function saveCity(city) and another function getCity() that returns the saved city or "Not found".
let para = document.getElementById("para")
function saveCity(city){
    localStorage.setItem("savedCity",city)
}
function getcity(city){
    let a = localStorage.getItem("savedCity") || "not found"
    para.innerHTML = localStorage.getItem("savedCity") 
    console.log(a)
}
// saveCity("Ahmedabad")
getcity()
para.innerHTML =localStorage.getItem("savedCity")



