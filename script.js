const form = document.getElementById("registrationForm");

form.addEventListener("submit", function(event) {
    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value.trim();
    const confirmPassword = document.getElementById("confirmPassword").value.trim();

    const nameError = document.getElementById("nameError");
    const emailError = document.getElementById("emailError");
    const passwordError = document.getElementById("passwordError");
    const confirmPasswordError = document.getElementById("confirmPasswordError");

    nameError.textContent = " ";
    emailError.textContent = " ";
    passwordError.textContent = " ";
    confirmPasswordError.textContent = " ";

    let isValid = true;

    if(name === "") {
        nameError.textContent = "Name is required.";
        nameError.style.color = "red";
        isValid = false;
    }

    if(!email.includes("@")) {
        emailError.textContent = "Please enter a valid email address.";
        emailError.style.color = "red";
        isValid = false;
    }

    if(password.length < 8) {
        passwordError.textContent = "Password must be at least 8 characters long.";
        passwordError.style.color = "red";
        isValid = false;
    }

    if(password !== confirmPassword) {
        confirmPasswordError.textContent = "Passwords do not match.";
        confirmPasswordError.style.color = "red";
        isValid = false;
    }

    if(isValid) {
        alert("Form submitted successfully!");
    }
});