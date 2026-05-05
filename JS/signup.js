let nameInput = document.getElementById("name");
let emailInput = document.getElementById("email");
let passwordInput = document.getElementById("password");
let confirmInput = document.getElementById("confirm");
let state = {
    name: false,
    email: false,
    password: false,
    confirm: false
};

resetState();
checkForm(); 
clearErrors();

// <================NAME VALIDATION==================>
 nameInput.addEventListener("input", function(){
    let name = nameInput.value.trim();

    if(name === ""){
        showError(nameInput, "Name is required");
        state.name = false;
    } else if(!isValidName(name)){
        showError(nameInput, "Name must contain only letters and spaces");
        state.name = false;
    } else {
        showSuccess(nameInput);
        state.name = true;
    }
    checkForm();
 });

// <================EMAIL VALIDATION==================>
emailInput.addEventListener("input", function(){
    let email = emailInput.value.trim();

    if(email === ""){
        showError(emailInput, "Email is required");
        state.email = false;
    } else if(!isValidEmail(email)){
        showError(emailInput, "Enter valid email");
        state.email = false;
    } else {
        showSuccess(emailInput);
        state.email = true;
    }
    checkForm();
});

// <================PASSWORD VALIDATION==================>
passwordInput.addEventListener("input", function(){
    let password = passwordInput.value.trim();
    if(password === ""){
        showError(passwordInput, "Password is required");
        state.password = false;
    } else if(!isValidPassword(password)){
        showError(passwordInput, "Password must be at least 6 characters long");
        state.password = false;
    } else {
        showSuccess(passwordInput);
        state.password = true;
    }
    confirmInput.dispatchEvent(new Event("input"));
    checkForm();
});

// <================CONFIRM PASSWORD VALIDATION==================>
confirmInput.addEventListener("input", function(){
    let confirm = confirmInput.value.trim();

    let password1 = document.getElementById("password").value.trim();
    if(confirm === ""){
        showError(confirmInput, "Please confirm your password");
        state.confirm = false;
    } else if(!doPasswordsMatch(password1, confirm)){
        showError(confirmInput, "Must be same as password!");
        state.confirm = false;
    } else {
        showSuccess(confirmInput);
        state.confirm = true;
    }
    checkForm();
});

// <================FORM SUBMISSION==================>
let form = document.getElementById("form");
form.addEventListener("submit", function(e){
    e.preventDefault();

    let signupError = document.querySelector(".signupError");
    
    // <=======CALLING VALUE OF THE INPUTS ========>
    let name = nameInput.value.trim();
    let email = emailInput.value.trim().toLowerCase();
    let password = passwordInput.value.trim();
    let confirm = confirmInput.value.trim();

        if(
        name === "" ||
        email === "" ||
        password === "" ||
        confirm === "" ||
        !isValidName(name) ||
        !isValidEmail(email) ||
        !isValidPassword(password) ||
        !doPasswordsMatch(password, confirm)
        ){
            signupError.innerText = "Please fix errors before submitting";
            signupError.style.color = "red";
            return;
        }

    let user = {name, email, password};
    let result = addUser(user);

    if(result.success){
        signupError.innerText = result.message;
        signupError.style.color = "white";
        signupError.style.textShadow = "2px 2px 2px green";

        form.reset();
        clearErrors();
        resetState();
        checkForm();

       setTimeout(function(){
        window.location.href = "login.html";
       }, 1000);

    } else {
        signupError.innerText = result.message;
        signupError.style.color = "white";
        signupError.style.textShadow = "2px 2px 2px red"
    }

});

// <================HELPER FUNCTIONS==================>
function checkForm(){
    let btn = document.getElementById("btn");
    if(state.name && state.password && state.email && state.confirm){
        btn.disabled = false;
    } else {
        btn.disabled = true;
    }
}

function resetState(){
    state.name = false;
    state.email = false;
    state.password = false;
    state.confirm = false;
}