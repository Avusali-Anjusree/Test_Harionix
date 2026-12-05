const hamburger = document.getElementById('hamburger');
const navContainer = document.getElementById('nav-container');

hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('open');
    navContainer.classList.toggle('active');
});

const signupForm = document.getElementById("signupForm")

const signupName = document.getElementById("signupName")
const signupEmail = document.getElementById("signupEmail")
const signupPhone = document.getElementById("signupPhone")
const signupPassword = document.getElementById("signupPassword")
const signupConfirmPassword = document.getElementById("signupConfirmPassword")
const signupTerms = document.getElementById("signupTerms")

const signupNameError = document.getElementById("signupNameError")
const signupEmailError = document.getElementById("signupEmailError")
const signupPhoneError = document.getElementById("signupPhoneError")
const signupPasswordError = document.getElementById("signupPasswordError")
const signupConfirmPasswordError = document.getElementById("signupConfirmPasswordError")
const signupTermsError = document.getElementById("signupTermsError")

const signupMessage = document.getElementById("signupMessage")

const passwordToggle = document.getElementById("passwordToggle")
const passwordToggleIcon = passwordToggle.querySelector("i")

const usersUrl = "http://localhost:3000/users"

// show hide password 

passwordToggle.addEventListener("click", function () {
    if (signupPassword.type === "password") {
        signupPassword.type = "text"
        passwordToggleIcon.classList.remove("fa-eye")
        passwordToggleIcon.classList.add("fa-eye-slash")
    }
    else {
        signupPassword.type = "password"
        passwordToggleIcon.classList.remove("fa-eye-slash")
        passwordToggleIcon.classList.add("fa-eye")
    }
})

function showError(errorElement, message) {
    errorElement.textContent = message
}

// clear all error 

function clearError() {
    signupNameError.textContent = "";
    signupEmailError.textContent = "";
    signupPhoneError.textContent = "";
    signupPasswordError.textContent = "";
    signupConfirmPasswordError.textContent = "";
    signupTermsError.textContent = ""

    signupMessage.textContent = "";
    signupMessage.classList = "sign-message";
}

// validate name 

function validateName() {
    const name = signupName.value.trim()
    if (name === "") {
        showError(signupNameError, "please enter your full name")
        return false
    }
    if (name.length < 3) {
        showError(signupNameError, "name must be contain atleast three characters")
        return false
    }
    return true
}

// validate email 

function validateEmail() {
    const email = signupEmail.value.trim()
    if (email === "") {
        showError(signupEmailError, "please enter your email address")
        return false
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailPattern.test(email)) {
        showError(signupEmailError, "please enter valid email address")
        return false
    }
    return true
}

// validate phone number 

function validatePhone() {
    const phone = signupPhone.value.trim()
    if (phone === "") {
        showError(signupPhoneError, "please enter your phone number")
        return false
    }
    const phonePattern = /^[6-9]\d{9}$/
    if (!phonePattern.test(phone)) {
        showError(signupPhoneError, "please a valid 10-digit phone number")
        return false
    }
    return true
}

// validate password 

function validatePassword() {
    const password = signupPassword.value
    if (password === "") {
        showError(signupPasswordError, "please create a password")
        return false
    }
    if (password.length < 8) {
        showError(signupPasswordError, "password must contain atleast 8-charaters")
        return false
    }
    return true
}

// validate confirm password 

function validateConfirmPassword() {
    const confirmPassword = signupConfirmPassword.value
    const password = signupPassword.value
    if (confirmPassword === "") {
        showError(signupConfirmPasswordError, "please confirm password")
        return false
    }
    if (password !== confirmPassword) {
        showError(signupConfirmPasswordError, "passwords donot match")
        return false
    }
    return true
}

// validate terms 

function validateTerms() {
    if (!signupTerms.checked) {
        showError(signupTermsError, "please accept the terms and conditions and privacy policy")
        return false
    }
    return true
}

// validate form 

function validateSignupForm() {
    clearError()

    const nameValid = validateName()
    const emailValid = validateEmail()
    const phoneValid = validatePhone()
    const passwordValid = validatePassword()
    const confirmPasswordValid = validateConfirmPassword()
    const termsValid = validateTerms()

    return (nameValid && emailValid && phoneValid && passwordValid && confirmPasswordValid && termsValid)
}

// get users
function checkExistingEmail(email) {
    return fetch(`${usersUrl}?email=${encodeURIComponent(email)}`)
        .then((response) => {
            if (!response.ok) {
                throw new Error("Failed to Check the email")
            }
            return response.json()
        })
        .then((data) => {
            return data.length > 0
        })
}

// create user 

function createUser(userData) {
    return fetch(usersUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(userData)
    })
        .then((response) => {
            if (!response.ok) {
                throw new Error("Failed to create User")
            }
            return response.json()
        })
}

// signup form submition 

signupForm.addEventListener("submit", function (event) {
    event.preventDefault()

    const isFormValid = validateSignupForm()

    if (!isFormValid) {
        signupMessage.className = "signup-message error"
        signupMessage.textContent = "please correct the errors in the form"
        return
    }

    // get form data 

    const userName = signupName.value.trim()
    const email = signupEmail.value.trim().toLowerCase()
    const phone = signupPhone.value.trim()
    const password = signupPassword.value

    // disable submit button 

    const submitButton = signupForm.querySelector(".signup-submit")

    submitButton.disabled = true
    submitButton.innerHTML =
        `<i class = "fa-solid fa-spinner fa-spin"></i>
    Creating Account`

    // checkExistingEmail

    checkExistingEmail(email)
        .then((emailExists) => {
            if (emailExists) {
                throw new Error("An account with this email already exists")
            }
            // user object 
            const userData = {
                name: userName,
                email: email,
                phone: phone,
                password: password,
                role: "patient",
                createdAt: new Date().toISOString()
            }
            return createUser(userData)
        })
        .then((createdUser) => {
            console.log("user created:", createdUser)
            // success message 

            signupMessage.className = "signup-message success"
            signupMessage.textContent = "account created successfully, redirecting to signin"

            signupForm.reset()

            setTimeout(() => {
                window.location.href = "../pages/signin.html"
            }, 1500);
        })
        .catch((error) => {
            console.error(error)
            signupMessage.className = "signup-message error"
            signupMessage.textContent = error.message || "Unable to craete account, please try again"
        })
        .finally(() => {
            submitButton.disabled = false
            submitButton.innerHTML =
                `<i class= "fa-solid fa-user-plus"></i>
        Create Account...`
        })
})

// real time validation 

signupName.addEventListener("blur", validateName)
signupEmail.addEventListener("blur", validateEmail)
signupPhone.addEventListener("blur", validatePhone)
signupPassword.addEventListener("blur", validatePassword)
signupConfirmPassword.addEventListener("blur", validateConfirmPassword)
signupTerms.addEventListener("change", validateTerms)
