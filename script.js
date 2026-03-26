document.addEventListener('DOMContentLoaded', () => {
    // Scroll Reveal functionality using Intersection Observer
    const revealElements = document.querySelectorAll('.reveal');
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px'
    };

    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                // For hero elements specifically, adding a slight delayed reveal if needed
                if (entry.target.classList.contains('hero-content')) {
                    const children = entry.target.querySelectorAll('.reveal');
                    children.forEach((child, i) => {
                        child.style.transitionDelay = `${i * 0.2}s`;
                        child.classList.add('active');
                    });
                }
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    revealElements.forEach(el => revealObserver.observe(el));

    // Smooth scroll for internal links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });

    // Header styling change on scroll
    const header = document.querySelector('header');
    const updateHeader = () => {
        if (window.scrollY > 80) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    };
    
    window.addEventListener('scroll', updateHeader);
    updateHeader(); // Initial check

    // Refresh hero image opacity for smooth entrance
    const heroImg = document.querySelector('.hero-bg img');
    if (heroImg) {
        if (heroImg.complete) {
            heroImg.style.transition = 'opacity 2s ease-in-out';
            heroImg.style.opacity = '0.8';
        } else {
            heroImg.style.opacity = '0';
            heroImg.onload = () => {
                heroImg.style.transition = 'opacity 2s ease-in-out';
                heroImg.style.opacity = '0.8';
            };
        }
    }

    // Parallax effect on collection cards for a high-end feel
    const collectionCards = document.querySelectorAll('.collection-card');
    window.addEventListener('mousemove', (e) => {
        const mouseX = e.clientX / window.innerWidth - 0.5;
        const mouseY = e.clientY / window.innerHeight - 0.5;
        
        collectionCards.forEach(card => {
            const img = card.querySelector('img');
            const rect = card.getBoundingClientRect();
            // Only apply effect if card is in or near viewport
            if (rect.top < window.innerHeight && rect.bottom > 0) {
                const moveX = mouseX * 20; // 20px max movement
                const moveY = mouseY * 20;
                img.style.transform = `scale(1.1) translate(${moveX}px, ${moveY}px)`;
            }
        });
    });
});
