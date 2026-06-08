const form = document.getElementById("signupForm");
const emailInput = document.getElementById("email");
const passwordInput = document.getElementById("password");
const emailError = document.getElementById("emailError");
const passwordError = document.getElementById("passwordError");

// email pattern
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

form.addEventListener("submit", function (e) {
  e.preventDefault();

  let isValid = true;

  // reset input fields
  emailError.textContent = "";
  passwordError.textContent = "";

  emailInput.classList.remove("invalid");
  passwordInput.classList.remove("invalid");

  // email check
  if (!emailPattern.test(emailInput.value)) {
    emailError.textContent = "Please enter a valid email address";
    emailInput.classList.add("invalid");
    isValid = false;
  }

  // password check
  if (passwordInput.value.length < 8) {
    passwordError.textContent = "Password must be at least 8 characters";
    passwordInput.classList.add("invalid");
    isValid = false;
  }

  // pop up
  if (isValid) {
    alert("Successfully Registered!");
    form.reset();
  }
});