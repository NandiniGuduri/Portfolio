// ======================================
// Smooth Scrolling for Navigation Links
// ======================================

const navLinks = document.querySelectorAll(".nav-links a");

navLinks.forEach(link => {

    link.addEventListener("click", function (e) {

        e.preventDefault();

        const targetId = this.getAttribute("href");

        const targetSection = document.querySelector(targetId);

        targetSection.scrollIntoView({

            behavior: "smooth"

        });

    });

});

// ======================================
// Active Navigation Link
// ======================================

const sections = document.querySelectorAll("section");

window.addEventListener("scroll", () => {

    let currentSection = "";

    sections.forEach(section => {

        const sectionTop = section.offsetTop - 100;

        if (window.scrollY >= sectionTop) {

            currentSection = section.getAttribute("id");

        }

    });

    navLinks.forEach(link => {

        link.classList.remove("active");

        if (link.getAttribute("href") === "#" + currentSection) {

            link.classList.add("active");

        }

    });

});

// ======================================
// Footer Year
// ======================================

const footer = document.querySelector("footer p");

const currentYear = new Date().getFullYear();

footer.innerHTML = `© ${currentYear} Guduri Nandini | Made with HTML, CSS & JavaScript`;

console.log("Portfolio Loaded Successfully!");