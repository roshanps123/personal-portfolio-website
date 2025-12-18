const toggler = document.querySelector(".nav-toggler");
const nav = document.querySelector(".nav");

toggler.addEventListener("click", () => {
    toggler.classList.toggle("active");
    nav.classList.toggle("open");
});
