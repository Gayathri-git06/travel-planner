// Register User

function register(){

let name=document.getElementById("name").value;

let email=document.getElementById("email").value;

let password=document.getElementById("password").value;

if(name==""||email==""||password==""){

alert("Please fill all fields");

return;

}

let user={

name:name,

email:email,

password:password

};

localStorage.setItem("travelUser",JSON.stringify(user));

alert("Registration Successful!");

window.location="login.html";

}


// Login

function login(){

let email=document.getElementById("email").value;

let password=document.getElementById("password").value;

let user=JSON.parse(localStorage.getItem("travelUser"));

if(user==null){

alert("No account found.");

return;

}

if(email===user.email && password===user.password){

alert("Login Successful!");

localStorage.setItem("loggedIn","true");

window.location="dashboard.html";

}

else{

alert("Invalid Email or Password");

}

}