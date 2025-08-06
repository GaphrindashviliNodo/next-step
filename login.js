

const siteTitle = document.getElementById('siteTitle');

setTimeout(() => {
  siteTitle.textContent = "Log In to Your Account";
}, 3000);


const loginForm = document.getElementById('loginForm');
const emailInput = document.getElementById('email');
const passwordInput = document.getElementById('password');
const emailWarning = document.getElementById('emailWarning');
const passwordWarning = document.getElementById('passwordWarning');
const togglePassword = document.getElementById('togglePassword');


emailWarning.classList.remove('show');
passwordWarning.classList.remove('show');

function showWarning(element) {
  element.classList.add('show');
  setTimeout(() => {
    element.classList.remove('show');
  }, 3000);
}


togglePassword.addEventListener('click', () => {
  const type = passwordInput.getAttribute('type');
  if (type === 'password') {
    passwordInput.setAttribute('type', 'text');
    togglePassword.textContent = '🙈';
  } else {
    passwordInput.setAttribute('type', 'password');
    togglePassword.textContent = '👁️';
  }
});


loginForm.addEventListener('submit', (e) => {
  e.preventDefault();

  let valid = true;

 
  if (!emailInput.checkValidity()) {
    showWarning(emailWarning);
    emailInput.classList.add('error');
    valid = false;
  } else {
    emailInput.classList.remove('error');
  }

  
  if (passwordInput.value.length < 6) {
    showWarning(passwordWarning);
    passwordInput.classList.add('error');
    valid = false;
  } else {
    passwordInput.classList.remove('error');
  }

  if(valid){
   
    alert('Logging in with\nEmail: ' + emailInput.value);
  }
});
