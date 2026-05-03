function getUsers() {
    let users = localStorage.getItem("users");
    return users ? JSON.parse(users) : [];
}

function saveUsers(users){
    localStorage.setItem("users", JSON.stringify(users))
};

function addUser(newUser){
    let users = getUsers();
    let existingUser = users.find(user => user.email === newUser.email)

    if(existingUser){
        return { success: false, message:"This email already exists!"}
    }
    
    users.push(newUser)
    saveUsers(users);
    return { success:true, message: "signup successful!"}
}

function loginUser(loginEmail, loginPassword){
    let users = getUsers();
    let user = users.find(user => user.email === loginEmail)
    if(!user){
        return { success: false, message:"Email does not exists!"}
    }
    else if(loginPassword !== user.password){
        return { success: false, message:"wrong password"}
    }
    else{
        return{ success:true, message:"Login successful..!", user}
    }
}

function setCurrentUser(user){
    localStorage.setItem("currentUser", JSON.stringify(user));
}

function getCurrentUser(){
    let user = localStorage.getItem("currentUser");
    return user ? JSON.parse(user) : null;
}

function logoutUser(){
    localStorage.removeItem("currentUser");
}