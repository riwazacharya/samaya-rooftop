document.addEventListener('DOMContentLoaded', () => {
    // 1. STICKY NAVBAR & ACTIVE LINK
    const navbar = document.querySelector('.navbar');
    const navLinks = document.querySelectorAll('.nav-link');
    const sections = document.querySelectorAll('section');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }

        // Active Link on Scroll
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (window.scrollY >= (sectionTop - 150)) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href').includes(current)) {
                link.classList.add('active');
            }
        });
    });

    // 2. MOBILE MENU TOGGLE
    const mobileToggle = document.querySelector('.mobile-toggle');
    const mobileMenu = document.querySelector('.nav-links');

    mobileToggle.addEventListener('click', () => {
        mobileMenu.classList.toggle('active');
        // Simple animation for the hamburger menu
        const spans = mobileToggle.querySelectorAll('span');
        spans[0].style.transform = mobileMenu.classList.contains('active') ? 'rotate(45deg) translate(5px, 5px)' : 'none';
        spans[1].style.opacity = mobileMenu.classList.contains('active') ? '0' : '1';
        spans[2].style.transform = mobileMenu.classList.contains('active') ? 'rotate(-45deg) translate(5px, -5px)' : 'none';
    });

    // 3. AMBIENT PARTICLES GENERATION
    const particlesContainer = document.querySelector('.particles');
    if (particlesContainer) {
        for (let i = 0; i < 30; i++) {
            const particle = document.createElement('div');
            particle.classList.add('particle');
            
            const size = Math.random() * 20 + 5;
            const posX = Math.random() * 100;
            const posY = Math.random() * 100;
            const delay = Math.random() * 10;
            const duration = Math.random() * 10 + 10;
            
            particle.style.width = `${size}px`;
            particle.style.height = `${size}px`;
            particle.style.left = `${posX}%`;
            particle.style.top = `${posY}%`;
            particle.style.animationDelay = `${delay}s`;
            particle.style.animationDuration = `${duration}s`;
            
            particlesContainer.appendChild(particle);
        }
    }

    // 4. TESTIMONIAL SLIDER
    const track = document.querySelector('.testimonial-track');
    const items = document.querySelectorAll('.testimonial-item');
    if (track && items.length > 0) {
        let currentIndex = 0;
        
        const nextSlide = () => {
            currentIndex = (currentIndex + 1) % items.length;
            track.style.transform = `translateX(-${currentIndex * 100}%)`;
        };

        setInterval(nextSlide, 5000); // 5 second auto transition
    }

    // 5. LIGHTBOX
    const galleryItems = document.querySelectorAll('.gallery-item');
    const lightbox = document.querySelector('.lightbox');
    const lightboxImg = document.querySelector('.lightbox-img');
    const lightboxClose = document.querySelector('.lightbox-close');

    galleryItems.forEach(item => {
        item.addEventListener('click', () => {
            const imgSrc = item.querySelector('img').src;
            lightboxImg.src = imgSrc;
            lightbox.style.display = 'flex';
            document.body.style.overflow = 'hidden'; // Stop scrolling
        });
    });

    if (lightboxClose) {
        lightboxClose.addEventListener('click', () => {
            lightbox.style.display = 'none';
            document.body.style.overflow = 'auto'; // Resume scrolling
        });
    }

    lightbox.addEventListener('click', (e) => {
        if (e.target === lightbox) {
            lightbox.style.display = 'none';
            document.body.style.overflow = 'auto';
        }
    });

    // 6. SCROLL REVEAL ANIMATION
    const reveal = () => {
        const reveals = document.querySelectorAll('.reveal');
        for (let i = 0; i < reveals.length; i++) {
            const windowHeight = window.innerHeight;
            const elementTop = reveals[i].getBoundingClientRect().top;
            const elementVisible = 150;
            if (elementTop < windowHeight - elementVisible) {
                reveals[i].classList.add('active');
            }
        }
    };

    window.addEventListener('scroll', reveal);
    reveal(); // Run once on load

    // 7. RESERVATION FORM HANDLING
    const resForm = document.getElementById('reservation-form');
    if (resForm) {
        resForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const btn = resForm.querySelector('button');
            const originalText = btn.innerText;
            
            btn.innerText = 'Confirming...';
            btn.style.opacity = '0.7';
            
            setTimeout(() => {
                alert('Thank you! Your luxury rooftop experience at Samaya is confirmed. We will contact you shortly.');
                resForm.reset();
                btn.innerText = originalText;
                btn.style.opacity = '1';
            }, 2000);
        });
    }

    // 8. PARALLAX EFFECT FOR HERO & EXPERIENCE
    window.addEventListener('scroll', () => {
        const scrolled = window.scrollY;
        const hero = document.querySelector('.hero');
        const experience = document.querySelector('.experience');
        
        if (hero) {
            hero.style.backgroundPositionY = -(scrolled * 0.3) + 'px';
        }
        
        if (experience) {
            const expTop = experience.offsetTop;
            if (scrolled > expTop - window.innerHeight) {
                experience.style.backgroundPositionY = -((scrolled - expTop) * 0.3) + 'px';
            }
        }
    });

    // 9. MOUSE MOVE SUBTLE HERO MOVEMENT
    const hero = document.querySelector('.hero');
    if (hero) {
        hero.addEventListener('mousemove', (e) => {
            const { clientX, clientY } = e;
            const moveX = (clientX - window.innerWidth / 2) * 0.01;
            const moveY = (clientY - window.innerHeight / 2) * 0.01;
            const heroContent = document.querySelector('.hero-content');
            if (heroContent) {
                heroContent.style.transform = `translate(${moveX}px, ${moveY}px)`;
            }
        });
    }
});
