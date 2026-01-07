let count = 0;
const counterDisplay = document.getElementById('counter-value');

function updateDisplay() {
    counterDisplay.innerText = count;
}

function increment() {
    count++;
    updateDisplay();
}

function decrement() {
    count--;
    updateDisplay();
}

function reset() {
    count = 0;
    updateDisplay();
}
function togglePassword() {
    const passwordField = document.getElementById("password");
    const eyeIcon = document.getElementById("toggleEye");

    // Type badalna (Password <-> Text)
    if (passwordField.type === "password") {
        passwordField.type = "text";
        // Icon badal kar "aankh par line" wala kar dena
        eyeIcon.classList.remove("fa-eye");
        eyeIcon.classList.add("fa-eye-slash");
    } else {
        passwordField.type = "password";
        // Wapas purana icon
        eyeIcon.classList.remove("fa-eye-slash");
        eyeIcon.classList.add("fa-eye");
    }
}
