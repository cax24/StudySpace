
const EMAIL_KEY ="studyspace_email";

const loginForm= document.getElementById("login-form");
const emailInput= document.getElementById("email");
const emailError= document.getElementById("email-error");

//skip login if user already logged in 

if(localStorage.getItem(Email_KEY)!==null){
    window.location.replace("home.html");
}

//checks email is right abc@abc.abc 
function isValidEmail(email){
    const pattern=/^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return pattern.test(email);
}


function handleLogin(event){
    event.preventDefault();

    const email =emailInput.value.trim();

    if (!isValidEmail(email)){
        emailError.textContent="please enter a valid email address, e.g. abc24@uea.ac.uk";
        emailError.hidden=false;
        return;
    }

    localStorage.setItem(Email_KEY,email) 
    window.location.href="home.html";
}

function hideError(){
    emailError.hidden=true;
}

loginForm.addEventListener("submit",handleLogin);
emailInput.addEventListener("input",hideError);

