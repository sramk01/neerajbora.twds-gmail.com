
// Mobile Navbar Auto Close on Scroll
document.addEventListener("DOMContentLoaded", function () {
    const navbarMenu = document.getElementById("mainNavbar");

    if (!navbarMenu) return;

    let touchStartY = 0;

    function closeMobileMenu() {
        if (
            window.innerWidth < 992 &&
            navbarMenu.classList.contains("show")
        ) {
            const collapse = bootstrap.Collapse.getOrCreateInstance(navbarMenu, {
                toggle: false
            });
            collapse.hide();
        }
    }

    // Detect touch start
    document.addEventListener("touchstart", function (e) {
        if (window.innerWidth < 992 && navbarMenu.classList.contains("show")) {
            touchStartY = e.touches[0].clientY;
        }
    }, { passive: true, capture: true });

    // Close menu when scrolling on mobile
    document.addEventListener("touchmove", function (e) {
        if (window.innerWidth < 992 && navbarMenu.classList.contains("show")) {
            const currentY = e.touches[0].clientY;

            if (Math.abs(currentY - touchStartY) > 8) {
                closeMobileMenu();
            }
        }
    }, { passive: true, capture: true });

    // Close menu on page scroll
    window.addEventListener("scroll", closeMobileMenu, { passive: true });

    // Close menu after clicking navigation links or CTA
    navbarMenu.querySelectorAll(".nav-link, .navbar-cta").forEach(function (link) {
        link.addEventListener("click", closeMobileMenu);
    });
});


document.getElementById("currentYear").textContent = new Date().getFullYear();

document.addEventListener("DOMContentLoaded", function () {
    const backToTop = document.getElementById("backToTop");
    if (!backToTop) return;

    window.addEventListener("scroll", function () {
        backToTop.classList.toggle("show", window.scrollY > 300);
    }, { passive: true });

    backToTop.addEventListener("click", function (e) {
        e.preventDefault();
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    });
});


