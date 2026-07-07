/* =============================================
   A.J.P School Website - JavaScript
   ============================================= */

document.addEventListener('DOMContentLoaded', () => {

    // ==========================================
    // 1. TOP BAR CLOSE
    // ==========================================
    const topBar = document.querySelector('.top-bar');
    const topBarClose = document.querySelector('.top-bar-close');
    if (topBarClose && topBar) {
        topBarClose.addEventListener('click', () => {
            topBar.classList.add('hidden');
        });
    }

    // ==========================================
    // 2. MOBILE NAV TOGGLE
    // ==========================================
    const navToggle = document.querySelector('.nav-toggle');
    const navLinks = document.querySelector('.nav-links');
    if (navToggle && navLinks) {
        navToggle.addEventListener('click', () => {
            navLinks.classList.toggle('active');
            navToggle.classList.toggle('active');
        });
        // Close menu when a link is clicked
        navLinks.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                navLinks.classList.remove('active');
                navToggle.classList.remove('active');
            });
        });
    }

    // ==========================================
    // 3. NAVBAR SCROLL EFFECT
    // ==========================================
    const navbar = document.querySelector('.navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // ==========================================
    // 4. SMOOTH SCROLL FOR ANCHOR LINKS
    // ==========================================
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                const offset = 80;
                const y = target.getBoundingClientRect().top + window.pageYOffset - offset;
                window.scrollTo({ top: y, behavior: 'smooth' });
            }
        });
    });

    // ==========================================
    // 5. SCROLL REVEAL ANIMATIONS
    // ==========================================
    const fadeElements = document.querySelectorAll('.fade-in');
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    fadeElements.forEach(el => observer.observe(el));

    // ==========================================
    // 6. GALLERY IMAGE SLIDER
    // ==========================================
    const slides = document.querySelectorAll('.slide');
    const galleryPrev = document.querySelector('.gallery-prev');
    const galleryNext = document.querySelector('.gallery-next');
    const dotsContainer = document.getElementById('slider-dots');
    let galleryIndex = 0;
    let autoSlideTimer;

    // Create dots
    if (dotsContainer && slides.length > 0) {
        slides.forEach((_, i) => {
            const dot = document.createElement('button');
            dot.classList.add('slider-dot');
            if (i === 0) dot.classList.add('active');
            dot.setAttribute('aria-label', `Slide ${i + 1}`);
            dot.addEventListener('click', () => goToSlide(i));
            dotsContainer.appendChild(dot);
        });
    }

    function goToSlide(index) {
        if (slides.length === 0) return;
        slides[galleryIndex].classList.remove('active');
        const dots = document.querySelectorAll('.slider-dot');
        if (dots[galleryIndex]) dots[galleryIndex].classList.remove('active');
        galleryIndex = index;
        if (galleryIndex >= slides.length) galleryIndex = 0;
        if (galleryIndex < 0) galleryIndex = slides.length - 1;
        slides[galleryIndex].classList.add('active');
        if (dots[galleryIndex]) dots[galleryIndex].classList.add('active');
        resetAutoSlide();
    }

    if (galleryNext) {
        galleryNext.addEventListener('click', () => goToSlide(galleryIndex + 1));
    }
    if (galleryPrev) {
        galleryPrev.addEventListener('click', () => goToSlide(galleryIndex - 1));
    }

    function resetAutoSlide() {
        clearInterval(autoSlideTimer);
        autoSlideTimer = setInterval(() => goToSlide(galleryIndex + 1), 3000);
    }

    if (slides.length > 0) {
        autoSlideTimer = setInterval(() => goToSlide(galleryIndex + 1), 3000);
    }

    // ==========================================
    // 7. GALLERY LIGHTBOX
    // ==========================================
    const lightbox = document.querySelector('.lightbox');
    const lightboxImg = lightbox?.querySelector('img');
    const lightboxClose = lightbox?.querySelector('.lightbox-close');
    const galleryItems = document.querySelectorAll('.gallery-item');

    galleryItems.forEach(item => {
        item.addEventListener('click', () => {
            const img = item.querySelector('img');
            if (img && lightbox && lightboxImg) {
                lightboxImg.src = img.src;
                lightbox.classList.add('active');
                document.body.style.overflow = 'hidden';
            }
        });
    });

    if (lightboxClose) {
        lightboxClose.addEventListener('click', () => {
            lightbox.classList.remove('active');
            document.body.style.overflow = '';
        });
    }

    if (lightbox) {
        lightbox.addEventListener('click', (e) => {
            if (e.target === lightbox) {
                lightbox.classList.remove('active');
                document.body.style.overflow = '';
            }
        });
    }

    // ==========================================
    // 8. ENQUIRY FORM - GOOGLE SCRIPT SUBMISSION
    // ==========================================
    const enquiryForm = document.getElementById('enquiry-form');
    if (enquiryForm) {
        enquiryForm.addEventListener('submit', (e) => {
            e.preventDefault();

            // Simple validation
            let isValid = true;
            const requiredFields = enquiryForm.querySelectorAll('[required]');
            requiredFields.forEach(field => {
                if (!field.value.trim()) {
                    field.style.borderColor = '#C62828';
                    isValid = false;
                } else {
                    field.style.borderColor = '';
                }
            });

            if (isValid) {
                const btn = enquiryForm.querySelector('.btn-submit');
                const originalText = btn.textContent;
                btn.textContent = 'Submitting...';
                btn.disabled = true;

                const formData = new FormData(enquiryForm);

                fetch(enquiryForm.action, {
                    method: 'POST',
                    body: formData
                })
                .then(response => {
                    btn.textContent = '✓ Submitted Successfully!';
                    btn.style.background = '#2E7D32';
                    setTimeout(() => {
                        btn.textContent = originalText;
                        btn.style.background = '';
                        btn.disabled = false;
                        enquiryForm.reset();
                    }, 3000);
                })
                .catch(error => {
                    btn.textContent = '✗ Error! Try Again';
                    btn.style.background = '#C62828';
                    setTimeout(() => {
                        btn.textContent = originalText;
                        btn.style.background = '';
                        btn.disabled = false;
                    }, 3000);
                });
            }
        });
    }

    // ==========================================
    // 9. BACK TO TOP BUTTON
    // ==========================================
    const backToTop = document.querySelector('.back-to-top');
    if (backToTop) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 500) {
                backToTop.classList.add('visible');
            } else {
                backToTop.classList.remove('visible');
            }
        });

        backToTop.addEventListener('click', () => {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }

    // ==========================================
    // 10. COUNTER ANIMATION
    // ==========================================
    function animateCounter(el) {
        const target = parseInt(el.getAttribute('data-target'));
        const suffix = el.getAttribute('data-suffix') || '';
        const duration = 2000;
        const step = target / (duration / 16);
        let current = 0;

        const timer = setInterval(() => {
            current += step;
            if (current >= target) {
                el.textContent = target + suffix;
                clearInterval(timer);
            } else {
                el.textContent = Math.floor(current) + suffix;
            }
        }, 16);
    }

    const counters = document.querySelectorAll('.stat-number');
    const counterObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateCounter(entry.target);
                counterObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });

    counters.forEach(counter => counterObserver.observe(counter));

    // ==========================================
    // 11. ACTIVE NAV LINK HIGHLIGHTING
    // ==========================================
    const sections = document.querySelectorAll('section[id]');
    window.addEventListener('scroll', () => {
        let current = '';
        sections.forEach(section => {
            const top = section.offsetTop - 100;
            if (window.scrollY >= top) {
                current = section.getAttribute('id');
            }
        });

        document.querySelectorAll('.nav-links a').forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${current}`) {
                link.classList.add('active');
            }
        });
    });
});
