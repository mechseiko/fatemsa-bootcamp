const menuToggle = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links');
const links = document.querySelectorAll('.nav-links a');

menuToggle.addEventListener('click', () => {
  const isOpen = menuToggle.classList.toggle('open');
  navLinks.classList.toggle('open', isOpen);
  document.body.classList.toggle('menu-open', isOpen);
  menuToggle.setAttribute('aria-expanded', String(isOpen));
  menuToggle.setAttribute('aria-label', isOpen ? 'Close navigation menu' : 'Open navigation menu');
});

links.forEach((link) => {
  link.addEventListener('click', () => {
    menuToggle.classList.remove('open');
    navLinks.classList.remove('open');
    document.body.classList.remove('menu-open');
    menuToggle.setAttribute('aria-expanded', 'false');
  });
});

const sections = document.querySelectorAll('main section[id]');

const updateActiveLink = () => {
  let currentSection = 'home';

  sections.forEach((section) => {
    const sectionTop = section.offsetTop - 180;
    if (window.scrollY >= sectionTop) {
      currentSection = section.id;
    }
  });

  links.forEach((link) => {
    link.classList.toggle('active', link.getAttribute('href') === `#${currentSection}`);
  });
};

window.addEventListener('scroll', updateActiveLink);
updateActiveLink();

document.getElementById('year').textContent = new Date().getFullYear();

const contactForm = document.getElementById('contact-form');

if (contactForm) {
  const fields = {
    name: document.getElementById('name'),
    email: document.getElementById('email'),
    message: document.getElementById('message')
  };

  const setError = (fieldName, message) => {
    const field = fields[fieldName];
    field.classList.toggle('invalid', Boolean(message));
    field.setAttribute('aria-invalid', String(Boolean(message)));
    document.getElementById(`${fieldName}-error`).textContent = message;
  };

  contactForm.addEventListener('submit', (event) => {
    event.preventDefault();

    const name = fields.name.value.trim();
    const email = fields.email.value.trim();
    const message = fields.message.value.trim();
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    setError('name', name ? '' : 'Please enter your name.');
    setError('email', !email
      ? 'Please enter your email address.'
      : !emailPattern.test(email)
        ? 'Please enter a valid email address.'
        : '');
    setError('message', message
      ? message.length < 10
        ? 'Please enter at least 10 characters.'
        : ''
      : 'Please enter a message.');

    const status = document.getElementById('form-status');
    status.classList.remove('success');

    if (name && emailPattern.test(email) && message.length >= 10) {
      status.textContent = 'Thank you! Your message is ready to send.';
      status.classList.add('success');
      contactForm.reset();
      Object.keys(fields).forEach((fieldName) => {
        fields[fieldName].classList.remove('invalid');
        fields[fieldName].setAttribute('aria-invalid', 'false');
      });
    } else {
      status.textContent = 'Please correct the highlighted fields.';
    }
  });
}
