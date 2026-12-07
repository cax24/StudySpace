
// The name ("key") we save the email under in localStorage
const EMAIL_KEY = "studyspace_email";

const loginForm = document.getElementById("login-form");
const emailInput = document.getElementById("email");
const emailError = document.getElementById("email-error");

// skips login page if user already logged in .
if (localStorage.getItem(EMAIL_KEY) !== null) {
  window.location.replace("home.html");
}

// Checks email format follows abc@abc.com
function isValidEmail(email) {
  const pattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return pattern.test(email);
}


function handleLogin(event) {
  event.preventDefault(); // stop the browser reloading the page

  const email = emailInput.value.trim();

  if (!isValidEmail(email)) {
    emailError.textContent = "Please enter a valid email address, e.g. student@uuu.ac.uk";
    emailError.hidden = false;
    return; 
  }

  localStorage.setItem(EMAIL_KEY, email);
  window.location.href = "home.html";
}


function hideError() {
  emailError.hidden = true;
}

loginForm.addEventListener("submit", handleLogin);
emailInput.addEventListener("input", hideError);
