let user = getCurrentUser();

if(!user){
    window.location.href = "login.html";
}

let userName = document.getElementById("userName");
userName.innerText = user.name;

let logoutBtn = document.getElementById("btn");
logoutBtn.addEventListener("click", function(){

    logoutUser();
    let logoutMessage = document.getElementById("logoutMessage");
    logoutMessage.innerText = "You have been logged out.";
    logoutMessage.style.color = "white";
    logoutMessage.style.textShadow = "2px 2px 2px red"

    setTimeout(function(){
        window.location.href = "login.html";
    }, 1000);
});