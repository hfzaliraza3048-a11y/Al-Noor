document.addEventListener('DOMContentLoaded', () => {

    /* --- Advanced Reveal Animations on Scroll --- */
    const reveals = document.querySelectorAll('.reveal');
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.15
    };

    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');

                // Advanced Staggered List Reveals
                const lists = entry.target.querySelectorAll('.about-features, .footer-links-list, .footer-contact-info');
                lists.forEach(list => {
                    const listItems = list.querySelectorAll('li');
                    listItems.forEach((li, index) => {
                        li.style.animation = `fadeUp 0.5s ease forwards ${index * 0.15 + 0.3}s`;
                    });
                });

                // Optional: Stop observing once revealed for performance
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    reveals.forEach(reveal => {
        revealObserver.observe(reveal);
    });

    /* --- Animated Counters --- */
    const counters = document.querySelectorAll('.counter');
    let counted = false;

    const counterObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !counted) {
                counted = true;
                counters.forEach(counter => {
                    counter.innerText = '0';
                    const updateCounter = () => {
                        const target = +counter.getAttribute('data-target');
                        const c = +counter.innerText;

                        // For small numbers (like 10), increment by 1
                        // For large numbers, increment by target/50 (adjust speed)
                        const increment = target < 50 ? 1 : target / 50;

                        if (c < target) {
                            counter.innerText = `${Math.ceil(c + increment)}`;

                            // Adjust the delay base on target size so small numbers don't finish instantly
                            const delay = target < 50 ? 50 : 20;
                            setTimeout(updateCounter, delay);
                        } else {
                            counter.innerText = target;
                        }
                    };
                    updateCounter();
                });
                observer.disconnect();
            }
        });
    }, observerOptions);

    const statsSection = document.querySelector('.about-stats');
    if (statsSection) {
        counterObserver.observe(statsSection);
    }

    /* --- Navbar Scroll Effect --- */
    const navbar = document.querySelector('.navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    /* --- Scroll Spy for Active Navigation Link --- */
    const sections = document.querySelectorAll('section, header');
    const navItems = document.querySelectorAll('.nav-links a');

    window.addEventListener('scroll', () => {
        let current = '';

        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionId = section.getAttribute('id');
            // Add a buffer (e.g., 200px) so it highlights just as the section enters the main view
            if (sectionId && window.scrollY >= (sectionTop - 250)) {
                current = sectionId;
            }
        });

        // Special case: If we are at the very top, set home as active
        if (window.scrollY < 100) {
            current = 'home';
        }

        navItems.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${current}`) {
                link.classList.add('active');
            }
        });
    });

    /* --- Mobile Menu Toggle --- */
    const menuToggle = document.querySelector('.menu-toggle');
    const navLinks = document.querySelector('.nav-links');

    if (menuToggle) {
        menuToggle.addEventListener('click', () => {
            navLinks.classList.toggle('active');

            // Toggle Icon (hamburger to close)
            const icon = menuToggle.querySelector('i');
            if (navLinks.classList.contains('active')) {
                icon.classList.remove('fa-bars');
                icon.classList.add('fa-xmark');
            } else {
                icon.classList.remove('fa-xmark');
                icon.classList.add('fa-bars');
            }
        });
    }

    /* --- Close mobile menu when a link is clicked --- */
    const links = document.querySelectorAll('.nav-links a');
    links.forEach(link => {
        link.addEventListener('click', () => {
            if (navLinks.classList.contains('active')) {
                navLinks.classList.remove('active');
                const icon = menuToggle.querySelector('i');
                icon.classList.remove('fa-xmark');
                icon.classList.add('fa-bars');
            }
        });
    });

    /* --- Hero Image Slider --- */
    const slides = document.querySelectorAll('.hero-slide');
    const dots = document.querySelectorAll('.dot');
    const nextBtn = document.querySelector('.next-btn');
    const prevBtn = document.querySelector('.prev-btn');
    let currentSlide = 0;
    let slideInterval;

    const showSlide = (n) => {
        slides[currentSlide].classList.remove('active');
        dots[currentSlide].classList.remove('active');
        currentSlide = (n + slides.length) % slides.length;
        slides[currentSlide].classList.add('active');
        dots[currentSlide].classList.add('active');
    };

    const nextSlide = () => showSlide(currentSlide + 1);
    const prevSlide = () => showSlide(currentSlide - 1);

    const startSlider = () => {
        slideInterval = setInterval(nextSlide, 6000); // Change image every 6 seconds
    };

    const resetSlider = () => {
        clearInterval(slideInterval);
        startSlider();
    };

    if (slides.length > 0) {
        nextBtn.addEventListener('click', () => {
            nextSlide();
            resetSlider();
        });

        prevBtn.addEventListener('click', () => {
            prevSlide();
            resetSlider();
        });

        dots.forEach((dot, index) => {
            dot.addEventListener('click', () => {
                showSlide(index);
                resetSlider();
            });
        });

        startSlider();
    }

});
