let user = getCurrentUser();

if(!user){
    window.location.href = "login.html";
}

let userName = document.getElementById("userName");
let logoutBtn = document.getElementById("btn");
let logoutMessage = document.getElementById("logoutMessage");

userName.innerText = user.name;

logoutBtn.addEventListener("click", function(){

    logoutUser();
        logoutMessage.innerText = "You have been logged out.";
        logoutMessage.style.color = "white";
        logoutMessage.style.textShadow = "2px 2px 2px red"

    setTimeout(function(){
        window.location.href = "login.html";
    }, 1000);
});