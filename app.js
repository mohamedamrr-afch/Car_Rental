const menuBtn = document.getElementById("menu-btn");
const navLinks = document.getElementById("nav_links");
const menuBtnIcon = menuBtn.querySelector("i");

// Toggle Mobile Menu
menuBtn.addEventListener("click", () => {
    navLinks.classList.toggle("open");

    const isOpen = navLinks.classList.contains("open");
    menuBtnIcon.setAttribute("class", isOpen ? "ri-close-line" : "ri-menu-3-line");
});

// Close menu when clicking a link
navLinks.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuBtnIcon.setAttribute("class", "ri-menu-3-line");
});

// Scroll Reveal Default Settings
const scrollRevealOption = {
    distance: "50px",
    origin: "bottom",
    duration: 1000,
};

// Header Reveal
ScrollReveal().reveal(".header__container .section__header", {
    ...scrollRevealOption,
});

// Swiper Gallery
const swiper = new Swiper(".swiper", {
    loop: true,
    effect: "coverflow",
    grabCursor: true,
    centeredSlides: true,
    slidesPerView: "auto",
    coverflowEffect: {
        rotate: 0,
        depth: 0,
        modifier: 1,
        scale: 0.9,
        stretch: 0,
    },
});

// Section Titles & Container
ScrollReveal().reveal(".service__container, .section__subheader", {
    ...scrollRevealOption,
});

// Images left / right reveal
ScrollReveal().reveal(".service__row:nth-child(2n-1) img", {
    ...scrollRevealOption,
    origin: "left",
});

ScrollReveal().reveal(".service__row:nth-child(2) img", {
    ...scrollRevealOption,
    origin: "right",
});

// Text Reveal
ScrollReveal().reveal(".service__details h4", {
    ...scrollRevealOption,
    delay: 500,
});

ScrollReveal().reveal(".service__details p", {
    ...scrollRevealOption,
    delay: 1000,
});

ScrollReveal().reveal(".service__btn", {
    ...scrollRevealOption,
    delay: 1500,
});


const instagram = document.querySelector("instagram__images")

const instagramContent = Array.from(instagram.children)

instagramContent.forEach((item) => {
    const duplicateNode = item.cloneNode(true);
    duplicateNode.setAttribute("aria-hidden", true);
    instagram.appendChild(duplicateNode);
  });

