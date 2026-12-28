
// =====================================
// PORTFOLIO JAVASCRIPT
// =====================================

document.addEventListener("DOMContentLoaded", function () {

    // =====================================
    // PROJECT FILTERS
    // =====================================

    const filterButtons = document.querySelectorAll(".filter-btn");
    const projectCards = document.querySelectorAll(".project-card");

    filterButtons.forEach((button) => {

        button.addEventListener("click", () => {

            const selectedCategory = button.dataset.filter;

            // Update active button
            filterButtons.forEach((btn) => {
                btn.classList.remove("active");
            });

            button.classList.add("active");

            // Filter projects
            projectCards.forEach((card) => {

                const projectCategory = card.dataset.category;

                const shouldShow =
                    selectedCategory === "all" ||
                    selectedCategory === projectCategory;

                card.hidden = !shouldShow;

            });

        });

    });

    // =====================================
    // MOBILE NAVIGATION
    // =====================================

    const menuToggle = document.getElementById("menuToggle");
    const navMenu = document.getElementById("navMenu");

    if (menuToggle && navMenu) {

        menuToggle.addEventListener("click", () => {

            const isOpen = navMenu.classList.toggle("open");

            menuToggle.setAttribute("aria-expanded", isOpen);

        });

        // Close menu after clicking navigation link

        const navLinks = document.querySelectorAll(
            ".nav-link, .nav-contact"
        );

        navLinks.forEach((link) => {

            link.addEventListener("click", () => {

                navMenu.classList.remove("open");

                menuToggle.setAttribute("aria-expanded", "false");

            });

        });

    }

    // =====================================
    // ACTIVE NAVIGATION LINK
    // =====================================

    window.addEventListener("scroll", () => {

        let currentSection = "";

        document.querySelectorAll("section[id], footer[id]")
            .forEach((section) => {

                const sectionTop = section.offsetTop - 120;

                if (window.scrollY >= sectionTop) {
                    currentSection = section.getAttribute("id");
                }

            });

        document.querySelectorAll(".nav-link").forEach((link) => {

            link.classList.remove("active");

            if (link.getAttribute("href") === "#" + currentSection) {
                link.classList.add("active");
            }

        });

    });

});