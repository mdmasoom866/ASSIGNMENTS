// Create a function saveCity(city) and another function getCity() that returns the saved city or "Not found".
let para = document.getElementById("para")
function saveCity(city){
    localStorage.setItem("savedCity",city)
}
function getcity(){
    return localStorage.getItem("savedCity") || "not found"
    
}
saveCity("Ahmedabad")
console.log(getcity())
// para.innerHTML =localStorage.getItem("savedCity")



