function isValidName(name){
    return /^[a-zA-Z\s]+$/.test(name);
}

function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function isValidPassword(password) {
    return password.length >= 6;
}

function doPasswordsMatch(password, confirm) {
    return password === confirm;
}
