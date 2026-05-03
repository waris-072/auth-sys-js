 let state = {
    name: false,
    password: false,
    email: false,
    confirm: false
};
checkForm(); 

 let nameInput = document.getElementById("name");
 nameInput.addEventListener("input", function(){
    let namePattern = /^[a-zA-Z\s]+$/;
    let name = nameInput.value.trim();
    if(!namePattern.test(name)){
        showError(nameInput, "contain only letters and spaces");
        state.name = false;
    } else {
        showSuccess(nameInput);
        state.name = true;
    }
    checkForm();
 });

let emailInput = document.getElementById("email");
emailInput.addEventListener("input", function(){
    let emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    let email = emailInput.value.trim();
    if(!emailPattern.test(email)){
        showError(emailInput, "Enter valid email");
        state.email = false;
    } else {
        showSuccess(emailInput);
        state.email = true;
    }
    checkForm();
});

let passwordInput = document.getElementById("password");
passwordInput.addEventListener("input", function(){
    let password = passwordInput.value.trim();
    if(password.length < 6){
        showError(passwordInput, "must be >=6 chars");
        state.password = false;
    } else {
        showSuccess(passwordInput);
        state.password = true;
    }
    confirmInput.dispatchEvent(new Event("input"));
    checkForm();
});


let confirmInput = document.getElementById("confirm");
confirmInput.addEventListener("input", function(){
    let confirm = confirmInput.value.trim();
    let password1 = document.getElementById("password").value.trim();
    if(confirm !== password1){
        showError(confirmInput, "Must be same as password!");
        state.confirm = false;
    } else {
        showSuccess(confirmInput);
        state.confirm = true;
    }
    checkForm();
});

let form = document.getElementById("form");
form.addEventListener("submit", function(e){
    e.preventDefault();

    let signupError = document.querySelector(".signupError");
    
    let user = {   
        name: nameInput.value.trim(),
        email: emailInput.value.trim(),
        password: passwordInput.value.trim()
    };

    let result = addUser(user);

    if(result.success){
        signupError.innerText = result.message;
        signupError.style.color = "white";
        signupError.style.textShadow = "2px 2px 2px green";
        form.reset();
        clearErrors();
        checkForm();

        window.location.href = "login.html";
    } else {
        signupError.innerText = result.message;
        signupError.style.color = "white";
        signupError.style.textShadow = "2px 2px 2px red"
    }

});

function checkForm(){
    let btn = document.getElementById("btn");
    if(state.name && state.password && state.email && state.confirm){
        btn.disabled = false;
    } else {
        btn.disabled = true;
    }
}

function showError(input, message){
    input.style.border = "2px solid red";

    const error = input.nextElementSibling;
    if(error){
        error.innerText = message;
        error.style.color = "red";
    }
}

function showSuccess(input){
    input.style.border = "2px solid green";
    const success = input.nextElementSibling;
    if(success){
        success.innerText = "";
    }
}

function clearErrors(){
    const inputs = document.querySelectorAll("input");
    inputs.forEach(input =>{
        input.style.border = "";
        if(input.nextElementSibling){
            input.nextElementSibling.innerText = "";
        }
    })
}