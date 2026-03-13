/**
 * Main JavaScript for Hayes Dental
 * Handles UI interactions, smooth scrolling, and scroll animations
 */

document.addEventListener('DOMContentLoaded', () => {

    // --- Header Scroll Effect ---
    const header = document.querySelector('.header');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    // --- Mobile Navigation Toggle ---
    const navToggle = document.getElementById('nav-toggle');
    const navMenu = document.getElementById('nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    navToggle.addEventListener('click', () => {
        navMenu.classList.toggle('active');
        navToggle.classList.toggle('open');
    });

    // Close menu when clicking a link
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('active');
            navToggle.classList.remove('open');
        });
    });

    // --- Active Link Switching on Scroll ---
    const sections = document.querySelectorAll('section[id]');

    window.addEventListener('scroll', () => {
        const scrollY = window.pageYOffset;

        sections.forEach(current => {
            const sectionHeight = current.offsetHeight;
            const sectionTop = current.offsetTop - 100; // offset
            const sectionId = current.getAttribute('id');
            const navLink = document.querySelector(`.nav-list a[href*=${sectionId}]`);

            if (navLink) {
                if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
                    navLink.classList.add('active');
                } else {
                    navLink.classList.remove('active');
                }
            }
        });
    });

    // --- Intersection Observer for Scroll Animations ---
    const revealElements = document.querySelectorAll('.reveal-up, .reveal-left, .reveal-right');

    const revealOptions = {
        threshold: 0.15,
        rootMargin: "0px 0px -50px 0px"
    };

    const revealOnScroll = new IntersectionObserver(function (entries, observer) {
        entries.forEach(entry => {
            if (!entry.isIntersecting) {
                return;
            } else {
                entry.target.classList.add('active');
                observer.unobserve(entry.target); // Only animate once
            }
        });
    }, revealOptions);

    revealElements.forEach(el => {
        revealOnScroll.observe(el);
    });

    // --- Form Submission Handling (Mock) ---
    const form = document.getElementById('appointment-form');
    if (form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            const btn = form.querySelector('button[type="submit"]');
            const originalText = btn.textContent;

            // Loading state
            btn.textContent = 'Sending...';
            btn.style.opacity = '0.8';

            // Mock API delay
            setTimeout(() => {
                btn.textContent = 'Request Sent Successfully!';
                btn.style.backgroundColor = '#10b981'; // Green success
                btn.style.color = 'white';
                form.reset();

                // Revert after 3 secs
                setTimeout(() => {
                    btn.textContent = originalText;
                    btn.style.backgroundColor = '';
                    btn.style.opacity = '1';
                }, 3000);
            }, 1000);
        });
    }

    // --- Before/After Image Sliders ---
    const sliders = document.querySelectorAll('.ba-slider');

    sliders.forEach(slider => {
        const input = slider.querySelector('.ba-slider-input');
        const beforeWrapper = slider.querySelector('.ba-img-before-wrapper');
        const sliderHandle = slider.querySelector('.ba-slider-handle');
        const beforeImg = slider.querySelector('.ba-img-before');

        // Ensure image width matches container for correct aspect ratio scaling
        const setImgWidth = () => {
            const width = slider.offsetWidth;
            beforeImg.style.width = width + 'px';
        };

        // Set initial width
        setImgWidth();
        window.addEventListener('resize', setImgWidth);

        // Handle input change
        input.addEventListener('input', (e) => {
            const value = e.target.value;

            // Move wrapper width
            beforeWrapper.style.width = `${value}%`;

            // Move handle position
            sliderHandle.style.left = `${value}%`;
        });
    });
});
