
document.addEventListener("DOMContentLoaded", async function () {

    async function loadComponent(placeholderId, filePath) {
        const placeholder = document.getElementById(placeholderId);

        if (!placeholder) return;

        try {
            const response = await fetch(filePath);

            if (!response.ok) {
                throw new Error(`Could not load ${filePath}`);
            }

            placeholder.innerHTML = await response.text();

        } catch (error) {
            console.error("BEEWEB component error:", error);
            placeholder.innerHTML = "";
        }
    }

    // Load shared components
    await Promise.all([
        loadComponent("navbar-placeholder", "components/navbar.html"),
        loadComponent("footer-placeholder", "components/footer.html"),
        loadComponent("whatsapp-placeholder", "components/whatsapp.html")
    ]);

    // Configure navbar after loading
    const navbar = document.getElementById("navbar");

    if (navbar) {

        // Ensure navbar stays visible while scrolling
        navbar.style.position = "sticky";
        navbar.style.top = "0";
        navbar.style.width = "100%";
        navbar.style.zIndex = "1050";

        // Highlight active navigation link
        const currentPage =
            window.location.pathname.split("/").pop() || "index.html";

        navbar.querySelectorAll(".nav-link").forEach(link => {
            const linkPage = new URL(link.href).pathname.split("/").pop();

            if (linkPage === currentPage) {
                link.classList.add("active");
                link.setAttribute("aria-current", "page");
            }
        });

        // Navbar shadow when scrolling
        function updateNavbarShadow() {
            navbar.classList.toggle("scrolled", window.scrollY > 20);
        }

        updateNavbarShadow();

        window.addEventListener("scroll", updateNavbarShadow, {
            passive: true
        });
    }

    // Update copyright year
    document.querySelectorAll(".current-year").forEach(element => {
        element.textContent = new Date().getFullYear();
    });

});
