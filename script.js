document.addEventListener('DOMContentLoaded', () => {

    // --- Theme Switcher ---
    const themeToggleBtn = document.getElementById('theme-toggle-btn');
    const themeDropdown = document.getElementById('theme-dropdown');
    const lightThemeBtn = document.getElementById('light-theme-btn');
    const normalThemeBtn = document.getElementById('normal-theme-btn');
    const darkThemeBtn = document.getElementById('dark-theme-btn');
    const body = document.body;

    themeToggleBtn.addEventListener('click', (event) => {
        event.stopPropagation(); // Prevent the window click event from firing
        themeDropdown.classList.toggle('show');
    });

    const setTheme = (theme) => {
        body.className = theme;
        themeDropdown.classList.remove('show');
    };

    lightThemeBtn.addEventListener('click', (e) => {
        e.preventDefault();
        body.className = 'light-theme';
        themeDropdown.classList.remove('show');
    });

    normalThemeBtn.addEventListener('click', (e) => {
        e.preventDefault();
        body.className = '';
        themeDropdown.classList.remove('show');
    });

    darkThemeBtn.addEventListener('click', (e) => {
        e.preventDefault();
        body.className = 'dark-theme';
        themeDropdown.classList.remove('show');
    });

    window.addEventListener('click', (event) => {
        if (!event.target.matches('#theme-toggle-btn')) {
            if (themeDropdown.classList.contains('show')) {
                themeDropdown.classList.remove('show');
            }
        }
    });

    // --- Responsive Hamburger Menu ---
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');

    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('mobile-active');
    });

    document.querySelectorAll('.nav-link').forEach(n => n.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navMenu.classList.remove('mobile-active');
    }));

    // --- Header Scroll Effect ---
    const header = document.querySelector('header');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    // --- Scroll Animations ---
    const sections = document.querySelectorAll('.content-section');

    const observerOptions = {
        root: null, // relative to the viewport
        rootMargin: '0px',
        threshold: 0.1 // 10% of the item is visible
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target); // Stop observing once it's visible
            }
        });
    }, observerOptions);

    sections.forEach(section => {
        observer.observe(section);
    });

    // --- Hero Slider ---
    const slides = document.querySelectorAll('.hero-slider .slide');
    let currentSlide = 0;
    let slideInterval;

    function goToSlide(slideIndex) {
        slides[currentSlide].classList.remove('active');
        currentSlide = slideIndex;
        slides[currentSlide].classList.add('active');
        // If you add manual controls like arrows later, you'll want to reset the interval.
        // For now, it's only called by nextSlide().
        // resetInterval(); 
    }

    function nextSlide() {
        let newSlide = (currentSlide + 1) % slides.length;
        goToSlide(newSlide);
    }

    function resetInterval() {
        clearInterval(slideInterval);
        slideInterval = setInterval(nextSlide, 5000);
    }

    // Start the slider
    resetInterval();

});