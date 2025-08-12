document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('contactForm');
  const nameInput = document.getElementById('name');
  const emailInput = document.getElementById('email');
  const messageInput = document.getElementById('message');
  const formMessage = document.getElementById('formMessage');

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    clearErrors();
    const name = nameInput.value.trim();
    const email = emailInput.value.trim();
    const message = messageInput.value.trim();

    let valid = true;

    if (!name) {
      showError(nameInput, 'Please enter your name');
      valid = false;
    }

    if (!isValidEmail(email)) {
      showError(emailInput, 'Please enter a valid email');
      valid = false;
    }

    if (!message || message.length < 10) {
      showError(messageInput, 'Message should be at least 10 characters');
      valid = false;
    }

    if (!valid) {
      formMessage.textContent = 'Please fix the errors above.';
      formMessage.className = 'error';
      return;
    }

    formMessage.textContent = 'Thanks! Your message was received (demo).';
    formMessage.className = 'success';
    form.reset();

    setTimeout(() => {
      formMessage.textContent = '';
      formMessage.className = '';
    }, 4000);
  });

  document.getElementById('resetBtn').addEventListener('click', clearErrors);

  function showError(input, message) {
    const err = document.getElementById(input.id + 'Error');
    err.textContent = message;
    input.setAttribute('aria-invalid', 'true');
  }

  function clearErrors() {
    ['name','email','message'].forEach(id => {
      const elt = document.getElementById(id);
      const err = document.getElementById(id + 'Error');
      err.textContent = '';
      elt.removeAttribute('aria-invalid');
    });
    formMessage.textContent = '';
    formMessage.className = '';
  }

  function isValidEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
  }
});
