var InputName= document.getElementById("IdName");
var InputEmail=document.getElementById("IdEmail");
var InputPassword=document.getElementById("IdPassword");

var SignUp=document.getElementById("signup");
var ShowLogin=document.getElementById("showlogin")
var SignIn=document.getElementById("Signin");
var ShowSignUp=document.getElementById("showsignup");
var LogoutPage=document.getElementById("logoutpage");
var Loginbut=document.getElementById("loginbut")
var LoginEmail = document.getElementById("IdEm");
var LoginPassword = document.getElementById("IdPass");
var ButLogout=document.getElementById("butlogout");

ButLogout.addEventListener("click",function(){

 ShowLogin.classList.remove("d-none");
  LogoutPage.classList.add("d-none");

})

SignUp.addEventListener("click",function(){
ShowSignUp.classList.remove("d-none");
ShowLogin.classList.add("d-none");

});


SignIn.addEventListener("click",function(){
ShowSignUp.classList.add("d-none");
ShowLogin.classList.remove("d-none");


});


//___________________ validation_______________________________________________________________________
var InputRegex ={
InputNameRegex :/^[A-Z][\sa-z0-9_]{2,}$/,
InputEmailRegex:/^[^\s@]+@[^\s@]+\.[^\s@]+$/,
InputPasswordRegex :/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*]).{8,}$/
};
function InputsValid(regex,InputsElements)
{
if( regex.test(InputsElements.value))
{
InputsElements.classList.add("is-valid");
InputsElements.classList.remove("is-invalid");
InputsElements.nextElementSibling.classList.replace("d-block","d-none")
return true;
}
else{
InputsElements.classList.add("is-invalid");
InputsElements.classList.remove("is-valid");
InputsElements.nextElementSibling.classList.replace("d-none","d-block")
return false;
}     
}
// _________________________________end validation____________________________________________________________________________________________
// _____________________________start user Registered________________________________________________________________________________________

var UserDetails = JSON.parse(localStorage.getItem("UserDetails") || "[]");
var btn=document.getElementById("buta");
btn.addEventListener("click",function () {
  if( InputsValid(InputRegex.InputNameRegex, InputName) &&
     InputsValid(InputRegex.InputEmailRegex, InputEmail)&&
     InputsValid(InputRegex.InputPasswordRegex, InputPassword)
){
  
    var Data = UserDetails.some(u => u.email === InputEmail.value.trim());

if(Data)
{


    Swal.fire({
  icon: "error",
  title: "Oops... Email already Exists",
  text: "plez use a diffrent Email!",
});

}

else
{


var User={
name:InputName.value,
email:InputEmail.value,
password:InputPassword.value
};
 UserDetails.push(User);
 localStorage.setItem("UserDetails",JSON.stringify(UserDetails)); 
 reset();


Swal.fire({
  title: "User Registered!",
  icon: "success",
  draggable: true
});


ShowSignUp.classList.add("d-none");
ShowLogin.classList.remove("d-none");

}


  }

  

   
  
else
{

Swal.fire({
  icon: "error",
  title: "Oops... Error",
  text: "invalid Data!",
});

}


});

function reset() {
  InputName.value = "";
  InputEmail.value = "";
  InputPassword.value = "";

  InputName.classList.remove("is-valid");
  InputEmail.classList.remove("is-valid");
  InputPassword.classList.remove("is-valid");
}

// _______________________________end sign up_________________________________________________________________


// ________________________________START LOGOUT PAGE_____________________________________________________________________________________________
   var UserDetails = JSON.parse(localStorage.getItem("UserDetails") || "[]");
Loginbut.addEventListener("click", function () {
  var foundUser = UserDetails.find(
  u =>
    u.email.trim().toLowerCase() === LoginEmail.value.trim().toLowerCase() &&
    u.password === LoginPassword.value.trim()
);


  if (foundUser) {
    Swal.fire({
      icon: "success",
      title: "Login Successful!",
      text: "Welcome " + foundUser.name + "!",
      timer: 1500,
      showConfirmButton: false
    }).then(() => {
      ShowLogin.classList.add("d-none");
      LogoutPage.classList.remove("d-none");

      var welcomeMsg = document.getElementById("welcomeMsg");
     welcomeMsg.innerHTML = `Welcome ya handasa f el System<br/>I'm ${foundUser.name}<br/>my job is Front End Developer`;

    });
  } else {
    Swal.fire({
      icon: "error",
      title: "Oops... Error",
      text: "Incorrect Email or Password!",
    });
  }
});
// ________________________________________________END LOGOUT PAGE_______________________________________________________________________



// SHOW THE PASSWORD
var LoginPassword = document.getElementById("IdPass");
    var toggleLoginPassword = document.getElementById("toggleLoginPassword");

    toggleLoginPassword.addEventListener("click", function () {
        var type = LoginPassword.type === "password" ? "text" : "password";
        LoginPassword.type = type;
        toggleLoginPassword.textContent = type === "password" ? "👁️" : "🙈";
    });


    var SignnUUpPassword = document.getElementById("IdPassword");
    var togglePassword = document.getElementById("togglePassword");

    togglePassword.addEventListener("click", function () {
        var type = SignnUUpPassword.type === "password" ? "text" : "password";
        SignnUUpPassword.type = type;
        togglePassword.textContent = type === "password" ? "👁️" : "🙈";
    });