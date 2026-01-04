const hamburger = document.getElementById("hamburger");
const navbar = document.getElementById("navbar");

document.querySelectorAll(".navbar a").forEach(link => {
    link.addEventListener("click", () => {
        navbar.classList.remove("active");
    });
});

hamburger.addEventListener("click", () => {
    hamburger.classList.toggle("active");
    navbar.classList.toggle("active");
});

var typed = new Typed(".home-text", {
    strings: ["Web Development", "QA Engineering", "DevOps"],
    typeSpeed: 100,
    backSpeed:100,
    backDelay: 1000,
    loop: true  
});
