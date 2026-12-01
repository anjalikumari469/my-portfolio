
// ---------- DARK / LIGHT MODE ----------

const themeToggle = document.getElementById("themeToggle");
const root = document.documentElement;

const savedTheme = localStorage.getItem("portfolioTheme");

if (savedTheme === "light" || savedTheme === "dark") {
    root.dataset.theme = savedTheme;
}

function updateThemeIcon() {
    if (root.dataset.theme === "dark") {
        themeToggle.innerHTML = '<i class="fa-solid fa-sun"></i>';
        themeToggle.setAttribute("aria-label", "Switch to light mode");
    } else {
        themeToggle.innerHTML = '<i class="fa-solid fa-moon"></i>';
        themeToggle.setAttribute("aria-label", "Switch to dark mode");
    }
}

updateThemeIcon();

themeToggle.addEventListener("click", function () {
    if (root.dataset.theme === "dark") {
        root.dataset.theme = "light";
    } else {
        root.dataset.theme = "dark";
    }

    localStorage.setItem("portfolioTheme", root.dataset.theme);

    updateThemeIcon();
});


// ---------- TYPING ANIMATION ----------

const typingElement = document.getElementById("typing");

const roles = [
    "Software Developer",
    "Future Engineer",
    "AI Engineer",
    "AI/ML Enthusiast",
    "Problem Solver"
];

let roleIndex = 0;
let charIndex = 0;
let deleting = false;

function typeEffect() {
    const currentRole = roles[roleIndex];

    typingElement.textContent =
        currentRole.substring(0, charIndex);

    let delay = deleting ? 45 : 90;

    if (!deleting && charIndex < currentRole.length) {
        charIndex++;
    } else if (!deleting && charIndex === currentRole.length) {
        deleting = true;
        delay = 1200;
    } else if (deleting && charIndex > 0) {
        charIndex--;
    } else {
        deleting = false;
        roleIndex = (roleIndex + 1) % roles.length;
        delay = 300;
    }

    setTimeout(typeEffect, delay);
}

typeEffect();


// ---------- MOBILE NAVIGATION ----------

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", function () {
    navLinks.classList.toggle("open");

    const isOpen = navLinks.classList.contains("open");

    menuToggle.innerHTML = isOpen
        ? '<i class="fa-solid fa-xmark"></i>'
        : '<i class="fa-solid fa-bars"></i>';

    menuToggle.setAttribute("aria-expanded", isOpen);
});


// Close mobile menu after clicking a navigation link.

document.querySelectorAll(".nav-links a").forEach(function (link) {
    link.addEventListener("click", function () {
        navLinks.classList.remove("open");

        menuToggle.innerHTML =
            '<i class="fa-solid fa-bars"></i>';

        menuToggle.setAttribute("aria-expanded", "false");
    });
});


const skillSection = document.getElementById("skills");

const skillObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            const progressBars = skillSection.querySelectorAll(
                ".progress-fill"
            );

            progressBars.forEach((bar) => {
                bar.style.width = bar.dataset.progress + "%";
            });

            skillObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.2 });

skillObserver.observe(skillSection);

// ---------- FOOTER YEAR ----------

document.getElementById("year").textContent =
    new Date().getFullYear();

