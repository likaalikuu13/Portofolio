/* ===========================================
        PORTFOLIO JAVASCRIPT
=========================================== */

// ======================
// Navbar Scroll
// ======================

const navbar = document.querySelector(".navbar");

window.addEventListener("scroll", () => {
  if (window.scrollY > 80) {
    navbar.classList.add("scrolled");
  } else {
    navbar.classList.remove("scrolled");
  }
});

// ======================
// Mobile Menu
// ======================

const menuBtn = document.querySelector(".menu-btn");
const navLinks = document.querySelector(".nav-links");

menuBtn.addEventListener("click", () => {
  navLinks.classList.toggle("active");
});

// Tutup menu ketika diklik

document.querySelectorAll(".nav-links a").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("active");
  });
});

// ======================
// Typing Animation
// ======================

const typing = document.querySelector(".typing");

const words = [
  "Information System Student",

  "Front-End Developer",

  "UI/UX Designer",

  "Web Developer",
];

let wordIndex = 0;
let charIndex = 0;
let deleting = false;

function typeEffect() {
  const currentWord = words[wordIndex];

  if (!deleting) {
    typing.textContent = currentWord.substring(0, charIndex++);

    if (charIndex > currentWord.length) {
      deleting = true;

      setTimeout(typeEffect, 1500);

      return;
    }
  } else {
    typing.textContent = currentWord.substring(0, charIndex--);

    if (charIndex < 0) {
      deleting = false;

      wordIndex++;

      if (wordIndex >= words.length) {
        wordIndex = 0;
      }
    }
  }

  setTimeout(typeEffect, deleting ? 50 : 120);
}

typeEffect();

// ======================
// Back To Top
// ======================

const topBtn = document.getElementById("topBtn");

window.addEventListener("scroll", () => {
  if (window.scrollY > 500) {
    topBtn.style.display = "block";
  } else {
    topBtn.style.display = "none";
  }
});

topBtn.onclick = () => {
  window.scrollTo({
    top: 0,

    behavior: "smooth",
  });
};

// ======================
// Reveal Animation
// ======================

const reveals = document.querySelectorAll(".fade-up");

function revealSection() {
  reveals.forEach((section) => {
    const top = section.getBoundingClientRect().top;

    const windowHeight = window.innerHeight;

    if (top < windowHeight - 120) {
      section.classList.add("show");
    }
  });
}

window.addEventListener("scroll", revealSection);

revealSection();

// ======================
// Active Navbar
// ======================

const sections = document.querySelectorAll("section");
const navItems = document.querySelectorAll(".nav-links a");

window.addEventListener("scroll", () => {
  let current = "";

  sections.forEach((section) => {
    const top = section.offsetTop;

    const height = section.clientHeight;

    if (scrollY >= top - 150) {
      current = section.getAttribute("id");
    }
  });

  navItems.forEach((link) => {
    link.classList.remove("active");

    if (link.getAttribute("href") == "#" + current) {
      link.classList.add("active");
    }
  });
});

// ======================
// Smooth Hover Card
// ======================

const cards = document.querySelectorAll(
  ".project-card,.skill-card,.experience-card",
);

cards.forEach((card) => {
  card.addEventListener("mouseenter", () => {
    card.style.transform = "translateY(-10px) scale(1.02)";
  });

  card.addEventListener("mouseleave", () => {
    card.style.transform = "translateY(0px) scale(1)";
  });
});

// ======================
// Console
// ======================

console.log("Portfolio Ready 🚀");
