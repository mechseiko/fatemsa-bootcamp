// Mobile navigation: keep the button state and visible menu in sync.
const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

function closeMenu() {
  menuToggle.setAttribute("aria-expanded", "false");
  menuToggle.setAttribute("aria-label", "Open navigation menu");
  navLinks.classList.remove("is-open");
}

menuToggle.addEventListener("click", () => {
  const isExpanded = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!isExpanded));
  menuToggle.setAttribute(
    "aria-label",
    isExpanded ? "Open navigation menu" : "Close navigation menu"
  );
  navLinks.classList.toggle("is-open", !isExpanded);
});

// Close the small-screen menu when a visitor follows one of its links.
navLinks.addEventListener("click", (event) => {
  if (event.target.closest("a")) {
    closeMenu();
  }
});

// Escape is a familiar way to dismiss an open menu.
document.addEventListener("keydown", (event) => {
  if (
    event.key === "Escape" &&
    menuToggle.getAttribute("aria-expanded") === "true"
  ) {
    closeMenu();
    menuToggle.focus();
  }
});

// This demo validates fields in the browser; it does not send or store messages.
const contactForm = document.querySelector("#contact-form");
const formStatus = document.querySelector("#form-status");

contactForm.addEventListener("submit", (event) => {
  event.preventDefault();
  formStatus.textContent = "";

  if (!contactForm.checkValidity()) {
    contactForm.reportValidity();
    formStatus.textContent = "Please check the highlighted fields and try again.";
    return;
  }

  formStatus.textContent =
    "All fields look good. This demo is not connected to a service, so your message was not sent.";
  contactForm.reset();
});

// Clear the previous form message as soon as the visitor edits a field.
contactForm.addEventListener("input", () => {
  formStatus.textContent = "";
});