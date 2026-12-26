// Create a toggle button that saves true or false under "notificationsEnabled" every time it’s clicked.
let click= document.querySelector("#click")
click.addEventListener("click",clickFunc)
let count =1
function clickFunc(){
    if(count ==1){
        localStorage.setItem("notificationEnabled",true)
        count = 0
    }else{
        localStorage.setItem("notificationEnabled",false)
        count = 1
    }
}
localStorage.getItem("notificationEnable")