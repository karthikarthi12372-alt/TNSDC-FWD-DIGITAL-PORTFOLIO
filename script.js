// script.js

// Simple alert button function
function showAlert() {
  alert("Thanks for checking out my work! 🎬✨");
}

// Smooth scroll effect for navigation links
document.querySelectorAll('nav ul li a').forEach(link => {
  link.addEventListener('click', function (e) {
    e.preventDefault();
    const sectionId = this.getAttribute('href').substring(1);
    document.getElementById(sectionId).scrollIntoView({
      behavior: 'smooth'
    });
  });
});

// Highlight active nav link while scrolling
window.addEventListener('scroll', () => {
  let sections = document.querySelectorAll("section");
  let scrollPos = document.documentElement.scrollTop || document.body.scrollTop;

  sections.forEach(section => {
    if (
      scrollPos >= section.offsetTop - 100 &&
      scrollPos < section.offsetTop + section.offsetHeight
    ) {
      document.querySelectorAll("nav ul li a").forEach(link => {
        link.classList.remove("active");
        if (link.getAttribute("href").substring(1) === section.getAttribute("id")) {
          link.classList.add("active");
        }
      });
    }
  });
});

// Add small animation to project cards when they come into view
const projectCards = document.querySelectorAll(".project-card");

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("show");
    }
  });
}, { threshold: 0.2 });

projectCards.forEach(card => observer.observe(card));
