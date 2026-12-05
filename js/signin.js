const hamburger = document.getElementById("hamburger");
const navMenu = document.querySelector(".navbar");

hamburger.addEventListener("click", function () {
  navMenu.classList.toggle("active");
});

const signinForm = document.getElementById("signinForm")
const signinEmail = document.getElementById("signinEmail")
const signinPassword = document.getElementById("signinPassword")
const rememberMe = document.getElementById("rememberMe")
const forgotPassword = document.getElementById("forgotPassword")
const signinMessage = document.getElementById("signinMessage")

const passwordToggle = document.getElementById("passwordToggle")
const passwordToggleIcon = passwordToggle.querySelector("i")


const signinEmailError = document.getElementById("signinEmailError")
const signinPasswordError = document.getElementById("signinPasswordError")

const usersUrl = "http://localhost:3000/users"

// show/hide password 

passwordToggle.addEventListener("click", function(){
  if(signinPassword.type === "password"){
    signinPassword.type = "text"

    passwordToggleIcon.classList.remove("fa-eye")
    passwordToggleIcon.classList.add("fa-eye-slash")

    passwordToggle.setAttribute(
      "aria-label",
      "Hide password"
    )
  }
  else{
    signinPassword.type = "password"

    passwordToggleIcon.classList.remove("fa-eye-slash")
    passwordToggleIcon.classList.add("fa-eye")

    passwordToggle.setAttribute(
      "aria-label",
      "Show-Password"
    )
  }
})

// show Error 
function showError(errorElement, message){
  errorElement.textContent = message
}

// clear error 
function clearError(){
  signinEmailError.textContent = ""
  signinPasswordError.textContent = ""

  signinMessage.textContent = ""
  signinMessage.className = "signin-message"
}

// validate email 

function validateEmail(){
  const email = signinEmail.value.trim()
  if(email === ""){
    showError(signinEmailError, "please enter your email address")
    return false
  }
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

  if(!emailPattern.test(email)){
    showError(signinEmailError, "please enter valid email address")
    return false
  }
  return true
}

// validate password 

function validatePassword(){
  const password = signinPassword.value
  if(password === ""){
    showError(signinPasswordError, "please enter password")
    return false
  }
  return true
}

// validate complete form 

function validateSigninForm(){
  clearError()
  const emailValid = validateEmail()
  const passwordValid = validatePassword()
  return emailValid && passwordValid
}

// get user by email 

function getUserByEmail(email){
  return fetch(`${usersUrl}?email=${encodeURIComponent(email)}`)
  .then((response) => {
    if(!response.ok){
      throw new Error("failed to connect to the server")
    }
    return response.json()
  })
  .then((users) => {
    if(users.length === 0){
      throw new Error("no account found with this email")
    }
    return users[0]
  })
}

// signin submit 

signinForm.addEventListener("submit", function(event){
  event.preventDefault()
  const isFormValid = validateSigninForm()

  if(!isFormValid){
    signinMessage.className = "signin-message error"
    signinMessage.textContent = "please correct the errors in the form"
    return 
  }

// get current data from the form 

const email = signinEmail.value.trim().toLowerCase()
const password = signinPassword.value

// submit button 

const submitButton = signinForm.querySelector(".signin-submit")
submitButton.disabled = true
submitButton.innerHTML = 
  `<i class =" fa-solid fa-spinner fa-spin"></i>
  Signing In...`

  // find user 
  getUserByEmail(email)
  .then((user) => {
    // check password 
    if(user.password !== password){
      throw new Error("Incorrect Password. please try again")
    }
    // creating login session 
    const loggedUser = {
      id : user.id,
      name : user.name,
      email : user.email,
      phone : user.phone,
      role : user.role
    }
    // store login info 
    if(rememberMe.checked){
      localStorage.setItem("loggedInUser",JSON.stringify(loggedUser))
    }
    else{
      sessionStorage.setItem("loggedInUser", JSON.stringify(loggedUser))
    }

    // success mesg 
    signinMessage.className = "signin-message success"
    signinMessage.textContent = "Login succesfull Redirecting"

    // redirect 
    setTimeout(() => {
      if(user.role === "admin"){
        window.location.href = "../pages/admin/admin-dashboard.html"
      }
      else{
        window.location.href = "../pages/patient-dashboard.html"
      }

    }, 1000)
  })
  .catch((error) => {
    console.error(error)
    signinMessage.className = "signin-message error"
    signinMessage.textContent = error.message || "unable to signin please try again later"
  })
  .finally(() => {
    submitButton.disabled = false
    submitButton.innerHTML = 
      `<i class ="fa-solid fa-right-to-bracket"></i>
      Sign In` 
  })
})

signinEmail.addEventListener("blur", validateEmail)
signinPassword.addEventListener("blur", validatePassword)

// forgot password 

forgotPassword.addEventListener("click", function(event){
  event.preventDefault()

  signinMessage.className = "signin-error message"
  signinMessage.textContent = "password recovery will be available soon"
})