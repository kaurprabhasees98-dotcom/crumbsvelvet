// Ensure registration of GSAP core plugins
gsap.registerPlugin(ScrollTrigger);

window.addEventListener('DOMContentLoaded', () => {

    // 1. Preloader Animation Dismissal
    const preloader = document.getElementById('preloader');
    setTimeout(() => {
        gsap.to(preloader, {
            opacity: 0,
            duration: 1,
            ease: "power2.out",
            onComplete: () => {

                preloader.style.display = "none";

                ScrollTrigger.refresh();

            }
        });

        // Trigger Hero Text animations immediately after loading finishes
        animateHeroContent();
    }, 2000);

    // 2. Interactive Mouse Follow Glow Effect
    const glow = document.getElementById('mouseGlow');
    if (window.innerWidth > 992) {
        window.addEventListener("mousemove", (e) => {
            gsap.to(glow, {
                x: e.clientX,
                y: e.clientY,
                duration: 0.4,
                ease: "power1.out"
            });
        });
    }

    // 3. Cinematic Hero Animations
    function animateHeroContent() {
        gsap.from("#heroBg", {
            scale: 1.15,
            duration: 3,
            ease: "power2.out"
        });

        const tl = gsap.timeline();
        tl.from(".hero-subtitle", { opacity: 0, y: 20, duration: 0.8, delay: 0.2 })
            .from(".hero-title", { opacity: 0, y: 40, duration: 1, ease: "power3.out" }, "-=0.5")
            .from(".hero-buttons", { opacity: 0, y: 20, duration: 0.8 }, "-=0.6")
            .from(".scroll-down", { opacity: 0, duration: 0.5 }, "-=0.2");
    }

    // 4. Scroll triggered Parallex background for Hero
    gsap.to("#heroBg", {
        scrollTrigger: {
            trigger: "#hero",
            start: "top top",
            end: "bottom top",
            scrub: true
        },
        y: 100
    });

    // 5. Global Smooth Structural Section Reveal System
    const revealSections = document.querySelectorAll('.scroll-reveal');
    revealSections.forEach((section) => {
        gsap.from(section.querySelectorAll('.section-tag, .section-title, .section-desc, .split-layout > *'), {
            scrollTrigger: {
                trigger: section,
                start: "top 80%",
                toggleActions: "play none none none"
            },
            opacity: 0,
            y: 40,
            duration: 1,
            stagger: 0.2,
            ease: "power2.out"
        });
    });

    // 6. Signature Menu Cards Stagger System
    gsap.from(".mini-card", {
        scrollTrigger: {
            trigger: ".mini-grid",
            start: "top 85%",
            toggleActions: "play none none reset"
        },
        opacity: 0,
        y: 60,
        duration: 0.9,
        stagger: 0.2,
        ease: "power3.out",
        clearProps: "all"
    });

    // 7. Micro-interaction: Production Counters Animation

    const counters = document.querySelectorAll(".counter");

    const observer = new IntersectionObserver((entries) => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                const counter = entry.target;

                const target = +counter.dataset.target;

                let current = 0;

                const increment = target / 120;

                const updateCounter = () => {

                    current += increment;

                    if (current < target) {

                        counter.innerText = Math.floor(current).toLocaleString();

                        requestAnimationFrame(updateCounter);

                    } else {

                        counter.innerText = target.toLocaleString();

                    }

                }

                updateCounter();

                observer.unobserve(counter);

            }

        });

    }, { threshold: .6 });

    counters.forEach(counter => observer.observe(counter));
    /* =========================================
       MOBILE NAVIGATION
    ========================================= */

    const menuToggle = document.getElementById("menuToggle");
    const navLinks = document.getElementById("navLinks");

    if (menuToggle && navLinks) {

        menuToggle.addEventListener("click", () => {

            menuToggle.classList.toggle("active");
            navLinks.classList.toggle("active");

            document.body.classList.toggle("menu-open");

        });

        document.querySelectorAll("#navLinks a").forEach(link => {

            link.addEventListener("click", () => {

                menuToggle.classList.remove("active");
                navLinks.classList.remove("active");
                document.body.classList.remove("menu-open");

            });

        });

    }
    /* =========================================
       NAVBAR SCROLL EFFECT
    ========================================= */

    const navbar = document.querySelector(".navbar");

    window.addEventListener("scroll", () => {

        if (window.scrollY > 60) {

            navbar.classList.add("scrolled");

        } else {

            navbar.classList.remove("scrolled");

        }

    });
    /* =========================================
       REFRESH GSAP
    ========================================= */

    window.addEventListener("resize", () => {

        ScrollTrigger.refresh();

    });

}); // <-- closes DOMContentLoaded