const goalButton = document.getElementById("goalButton");
const goalInformation = document.getElementById("goalInformation");

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

const currentYear = document.getElementById("currentYear");

goalButton.addEventListener("click", function () {
    goalInformation.classList.toggle("show");

    if (goalInformation.classList.contains("show")) {
        goalButton.textContent = "Show Less";
    } else {
        goalButton.textContent = "More About My Goals";
    }
});

menuToggle.addEventListener("click", function () {
    navLinks.classList.toggle("show");

    const isOpen = navLinks.classList.contains("show");

    menuToggle.textContent = isOpen ? "✕" : "☰";
    menuToggle.setAttribute("aria-expanded", isOpen);
});

currentYear.textContent = new Date().getFullYear();
