// script.js
const form = document.getElementById('contactForm');
const nameInput = document.getElementById('name');
const emailInput = document.getElementById('email');
const messageInput = document.getElementById('message');

const nameError = document.getElementById('nameError');
const emailError = document.getElementById('emailError');
const messageError = document.getElementById('messageError');
const feedback = document.getElementById('formFeedback');

const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[A-Za-z]{2,}$/;

function clearErrors(){
  nameError.textContent = '';
  emailError.textContent = '';
  messageError.textContent = '';
  feedback.hidden = true;
  feedback.textContent = '';
}

function validate(){
  clearErrors();
  let valid = true;

  const name = nameInput.value.trim();
  const email = emailInput.value.trim();
  const message = messageInput.value.trim();

  // Name: non-empty, basic char check
  if(!name){
    nameError.textContent = 'Please enter your name.';
    valid = false;
  } else if (name.length < 2) {
    nameError.textContent = 'Name is too short.';
    valid = false;
  }

  // Email: non-empty, regex check
  if(!email){
    emailError.textContent = 'Please enter your email.';
    valid = false;
  } else if (!emailRegex.test(email)){
    emailError.textContent = 'Please enter a valid email address.';
    valid = false;
  }

  // Message: non-empty
  if(!message){
    messageError.textContent = 'Please enter your message.';
    valid = false;
  } else if (message.length < 6){
    messageError.textContent = 'Message is too short.';
    valid = false;
  }

  return { valid, name, email, message };
}

form.addEventListener('submit', (e) => {
  e.preventDefault(); // always prevent default to control submission
  const { valid, name, email, message } = validate();

  if(!valid){
    // focus first invalid field
    if(nameError.textContent) { nameInput.focus(); return; }
    if(emailError.textContent) { emailInput.focus(); return; }
    if(messageError.textContent) { messageInput.focus(); return; }
  }

  // If valid — show success message (simulate send)
  feedback.hidden = false;
  feedback.textContent = 'Thanks — your message was validated successfully (not actually sent).';
  form.reset();

  // Optionally clear success after a short delay
  setTimeout(() => {
    feedback.hidden = true;
    feedback.textContent = '';
  }, 6000);
});
