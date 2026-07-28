const words = [
  "Web Developer",
  "Front-End Developer",
  "SMK RPL Student",
  "UI Enthusiast",
];

let wordIndex = 0;
let charIndex = 0;
let deleting = false;

const typing = document.getElementById("typing");

function typeEffect() {
  const currentWord = words[wordIndex];

  if (!deleting) {
    typing.textContent = currentWord.substring(0, charIndex++);

    if (charIndex > currentWord.length) {
      deleting = true;

      setTimeout(typeEffect, 1200);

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

  setTimeout(typeEffect, deleting ? 50 : 100);
}

typeEffect();

const menuBtn = document.querySelector(".menu-btn");

const navLinks = document.querySelector(".nav-links");

menuBtn.addEventListener("click", () => {
  navLinks.classList.toggle("active");
});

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

const header = document.querySelector("header");

window.addEventListener("scroll", () => {
  if (window.scrollY > 50) {
    header.style.background = "rgba(8,27,41,.9)";
  } else {
    header.style.background = "rgba(8,27,41,.65)";
  }
});

const sections = document.querySelectorAll("section");

const nav = document.querySelectorAll(".nav-links a");

window.addEventListener("scroll", () => {
  let current = "";

  sections.forEach((section) => {
    const top = section.offsetTop - 120;

    const height = section.clientHeight;

    if (scrollY >= top) {
      current = section.getAttribute("id");
    }
  });

  nav.forEach((link) => {
    link.classList.remove("active");

    if (link.getAttribute("href") === "#" + current) {
      link.classList.add("active");
    }
  });
});

const reveal = document.querySelectorAll("section");

function revealSection() {
  reveal.forEach((sec) => {
    const top = sec.getBoundingClientRect().top;

    const windowHeight = window.innerHeight;

    if (top < windowHeight - 120) {
      sec.classList.add("show");
    }
  });
}

window.addEventListener("scroll", revealSection);

revealSection();

/* ==========================
   COUNTER
========================== */

const counters = document.querySelectorAll(".counter");

const counterObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      const counter = entry.target;

      const target = +counter.dataset.target;

      let count = 0;

      const speed = 50;

      const update = () => {
        if (count < target) {
          count++;

          counter.innerText = count;

          setTimeout(update, speed);
        } else {
          counter.innerText = target + "+";
        }
      };

      update();

      counterObserver.unobserve(counter);
    }
  });
});

counters.forEach((counter) => {
  counterObserver.observe(counter);
});
