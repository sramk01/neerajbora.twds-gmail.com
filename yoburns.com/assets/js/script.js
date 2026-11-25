
// Back to Top Button
const backToTop = document.getElementById("backToTop");

if (backToTop) {
    window.addEventListener("scroll", function () {
        if (window.scrollY > 400) {
            backToTop.classList.add("show");
        } else {
            backToTop.classList.remove("show");
        }
    }, { passive: true });

    backToTop.addEventListener("click", function (e) {
        e.preventDefault();
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    });
}

// Current Year
document.addEventListener("DOMContentLoaded", function () {
    const currentYear = document.getElementById("currentYear");
    if (currentYear) {
        currentYear.textContent = new Date().getFullYear();
    }
});

// Mobile Navbar Auto Close on Scroll
document.addEventListener("DOMContentLoaded", function () {
    const navbarMenu = document.getElementById("siteMenu");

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

    // Close menu when user starts scrolling
    document.addEventListener("touchmove", function (e) {
        if (window.innerWidth < 992 && navbarMenu.classList.contains("show")) {
            const currentY = e.touches[0].clientY;
            const difference = Math.abs(currentY - touchStartY);

            if (difference > 8) {
                closeMobileMenu();
            }
        }
    }, { passive: true, capture: true });

    // Detect normal page scrolling
    window.addEventListener("scroll", closeMobileMenu, { passive: true });

    // Close menu after clicking navigation links
    navbarMenu.querySelectorAll(".nav-link, .ys-cta").forEach(function (link) {
        link.addEventListener("click", closeMobileMenu);
    });
});
