/* 
 * Click nbfs://nbhost/SystemFileSystem/Templates/Licenses/license-default.txt to change this license
 * Click nbfs://nbhost/SystemFileSystem/Templates/ClientSide/javascript.js to edit this template
 */

// FOOTER YEAR
document.getElementById("year").textContent =
    new Date().getFullYear();


// BOOKING FORM VALIDATION
(function () {

    const form = document.getElementById("bookingForm");
    const successAlert = document.getElementById("successAlert");

    form.addEventListener("submit", function (event) {

        event.preventDefault();
        event.stopPropagation();

        form.classList.add("was-validated");

        if (form.checkValidity()) {

            // Show success message
            successAlert.classList.remove("d-none");

            // Show Bootstrap toast
            const toastElement =
                document.getElementById("bookingToast");

            const toast = new bootstrap.Toast(toastElement);
            toast.show();

            // Reset form
            form.reset();
            form.classList.remove("was-validated");

        } else {

            successAlert.classList.add("d-none");

        }

    });

})();


// CLOSE MOBILE NAVBAR AFTER CLICKING A LINK
const navLinks = document.querySelectorAll(".navbar-nav .nav-link");

navLinks.forEach(function (link) {

    link.addEventListener("click", function () {

        const navbar = document.getElementById("navbarMenu");

        const bsCollapse =
            bootstrap.Collapse.getInstance(navbar);

        if (bsCollapse) {
            bsCollapse.hide();
        }

    });

});


// SMOOTH SCROLLING
document.querySelectorAll('a[href^="#"]').forEach(function (link) {

    link.addEventListener("click", function (event) {

        const target = document.querySelector(
            this.getAttribute("href")
        );

        if (target) {
            event.preventDefault();

            target.scrollIntoView({
                behavior: "smooth"
            });
        }

    });

});


// HIGHLIGHT ACTIVE NAVIGATION LINK
const sections = document.querySelectorAll(
    "#home, #about, #rooms, #contact"
);

window.addEventListener("scroll", function () {

    let currentSection = "";

    sections.forEach(function (section) {

        const sectionTop = section.offsetTop;

        if (window.scrollY >= sectionTop - 150) {
            currentSection = section.getAttribute("id");
        }

    });

    navLinks.forEach(function (link) {

        link.classList.remove("active");

        if (link.getAttribute("href") === "#" + currentSection) {
            link.classList.add("active");
        }

    });

});