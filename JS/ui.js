
function showError(input, message){
    input.style.border = "2px solid red";

    const error = input.nextElementSibling;
    if(error){
        error.innerText = message;
        error.style.color = "white";
        error.style.textShadow = "2px 2px 2px red";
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