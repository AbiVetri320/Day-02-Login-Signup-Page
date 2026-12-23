
const formTitle = document.getElementById("formTitle");
const formSubtitle = document.getElementById("formSubtitle");
const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const passwordInput = document.getElementById("password");
const submitBtn = document.getElementById("submitBtn");
const switchBtn = document.getElementById("switchBtn");
const switchText = document.getElementById("switchText");
const showPassword = document.getElementById("showPassword");
const message = document.getElementById("message");

let isSignup = false;

// Switch between Login and Signup

switchBtn.addEventListener("click", function(event) {

    event.preventDefault();

    isSignup = !isSignup;

    if (isSignup) {

        formTitle.textContent = "Create Account";
        formSubtitle.textContent = "Please signup to continue";
        nameInput.hidden = false;
        nameInput.required = true;

        submitBtn.textContent = "Sign Up";
        switchText.textContent = "Already have an account?";
        switchBtn.textContent = "Login";

    } else {

        formTitle.textContent = "Welcome Back!";
        formSubtitle.textContent = "Please login to your account";
        nameInput.hidden = true;
        nameInput.required = false;

        submitBtn.textContent = "Login";
        switchText.textContent = "Don't have an account?";
        switchBtn.textContent = "Sign Up";

    }

    message.textContent = "";
});

// Show and Hide Password

showPassword.addEventListener("change", function() {

    if (showPassword.checked) {
        passwordInput.type = "text";
    } else {
        passwordInput.type = "password";
    }

});

// Form submission

document.getElementById("authForm").addEventListener("submit",
function(event) {

    event.preventDefault();

    if (passwordInput.value.length < 8) {
        message.textContent = "Password must contain at least 8 characters.";
        message.style.color = "red";
        return;
    }

    if (isSignup) {
        message.textContent = "Signup form submitted successfully!";
    } else {
        message.textContent = "Login form submitted successfully!";
    }

    message.style.color = "green";

});
