const contactForm = document.getElementById("contactForm");

const fullName = document.getElementById("fullName");
const email = document.getElementById("email");
const subject = document.getElementById("subject");
const message = document.getElementById("message");

const nameError = document.getElementById("nameError");
const emailError = document.getElementById("emailError");
const subjectError = document.getElementById("subjectError");
const messageError = document.getElementById("messageError");

const successMessage = document.getElementById("successMessage");

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

const currentYear = document.getElementById("currentYear");

contactForm.addEventListener("submit", function(event) {

    event.preventDefault();

    nameError.textContent = "";
    emailError.textContent = "";
    subjectError.textContent = "";
    messageError.textContent = "";
    successMessage.textContent = "";

    let valid = true;

    if (fullName.value.trim() == "") {
        nameError.textContent = "Please enter your full name.";
        valid = false;
    }

    if (email.value.trim() == "") {
        emailError.textContent = "Please enter your email address.";
        valid = false;
    } else {
        let emailFormat = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (emailFormat.test(email.value) == false) {
            emailError.textContent = "Please enter a valid email address.";
            valid = false;
        }
    }

    if (subject.value.trim() == "") {
        subjectError.textContent = "Please enter a subject.";
        valid = false;
    }

    if (message.value.trim() == "") {
        messageError.textContent = "Please enter a message.";
        valid = false;
    }

    if (valid == true) {
        successMessage.textContent = "Your form has been successfully validated!";

        contactForm.reset();
    }

});

menuToggle.addEventListener("click", function() {
    navLinks.classList.toggle("show");
});

currentYear.textContent = new Date().getFullYear();
