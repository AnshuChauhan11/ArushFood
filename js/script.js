
/* ==========================================
   ARUSH FOODS - AOS INITIALIZATION
========================================== */

document.addEventListener("DOMContentLoaded", function () {

    AOS.init({
        duration: 1000,
        offset: 100,
        easing: "ease-in-out",
        once: true,
        mirror: false,
        anchorPlacement: "top-bottom"
    });

});

document.addEventListener("DOMContentLoaded", function () {

    const currentPage = window.location.pathname.split("/").pop().toLowerCase();

    const navLinks = document.querySelectorAll(".nav-menu .nav-link");
    const dropdownLinks = document.querySelectorAll(".custom-dropdown .dropdown-item");

    // Remove all active classes
    navLinks.forEach(link => link.classList.remove("active"));
    dropdownLinks.forEach(link => link.classList.remove("active"));

    // Check main navigation links
    navLinks.forEach(link => {

        const linkPage = link.getAttribute("href");

        if (
            linkPage &&
            linkPage !== "#shop" &&
            linkPage.split("/").pop().toLowerCase() === currentPage
        ) {
            link.classList.add("active");
        }

    });

    // Activate Shop only when a dropdown page is open
    dropdownLinks.forEach(link => {

        const linkPage = link.getAttribute("href");

        if (
            linkPage &&
            linkPage.split("/").pop().toLowerCase() === currentPage
        ) {

            const shopDropdown = link.closest(".nav-item.dropdown");

            if (shopDropdown) {
                shopDropdown.querySelector(".nav-link").classList.add("active");
            }

        }

    });

});
