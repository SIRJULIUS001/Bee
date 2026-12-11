
document.addEventListener("DOMContentLoaded", async function () {

    const navbarContainer = document.getElementById("navbar-placeholder");

    if (!navbarContainer) {
        return;
    }

    // Locate navbar.html relative to this JavaScript file.
    const componentUrl = new URL(
        "../components/navbar.html",
        document.currentScript?.src || document.baseURI
    );

    try {
        const response = await fetch(componentUrl);

        if (!response.ok) {
            throw new Error("Could not load the navigation component.");
        }

        navbarContainer.innerHTML = await response.text();

        const navbar = document.getElementById("navbar");

        // Detect the current page.
        const currentPage =
            window.location.pathname.split("/").pop() || "index.html";

        // Highlight the matching navigation link.
        navbar.querySelectorAll(".nav-link").forEach(link => {

            const linkPage = new URL(link.href).pathname.split("/").pop();

            if (linkPage === currentPage) {
                link.classList.add("active");
                link.setAttribute("aria-current", "page");
            }

        });

        // Apply navbar shadow when scrolling.
        function updateNavbarShadow() {
            navbar.classList.toggle("scrolled", window.scrollY > 20);
        }

        updateNavbarShadow();

        window.addEventListener("scroll", updateNavbarShadow, {
            passive: true
        });

    } catch (error) {
        console.error("BEEWEB navigation error:", error);
        navbarContainer.innerHTML =
            '<p class="text-danger text-center">Navigation could not be loaded.</p>';
    }

});
