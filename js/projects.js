const projectSearch = document.getElementById("projectSearch");
const filterButtons = document.querySelectorAll(".filter-button");
const projects = document.querySelectorAll(".portfolio-project");
const noProjects = document.getElementById("noProjects");
const projectCount = document.getElementById("projectCount");

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

const currentYear = document.getElementById("currentYear");

let selectedCategory = "all";

function filterProjects() {
    const searchText = projectSearch.value.toLowerCase();
    let visibleProjects = 0;

    projects.forEach(function (project) {
        const projectName = project.querySelector("h2").textContent.toLowerCase();
        const projectDescription = project.querySelector(".project-content").textContent.toLowerCase();
        const categories = project.dataset.category;

        const matchesSearch =
            projectName.includes(searchText) ||
            projectDescription.includes(searchText);

        const matchesCategory =
            selectedCategory === "all" ||
            categories.includes(selectedCategory);

        if (matchesSearch && matchesCategory) {
            project.classList.remove("hidden");
            visibleProjects++;
        } else {
            project.classList.add("hidden");
        }
    });

    noProjects.classList.toggle("show", visibleProjects === 0);

    projectCount.textContent =
        "Showing " + visibleProjects + " of " + projects.length + " projects";
}

projectSearch.addEventListener("input", filterProjects);

filterButtons.forEach(function (button) {
    button.addEventListener("click", function () {
        selectedCategory = button.dataset.filter;

        filterButtons.forEach(function (filterButton) {
            filterButton.classList.remove("active");
        });

        button.classList.add("active");

        filterProjects();
    });
});

const detailButtons = document.querySelectorAll(".details-button");

detailButtons.forEach(function (button) {
    button.addEventListener("click", function () {
        const details = button.nextElementSibling;

        details.classList.toggle("show");

        if (details.classList.contains("show")) {
            button.textContent = "Show Less";
        } else {
            button.textContent = "More Details";
        }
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

filterProjects();
