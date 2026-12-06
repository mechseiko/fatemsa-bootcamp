"use strict";

const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

function closeMenu(restoreFocus = false) {
  if (!menuToggle || !navLinks) return;
  menuToggle.classList.remove("active");
  navLinks.classList.remove("open");
  menuToggle.setAttribute("aria-expanded", "false");
  menuToggle.setAttribute("aria-label", "Open navigation menu");
  document.body.classList.remove("menu-open");
  if (restoreFocus) menuToggle.focus();
}

if (menuToggle && navLinks) {
  menuToggle.addEventListener("click", () => {
    const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
    menuToggle.classList.toggle("active", !isOpen);
    navLinks.classList.toggle("open", !isOpen);
    menuToggle.setAttribute("aria-expanded", String(!isOpen));
    menuToggle.setAttribute("aria-label", isOpen ? "Open navigation menu" : "Close navigation menu");
    document.body.classList.toggle("menu-open", !isOpen);
  });

  navLinks.querySelectorAll("a").forEach((link) => link.addEventListener("click", () => closeMenu()));
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && menuToggle.getAttribute("aria-expanded") === "true") closeMenu(true);
  });
}

window.addEventListener("resize", () => {
  if (window.innerWidth > 820) closeMenu();
});

const progressBar = document.querySelector(".scroll-progress span");
function updateScrollProgress() {
  if (!progressBar) return;
  const scrollable = document.documentElement.scrollHeight - window.innerHeight;
  const progress = scrollable > 0 ? (window.scrollY / scrollable) * 100 : 0;
  progressBar.style.width = `${Math.min(progress, 100)}%`;
}
window.addEventListener("scroll", updateScrollProgress, { passive: true });
updateScrollProgress();

const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
document.querySelectorAll('a[href^="#"]').forEach((link) => {
  link.addEventListener("click", (event) => {
    const targetId = link.getAttribute("href");
    if (!targetId || targetId === "#") return;
    const target = document.querySelector(targetId);
    if (!target) return;
    event.preventDefault();
    target.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "start" });
    history.pushState(null, "", targetId);
  });
});

const revealItems = document.querySelectorAll(".reveal");
if (reduceMotion || !("IntersectionObserver" in window)) {
  revealItems.forEach((item) => item.classList.add("visible"));
} else {
  document.body.classList.add("motion-ready");
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  revealItems.forEach((item) => revealObserver.observe(item));

  // Keeps the hero and off-screen content visible even in browsers with unusual observer timing.
  window.setTimeout(() => {
    revealItems.forEach((item) => item.classList.add("visible"));
  }, 900);
}

const waitlistForm = document.querySelector("#waitlist-form");
const emailInput = document.querySelector("#email");
const formMessage = document.querySelector("#form-message");
const STORAGE_KEY = "spendlyWaitlistEmails";

function getSavedEmails() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
    return Array.isArray(saved) ? saved : [];
  } catch (error) {
    return [];
  }
}

function setMessage(message, type) {
  if (!formMessage || !emailInput) return;
  formMessage.textContent = message;
  formMessage.className = `form-message ${type}`;
  emailInput.classList.toggle("error", type === "error");
  emailInput.classList.toggle("success", type === "success");
  if (type === "error") emailInput.setAttribute("aria-invalid", "true");
  else emailInput.removeAttribute("aria-invalid");
}

function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/i.test(email);
}

if (waitlistForm && emailInput && formMessage) {
  emailInput.addEventListener("input", () => {
    if (formMessage.textContent) setMessage("", "");
  });

  waitlistForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const email = emailInput.value.trim().toLowerCase();

    if (!email) {
      setMessage("Please enter your email address.", "error");
      emailInput.focus();
      return;
    }
    if (!isValidEmail(email)) {
      setMessage("Please enter a valid email address.", "error");
      emailInput.focus();
      return;
    }

    const savedEmails = getSavedEmails();
    if (savedEmails.includes(email)) {
      setMessage("This email is already on the waitlist.", "error");
      emailInput.select();
      return;
    }

    savedEmails.push(email);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(savedEmails));
      setMessage("Saved successfully on this device. No email has been sent.", "success");
      waitlistForm.reset();
    } catch (error) {
      setMessage("We couldn't save your email in this browser.", "error");
    }
  });
}

const faqButtons = document.querySelectorAll(".faq-item button");
faqButtons.forEach((button, index) => {
  const item = button.closest(".faq-item");
  const answer = item.querySelector(".faq-answer");
  const answerId = `faq-answer-${index + 1}`;
  answer.id = answerId;
  button.setAttribute("aria-controls", answerId);

  button.addEventListener("click", () => {
    const isOpen = button.getAttribute("aria-expanded") === "true";

    faqButtons.forEach((otherButton) => {
      if (otherButton === button) return;
      const otherItem = otherButton.closest(".faq-item");
      otherButton.setAttribute("aria-expanded", "false");
      otherButton.querySelector("i").textContent = "+";
      otherItem.querySelector(".faq-answer").hidden = true;
    });

    button.setAttribute("aria-expanded", String(!isOpen));
    answer.hidden = isOpen;
    button.querySelector("i").textContent = isOpen ? "+" : "−";
  });
});
