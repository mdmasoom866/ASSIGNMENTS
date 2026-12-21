// Write a function saveUsername(name) that stores the username and another function getUsername() that returns the stored username (or null if not found).

function saveUserName(name){
    localStorage.setItem("user",name)
}
function getUserName(){
        return localStorage.setItem("username");
    }
saveUserName("sheenu")
console.log(getUserName())