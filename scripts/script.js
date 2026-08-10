console.log("script.js loaded!");

//----------------
// Reveal Animation
//----------------
const reveals = document.querySelectorAll(".reveal");

const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            entry.target.classList.add("active");
            observer.unobserve(entry.target);
        }
    });
});

reveals.forEach((reveal) => {
    observer.observe(reveal);
});

console.log(reveals);

// ------------------------------------
// Welcome Button
// ------------------------------------

const enterButton = document.getElementById("enter-gallery");
const welcomeMessage = document.getElementById("welcome-message");

if (enterButton && welcomeMessage) {

    enterButton.addEventListener("click", () => {

        welcomeMessage.textContent =
            "Welcome to The Deanna Miranda Gallery. Take your time—every photograph has a story.";

        welcomeMessage.classList.add("show");

        enterButton.classList.add("hide");

    });

}

// ------------------------------------
// Quiet Heavens Slider
// ------------------------------------

const sliderTrack = document.querySelector(".slider-track");
const slides = document.querySelectorAll(".artwork-image");
const nextButton = document.querySelector(".slider-next");
const prevButton = document.querySelector(".slider-prev");
if (sliderTrack && slides.length > 0 && nextButton && prevButton) {
    console.log("Slider Found!");

    let currentSlide = 0;

    function updateSlider() {
        sliderTrack.style.transform =
            `translateX(-${currentSlide * 100}%)`;
    }

    nextButton.addEventListener("click", () => {
        console.log("NEXT");
        currentSlide++;

        if (currentSlide >= slides.length) {
            currentSlide = 0;
        }

        updateSlider();
    });

    prevButton.addEventListener("click", () => {
        console.log("PREVIOUS");
        currentSlide--;

        if (currentSlide < 0) {
            currentSlide = slides.length - 1;
        }

        updateSlider();
    });

}

//---------------------------------------
//Disable Right Click on Images
//---------------------------------------
const galleryImages = document.querySelectorAll("img");

galleryImages.forEach((image)=> {

    image.addEventListener("contextmenu", (event) => {
        event.preventDefault();
    });
});

// ------------------------------------
// Mobile Navigation
// ------------------------------------

const menuToggle = document.querySelector(".museum-menu-toggle");
const navLinks = document.querySelector(".museum-nav-links");

if (menuToggle && navLinks) {

    menuToggle.addEventListener("click", () => {

        navLinks.classList.toggle("open");

        const isOpen = navLinks.classList.contains("open");

        menuToggle.setAttribute("aria-expanded", isOpen);

    });

}