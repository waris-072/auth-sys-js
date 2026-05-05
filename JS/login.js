let state = {
    email: false,
    password: false
}

let emailInput = document.getElementById("email");
let passwordInput = document.getElementById("password");
let errorBox = document.getElementById("loginError");

// <================EMAIL VALIDATION==================>
emailInput.addEventListener("input", function(){

    let email = emailInput.value.trim();
    if(!isValidEmail(email)){
        showError(emailInput, "Enter valid email");
        state.email = false;
    }
    else if(email === ""){
        showError(emailInput, "Can't be empty");
        state.email = false;
    }
    else {
        showSuccess(emailInput);
        state.email = true;
    }

    errorBox.innerText = "";
    checkForm();
});

// <================PASSWORD VALIDATION==================>
passwordInput.addEventListener("input", function (){
    let password = passwordInput.value.trim();
    if(password === ""){
        showError(passwordInput, "Password is required");
        state.password = false;
    }else{
        showSuccess(passwordInput);
        state.password = true;
    }

    errorBox.innerText = "";
    checkForm();
});

// <==================FORM SUBMISSION==================>
document.getElementById("form").addEventListener("submit", function(e){
    e.preventDefault();

    let email = emailInput.value.trim().toLowerCase();
    let password = passwordInput.value.trim();

    if(
    email === "" ||
    password === "" ||
    !isValidEmail(email) ||
    !isValidPassword(password)
    ){
        errorBox.innerText = "Please enter valid credentials";
        errorBox.style.color = "red";
        return;
    }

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

function checkForm (){
    let btn = document.getElementById("btn");
    if(state.email && state.password){
        btn.disabled = false;
    }else{
        btn.disabled = true;
    }
}

