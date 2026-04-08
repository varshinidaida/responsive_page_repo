// Navbar scroll effect
window.addEventListener("scroll", () => {
  let nav = document.getElementById("navbar");
  nav.classList.toggle("scrolled", window.scrollY > 50);
});

// Change page color on scroll
let sections = document.querySelectorAll(".section");

window.addEventListener("scroll", () => {
  let scrollPos = window.scrollY;

  sections.forEach(section => {
    let top = section.offsetTop - 100;
    let height = section.offsetHeight;

    if (scrollPos >= top && scrollPos < top + height) {
      document.body.style.background = window.getComputedStyle(section).backgroundColor;
    }
  });
});