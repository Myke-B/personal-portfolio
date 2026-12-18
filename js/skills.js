const categoryButtons = document.querySelectorAll(".category-button");

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

const currentYear = document.getElementById("currentYear");

categoryButtons.forEach(function (button) {
    button.addEventListener("click", function () {

        const category = document.getElementById(button.dataset.category);

        category.classList.toggle("show");

        const isOpen = category.classList.contains("show");

        button.querySelector("span").textContent = isOpen ? "−" : "+";

    });
});

menuToggle.addEventListener("click", function () {
    navLinks.classList.toggle("show");

    const isOpen = navLinks.classList.contains("show");

    menuToggle.textContent = isOpen ? "✕" : "☰";
    menuToggle.setAttribute("aria-expanded", isOpen);
});

navLinks.addEventListener("click", function (event) {
    if (event.target.tagName === "A") {
        navLinks.classList.remove("show");
        menuToggle.textContent = "☰";
        menuToggle.setAttribute("aria-expanded", "false");
    }
});

currentYear.textContent = new Date().getFullYear();
