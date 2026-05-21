/* =========================
   NAVBAR SCROLL EFFECT
========================= */
const header = document.querySelector("header");

window.addEventListener("scroll", () => {
  if (window.scrollY > 50) {
    header.style.background = "#111";
    header.style.boxShadow = "0 5px 20px rgba(0,0,0,0.2)";
  } else {
    header.style.background = "rgba(0,0,0,0.5)";
    header.style.boxShadow = "none";
  }
});


/* =========================
   ACTIVE NAVBAR LINK
========================= */
const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll(".nav-links a");

window.addEventListener("scroll", () => {

  let current = "";

  sections.forEach(section => {
    const sectionTop = section.offsetTop - 150;
    const sectionHeight = section.clientHeight;

    if (scrollY >= sectionTop) {
      current = section.getAttribute("id");
    }
  });

  navLinks.forEach(link => {
    link.classList.remove("active");

    if (link.getAttribute("href").includes(current)) {
      link.classList.add("active");
    }
  });
});


/* =========================
   SCROLL ANIMATION
========================= */
const revealElements = document.querySelectorAll(
  ".menu-box, .gallery-box, .testimonial-card, .contact-box, .about-image, .about-text"
);

function revealOnScroll() {

  const windowHeight = window.innerHeight;

  revealElements.forEach(element => {

    const elementTop = element.getBoundingClientRect().top;

    if (elementTop < windowHeight - 100) {
      element.classList.add("show");
    }

  });
}

window.addEventListener("scroll", revealOnScroll);
revealOnScroll();


/* =========================
   GALLERY IMAGE CLICK EFFECT
========================= */
const galleryImages = document.querySelectorAll(".gallery-box img");

galleryImages.forEach(image => {

  image.addEventListener("click", () => {

    const popup = document.createElement("div");
    popup.classList.add("popup");

    popup.innerHTML = `
      <span class="close-btn">&times;</span>
      <img src="${image.src}">
    `;

    document.body.appendChild(popup);

    popup.querySelector(".close-btn").addEventListener("click", () => {
      popup.remove();
    });

    popup.addEventListener("click", (e) => {
      if (e.target !== popup.querySelector("img")) {
        popup.remove();
      }
    });

  });

});


/* =========================
   SMOOTH BUTTON ANIMATION
========================= */
const buttons = document.querySelectorAll(".btn");

buttons.forEach(button => {

  button.addEventListener("mouseenter", () => {
    button.style.transform = "translateY(-5px) scale(1.05)";
  });

  button.addEventListener("mouseleave", () => {
    button.style.transform = "translateY(0) scale(1)";
  });

});


/* =========================
   TYPING EFFECT HERO TEXT
========================= */
const heroTitle = document.querySelector(".hero-content h1");

const text = "Tahu Baso Buna";
let index = 0;

function typingEffect() {

  if (index < text.length) {
    heroTitle.innerHTML += text.charAt(index);
    index++;
    setTimeout(typingEffect, 120);
  }

}

heroTitle.innerHTML = "";
typingEffect();


/* =========================
   MENU HOVER SOUND EFFECT
========================= */
const menuItems = document.querySelectorAll(".menu-item");

menuItems.forEach(item => {

  item.addEventListener("mouseenter", () => {
    item.style.transform = "translateX(10px)";
    item.style.transition = "0.3s";
  });

  item.addEventListener("mouseleave", () => {
    item.style.transform = "translateX(0)";
  });

});


/* =========================
   BACK TO TOP BUTTON
========================= */
const topButton = document.createElement("button");

topButton.innerHTML = "↑";
topButton.classList.add("top-btn");

document.body.appendChild(topButton);

window.addEventListener("scroll", () => {

  if (window.scrollY > 400) {
    topButton.classList.add("show-top-btn");
  } else {
    topButton.classList.remove("show-top-btn");
  }

});

topButton.addEventListener("click", () => {

  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });

});


/* =========================
   LOADING SCREEN
========================= */
window.addEventListener("load", () => {

  const loader = document.createElement("div");
  loader.classList.add("loader");

  loader.innerHTML = `
    <div class="spinner"></div>
  `;

  document.body.appendChild(loader);

  setTimeout(() => {
    loader.classList.add("hide-loader");

    setTimeout(() => {
      loader.remove();
    }, 500);

  }, 1000);

});