const launchDate = new Date("2027-02-01T00:00:00Z").getTime();
const countdownFields = {
  days: document.querySelector("#days"),
  hours: document.querySelector("#hours"),
  minutes: document.querySelector("#minutes"),
  seconds: document.querySelector("#seconds"),
};
const launchMessage = document.querySelector("#launch-message");
const countdown = document.querySelector("#countdown");

function updateCountdown() {
  const remaining = launchDate - Date.now();

  if (remaining <= 0) {
    countdown.hidden = true;
    launchMessage.textContent = "NOW OPEN — JOIN US TODAY";
    return false;
  }

  countdown.hidden = false;
  const seconds = Math.floor(remaining / 1000);
  countdownFields.days.textContent = String(Math.floor(seconds / 86400)).padStart(2, "0");
  countdownFields.hours.textContent = String(Math.floor((seconds % 86400) / 3600)).padStart(2, "0");
  countdownFields.minutes.textContent = String(Math.floor((seconds % 3600) / 60)).padStart(2, "0");
  countdownFields.seconds.textContent = String(seconds % 60).padStart(2, "0");
  return true;
}

if (updateCountdown()) {
  const countdownInterval = window.setInterval(() => {
    if (!updateCountdown()) {
      window.clearInterval(countdownInterval);
    }
  }, 1000);
}

const currencyStorageKey = "sproutCurrency";
const moneyPresets = {
  NGN: {
    balance: "₦1,650,000",
    budgetSpent: "₦450,000",
    budgetTotal: "₦600,000",
    budgetLeft: "₦150,000",
    chartMax: "₦100,000",
    chartMid: "₦50,000",
    chartMin: "₦0",
    foodSpent: "₦184,000",
    foodBudget: "₦250,000",
    utilitiesSpent: "₦72,000",
    utilitiesBudget: "₦120,000",
    goalSaved: "₦320,000",
    goalTarget: "₦500,000",
    freePrice: "₦0",
    plusPrice: "₦1,500",
  },
  USD: {
    balance: "$1,284.50",
    budgetSpent: "$820",
    budgetTotal: "$1,200",
    budgetLeft: "$380",
    chartMax: "$200",
    chartMid: "$100",
    chartMin: "$0",
    foodSpent: "$184",
    foodBudget: "$250",
    utilitiesSpent: "$72",
    utilitiesBudget: "$120",
    goalSaved: "$320",
    goalTarget: "$500",
    freePrice: "$0",
    plusPrice: "$2.99",
  },
};
const currencyButtons = document.querySelectorAll(".currency-button");
const moneyElements = document.querySelectorAll("[data-money]");
const currencyStatus = document.querySelector("#currency-status");
let selectedCurrency = "NGN";

function applyCurrency(currency) {
  const preset = moneyPresets[currency];

  moneyElements.forEach((element) => {
    const amount = preset[element.dataset.money];
    if (amount === undefined) {
      throw new Error(`Missing ${currency} money preset for "${element.dataset.money}".`);
    }
    element.textContent = amount;
  });

  currencyButtons.forEach((button) => {
    button.setAttribute("aria-pressed", String(button.dataset.currency === currency));
  });
  selectedCurrency = currency;
}

try {
  const savedCurrency = window.localStorage.getItem(currencyStorageKey);
  if (savedCurrency === "NGN" || savedCurrency === "USD") {
    selectedCurrency = savedCurrency;
  }
} catch (error) {
  console.error("Unable to read the saved Sprout currency preference.", error);
  currencyStatus.textContent = "Your currency preference can't be loaded in this browser.";
}

applyCurrency(selectedCurrency);

currencyButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const currency = button.dataset.currency;
    if (currency !== "NGN" && currency !== "USD") {
      throw new Error(`Unsupported Sprout currency: "${currency}".`);
    }

    applyCurrency(currency);
    currencyStatus.textContent = "";
    try {
      window.localStorage.setItem(currencyStorageKey, currency);
    } catch (error) {
      console.error("Unable to save the Sprout currency preference.", error);
      currencyStatus.textContent = "Currency changed, but couldn't be saved in this browser.";
    }
  });
});

const signupForm = document.querySelector("#signup-form");
const emailInput = document.querySelector("#email");
const formMessage = document.querySelector("#form-message");
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const waitlistStorageKey = "sproutWaitlistEmails";

signupForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const email = emailInput.value.trim();
  emailInput.value = email;

  if (!emailPattern.test(email) || !emailInput.checkValidity()) {
    formMessage.textContent = "Please enter a valid email address.";
    formMessage.classList.add("is-error");
    emailInput.setAttribute("aria-invalid", "true");
    emailInput.focus();
    return;
  }

  emailInput.removeAttribute("aria-invalid");
  formMessage.classList.remove("is-error");
  const normalizedEmail = email.toLowerCase();

  try {
    const storedEmails = localStorage.getItem(waitlistStorageKey);
    const signups = storedEmails ? JSON.parse(storedEmails) : [];

    if (!Array.isArray(signups) || signups.some((signup) => typeof signup !== "string")) {
      throw new Error("Stored waitlist data has an invalid format.");
    }

    if (signups.includes(normalizedEmail)) {
      formMessage.textContent = "That email is already saved on this device.";
      return;
    }

    signups.push(normalizedEmail);
    localStorage.setItem(waitlistStorageKey, JSON.stringify(signups));
    formMessage.textContent = "You're on the list! Your email is saved on this device.";
  } catch (error) {
    console.error("Unable to save the Sprout waitlist signup.", error);
    formMessage.textContent = "We couldn't save your signup in this browser. Check storage settings and try again.";
    formMessage.classList.add("is-error");
  }
});

emailInput.addEventListener("input", () => {
  emailInput.removeAttribute("aria-invalid");
  formMessage.textContent = "";
  formMessage.classList.remove("is-error");
});