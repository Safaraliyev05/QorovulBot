document.getElementById("loginForm").addEventListener("submit", function(e) {
    e.preventDefault();

    // inputs
    let email = document.getElementById("email");
    let password = document.getElementById("password");

    // error fields
    let emailError = email.nextElementSibling;
    let passError = password.nextElementSibling;

    let valid = true;

    // reset previous errors
    emailError.textContent = "";
    passError.textContent = "";

    // EMAIL VALIDATION
    if (email.value.trim() === "") {
        emailError.textContent = "Email is required";
        valid = false;
    } else if (!email.value.includes("@") || !email.value.includes(".")) {
        emailError.textContent = "Enter a valid email";
        valid = false;
    }

    // PASSWORD VALIDATION
    if (password.value.trim() === "") {
        passError.textContent = "Password is required";
        valid = false;
    } else if (password.value.length < 6) {
        passError.textContent = "Password must be at least 6 characters";
        valid = false;
    }

    // IF VALID → Login success
    if (valid) {
        alert("Login successful!");
        // you can redirect the user here
        // window.location = "home.html";
    }
});
