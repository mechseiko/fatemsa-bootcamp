const eventDate = new Date("2027-09-18T09:00:00+01:00").getTime();

function pad(value, length = 2) {
    return String(Math.max(0, value)).padStart(length, "0");
}

function updateCountdown() {
    const remaining = Math.max(0, eventDate - Date.now());
    const days = Math.floor(remaining / 86400000);
    const hours = Math.floor((remaining % 86400000) / 3600000);
    const minutes = Math.floor((remaining % 3600000) / 60000);
    const seconds = Math.floor((remaining % 60000) / 1000);

    document.getElementById("days").textContent = pad(days, 3);
    document.getElementById("hours").textContent = pad(hours);
    document.getElementById("mins").textContent = pad(minutes);
    document.getElementById("secs").textContent = pad(seconds);
}

updateCountdown();
setInterval(updateCountdown, 1000);

document.getElementById("registrationForm").addEventListener("submit", function (event) {
    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const success = document.getElementById("formSuccess");
    success.textContent = `You're in, ${name}! Your ticket details are on the way.`;
    this.reset();
});