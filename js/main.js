const welcomeMessage = document.getElementById("welcomeMessage");
const moreButton = document.getElementById("moreButton");
const extraInfo = document.getElementById("extraInfo");
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");
const currentYear = document.getElementById("currentYear");

function updateWelcomeMessage() {
    const hour = new Date().getHours();
    let greeting;

    if (hour < 12) {
        greeting = "Good morning! Take a look at my portfolio.";
    } else if (hour < 18) {
        greeting = "Good afternoon! Welcome to my portfolio!";
    } else {
        greeting = "Good evening! Have a stroll through my portfolio..";
    }

    welcomeMessage.textContent = greeting;
}

moreButton.addEventListener("click", function() {
    extraInfo.classList.toggle("show");

    if (extraInfo.classList.contains("show")) {
        moreButton.textContent = "Show Less";
    } else {
        moreButton.textContent = "More About Me";
    }
});

menuToggle.addEventListener("click", function() {
    navLinks.classList.toggle("show");

    const isOpen = navLinks.classList.contains("show");

    menuToggle.textContent = isOpen ? "✕" : "☰";
    menuToggle.setAttribute("aria-expanded", isOpen);
});

navLinks.addEventListener("click", function(event) {
    if (event.target.tagName === "A") {
        navLinks.classList.remove("show");
        menuToggle.textContent = "☰";
        menuToggle.setAttribute("aria-expanded", "false");
    }
});

currentYear.textContent = new Date().getFullYear();

updateWelcomeMessage();
