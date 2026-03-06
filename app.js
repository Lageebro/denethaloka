document.addEventListener("DOMContentLoaded", () => {
    // --------------------------------------------------------
    // Set Current Year
    // --------------------------------------------------------
    document.getElementById("year").textContent = new Date().getFullYear();

    // --------------------------------------------------------
    // Mobile Menu Toggle
    // --------------------------------------------------------
    const btn = document.getElementById("mobile-menu-btn");
    const menu = document.getElementById("mobile-menu");

    btn.addEventListener("click", () => {
        menu.classList.toggle("hidden");
    });

    // Close mobile menu when a link is clicked
    document.querySelectorAll('#mobile-menu a').forEach(link => {
        link.addEventListener('click', () => {
            menu.classList.add("hidden");
        });
    });


    // --------------------------------------------------------
    // GSAP Scroll Animations
    // --------------------------------------------------------
    gsap.registerPlugin(ScrollTrigger);

    // Fade up animations for sections/elements with gs-reveal
    const revealElements = document.querySelectorAll(".gs-reveal");

    revealElements.forEach((el, index) => {
        gsap.fromTo(el,
            { autoAlpha: 0, y: 50 },
            {
                autoAlpha: 1,
                y: 0,
                duration: 1,
                ease: "power3.out",
                scrollTrigger: {
                    trigger: el,
                    start: "top 85%", // when top of element hits 85% of viewport
                    toggleActions: "play none none reverse", // play on enter, reverse on leave back
                }
            }
        );
    });

    // Navbar blur/background transition on scroll
    const navbar = document.getElementById("navbar");
    window.addEventListener("scroll", () => {
        if (window.scrollY > 50) {
            navbar.classList.add("shadow-glass"); // enhance glassmorphism on scroll
            navbar.classList.replace("bg-transparent", "glass-nav");
        } else {
            navbar.classList.remove("shadow-glass");
        }
    });
});
