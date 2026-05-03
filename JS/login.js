let state = {
    email: false,
    password: false
}

let emailInput = document.getElementById("email");
emailInput.addEventListener("input", function(){
    let emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    let email = emailInput.value.trim();
    if(!emailPattern.test(email)){
        showError(emailInput, "Enter valid email");
        state.email = false;
    }
    else if(password == ""){
        showError(emailInput, "Can't be empty");
        state.email = false;
    }
    else {
        showSuccess(emailInput);
        state.email = true;
    }

    checkForm();
});

let passwordInput = document.getElementById("password");
passwordInput.addEventListener("input", function (){
    let password = passwordInput.value.trim();
    if(password == ""){
        showError(passwordInput, "Enter your password");
        state.password = false;
    }else{
        showSuccess(passwordInput);
        state.password = true;
    }
    checkForm();
});

function checkForm (){
    let btn = document.getElementById("btn");
    if(state.email && state.password){
        btn.disabled = false;
    }else{
        btn.disabled = true;
    }
}


let errorBox = document.getElementById("loginError");

document.getElementById("form").addEventListener("submit", function(e){
    e.preventDefault();

    let email = emailInput.value.trim();
    let password = passwordInput.value.trim();

    let result = loginUser(email, password);

        if(result.success){
            setCurrentUser(result.user);
            errorBox.innerText = result.message;
            errorBox.style.color = "white";
            errorBox.style.textShadow = "2px 2px 2px green";

            setTimeout(function(){
                window.location.href = "home.html";
            },1500);
        }else{
            errorBox.innerText = result.message;
             errorBox.style.color = "white";
            errorBox.style.textShadow = "2px 2px 2px red";
        }
})