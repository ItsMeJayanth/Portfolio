document.addEventListener('DOMContentLoaded', () => {
    // Smooth scrolling
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            document.querySelector(this.getAttribute('href')).scrollIntoView({
                behavior: 'smooth'
            });
        });
    });

    // Glitch effect on name hover
    const nameElement = document.querySelector('.name');
    if (nameElement) {
        nameElement.addEventListener('mouseover', () => {
            nameElement.classList.add('active');
        });
        nameElement.addEventListener('mouseout', () => {
            nameElement.classList.remove('active');
        });
    }

    // Scroll reveal animation (simple version)
    const observerOptions = {
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, observerOptions);

    document.querySelectorAll('.section').forEach(section => {
        section.style.opacity = '0';
        section.style.transform = 'translateY(20px)';
        section.style.transition = 'opacity 0.6s ease-out, transform 0.6s ease-out';
        observer.observe(section);
    });

    document.head.insertAdjacentHTML('beforeend', `<style>
        .section.visible {
            opacity: 1 !important;
            transform: translateY(0) !important;
        }
    </style>`);

    // Typed.js Animation
    const typedDescription = document.querySelector('.role-text');
    if (typedDescription) {
        new Typed('.role-text', {
            strings: ['Front End Developer', 'Web Developer'],
            typeSpeed: 50,
            backSpeed: 50,
            startDelay: 0,
            backDelay: 1000,
            loop: true
        });
    }


    // Mobile Navigation Toggle
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');
    const navLinksItems = document.querySelectorAll('.nav-links li');

    if (hamburger && navLinks) {
        hamburger.addEventListener('click', () => {
            navLinks.classList.toggle('nav-active');

            // Hamburger Animation class toggle (for potential future CSS)
            hamburger.classList.toggle('toggle');
        });

        // Close menu when link is clicked
        navLinksItems.forEach(link => {
            link.addEventListener('click', () => {
                navLinks.classList.remove('nav-active');
                hamburger.classList.remove('toggle');
            });
        });
    }
});
