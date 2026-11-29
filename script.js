const hamburgerButton = document.querySelector(".button-hamburger");
const hamburgerIcon = document.querySelector(".hamburger");
const closeIcon = document.querySelector(".hamburger-close");
const navList = document.querySelector(".nav-list");

// Hide close icon initially
closeIcon.classList.add("hidden");

hamburgerButton.addEventListener("click", () => {
    const isOpen = navList.classList.toggle("active");

    hamburgerIcon.classList.toggle("hidden", isOpen);
    closeIcon.classList.toggle("hidden", !isOpen);
    hamburgerButton.setAttribute("aria-expanded", String(isOpen));
});