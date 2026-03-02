// ============================================
// DRIVING SCHOOL - INTERACTIVE FEATURES
// ============================================

// Wait for DOM to be fully loaded
document.addEventListener('DOMContentLoaded', function () {

    // ============================================
    // MOBILE MENU TOGGLE
    // ============================================
    const navbarToggle = document.querySelector('.navbar-toggle');
    const navbarMenu = document.querySelector('.navbar-menu');

    if (navbarToggle && navbarMenu) {
        navbarToggle.addEventListener('click', function () {
            navbarMenu.classList.toggle('active');

            // Animate hamburger icon
            const spans = navbarToggle.querySelectorAll('span');
            if (navbarMenu.classList.contains('active')) {
                spans[0].style.transform = 'rotate(45deg) translateY(8px)';
                spans[1].style.opacity = '0';
                spans[2].style.transform = 'rotate(-45deg) translateY(-8px)';
            } else {
                spans[0].style.transform = 'none';
                spans[1].style.opacity = '1';
                spans[2].style.transform = 'none';
            }
        });

        // Close menu when clicking on a link
        const navLinks = navbarMenu.querySelectorAll('a');
        navLinks.forEach(link => {
            link.addEventListener('click', function () {
                navbarMenu.classList.remove('active');
                const spans = navbarToggle.querySelectorAll('span');
                spans[0].style.transform = 'none';
                spans[1].style.opacity = '1';
                spans[2].style.transform = 'none';
            });
        });
    }

    // ============================================
    // SMOOTH SCROLL FOR NAVIGATION LINKS
    // ============================================
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const href = this.getAttribute('href');

            // Don't prevent default for empty hash or just "#"
            if (href === '#' || href === '') {
                e.preventDefault();
                return;
            }

            const target = document.querySelector(href);
            if (target) {
                e.preventDefault();
                const navbarHeight = document.querySelector('.navbar').offsetHeight;
                const targetPosition = target.offsetTop - navbarHeight - 20;

                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

    // ============================================
    // NAVBAR SCROLL EFFECT
    // ============================================
    const navbar = document.querySelector('.navbar');
    let lastScroll = 0;

    window.addEventListener('scroll', function () {
        const currentScroll = window.pageYOffset;

        // Add shadow when scrolled
        if (currentScroll > 50) {
            navbar.style.boxShadow = '0 4px 6px rgba(0, 0, 0, 0.1)';
        } else {
            navbar.style.boxShadow = '0 1px 2px rgba(0, 0, 0, 0.05)';
        }

        lastScroll = currentScroll;
    });

    // ============================================
    // SCROLL REVEAL ANIMATIONS
    // ============================================
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function (entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('revealed');
                // Optional: stop observing after reveal
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Observe all elements with scroll-reveal class
    document.querySelectorAll('.scroll-reveal').forEach(element => {
        observer.observe(element);
    });

    // ============================================
    // FORM VALIDATION & SUBMISSION
    // ============================================
    const contactForm = document.getElementById('contact-form');

    if (contactForm) {
        contactForm.addEventListener('submit', function (e) {
            e.preventDefault();

            // Get form values
            const name = document.getElementById('name').value.trim();
            const email = document.getElementById('email').value.trim();
            const phone = document.getElementById('phone').value.trim();
            const course = document.getElementById('course').value;
            const message = document.getElementById('message').value.trim();

            // Validazione base
            if (!name || !email || !phone || !course) {
                showNotification('Per favore compila tutti i campi obbligatori.', 'error');
                return;
            }

            // Validazione email
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(email)) {
                showNotification('Per favore inserisci un indirizzo email valido.', 'error');
                return;
            }

            // Validazione telefono (base)
            const phoneRegex = /^[\d\s\-\+\(\)]+$/;
            if (!phoneRegex.test(phone)) {
                showNotification('Per favore inserisci un numero di telefono valido.', 'error');
                return;
            }

            // Simula invio form
            const submitButton = contactForm.querySelector('button[type="submit"]');
            const originalText = submitButton.textContent;
            submitButton.textContent = 'Invio in corso...';
            submitButton.disabled = true;

            // Simula chiamata API
            setTimeout(function () {
                showNotification('Grazie! Ti contatteremo entro 24 ore per programmare la tua lezione di prova gratuita.', 'success');
                contactForm.reset();
                submitButton.textContent = originalText;
                submitButton.disabled = false;
            }, 1500);
        });
    }

    // ============================================
    // NOTIFICATION SYSTEM
    // ============================================
    function showNotification(message, type = 'success') {
        // Remove existing notifications
        const existingNotification = document.querySelector('.notification');
        if (existingNotification) {
            existingNotification.remove();
        }

        // Create notification element
        const notification = document.createElement('div');
        notification.className = 'notification';
        notification.style.cssText = `
      position: fixed;
      top: 100px;
      right: 20px;
      background: ${type === 'success' ? '#10B981' : '#EF4444'};
      color: white;
      padding: 1rem 1.5rem;
      border-radius: 0.5rem;
      box-shadow: 0 10px 15px rgba(0, 0, 0, 0.1);
      z-index: 9999;
      max-width: 400px;
      animation: slideInRight 0.3s ease-out;
      font-family: var(--font-body);
    `;
        notification.textContent = message;

        // Add animation
        const style = document.createElement('style');
        style.textContent = `
      @keyframes slideInRight {
        from {
          transform: translateX(400px);
          opacity: 0;
        }
        to {
          transform: translateX(0);
          opacity: 1;
        }
      }
      @keyframes slideOutRight {
        from {
          transform: translateX(0);
          opacity: 1;
        }
        to {
          transform: translateX(400px);
          opacity: 0;
        }
      }
    `;
        document.head.appendChild(style);

        document.body.appendChild(notification);

        // Auto remove after 5 seconds
        setTimeout(function () {
            notification.style.animation = 'slideOutRight 0.3s ease-out';
            setTimeout(function () {
                notification.remove();
            }, 300);
        }, 5000);
    }

    // ============================================
    // PRICING CARD HOVER EFFECTS
    // ============================================
    const pricingCards = document.querySelectorAll('.pricing-card');
    pricingCards.forEach(card => {
        card.addEventListener('mouseenter', function () {
            if (!this.classList.contains('featured')) {
                this.style.transform = 'translateY(-8px)';
            }
        });

        card.addEventListener('mouseleave', function () {
            if (!this.classList.contains('featured')) {
                this.style.transform = 'translateY(0)';
            }
        });
    });

    // ============================================
    // COURSE CARD INTERACTIONS
    // ============================================
    const courseCards = document.querySelectorAll('#courses .card');
    courseCards.forEach(card => {
        const button = card.querySelector('.btn');

        card.addEventListener('click', function (e) {
            // Don't trigger if clicking the button directly
            if (e.target !== button && !button.contains(e.target)) {
                button.click();
            }
        });
    });

    // ============================================
    // DYNAMIC YEAR IN FOOTER
    // ============================================
    const footerText = document.querySelector('.footer-bottom p');
    if (footerText) {
        const currentYear = new Date().getFullYear();
        footerText.innerHTML = footerText.innerHTML.replace('2026', currentYear);
    }

    // ============================================
    // PERFORMANCE: LAZY LOAD IMAGES (if any added later)
    // ============================================
    if ('IntersectionObserver' in window) {
        const imageObserver = new IntersectionObserver(function (entries, observer) {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    if (img.dataset.src) {
                        img.src = img.dataset.src;
                        img.removeAttribute('data-src');
                        imageObserver.unobserve(img);
                    }
                }
            });
        });

        document.querySelectorAll('img[data-src]').forEach(img => {
            imageObserver.observe(img);
        });
    }

    // ============================================
    // ACCESSIBILITY: KEYBOARD NAVIGATION
    // ============================================
    document.addEventListener('keydown', function (e) {
        // ESC key closes mobile menu
        if (e.key === 'Escape' && navbarMenu.classList.contains('active')) {
            navbarMenu.classList.remove('active');
            const spans = navbarToggle.querySelectorAll('span');
            spans[0].style.transform = 'none';
            spans[1].style.opacity = '1';
            spans[2].style.transform = 'none';
        }
    });

    // ============================================
    // CONSOLE MESSAGE (Optional - can be removed)
    // ============================================
    console.log('%c🐝 Autoscuola Guido Benissimo', 'font-size: 20px; font-weight: bold; color: #F59E0B;');
    console.log('%cBenvenuto! Prova a digitare "ape" sulla tastiera per una piccola sorpresa...', 'font-size: 14px; color: #475569;');

    // ============================================
    // 🐝 EASTER EGG: TYPE "ape" 
    // ============================================
    let pressedKeys = "";
    const secretCode = "ape";

    window.addEventListener("keydown", (e) => {
        pressedKeys += e.key.toLowerCase();

        // Mantieni solo la lunghezza del codice segreto
        if (pressedKeys.length > secretCode.length) {
            pressedKeys = pressedKeys.substring(pressedKeys.length - secretCode.length);
        }

        if (pressedKeys === secretCode) {
            triggerEasterEgg();
            pressedKeys = ""; // reset
        }
    });

    function triggerEasterEgg() {
        showNotification('Hai trovato il segreto! Bzzzz...', 'success');

        const bee = document.createElement('div');
        bee.innerHTML = '🐝';
        bee.style.cssText = `
            position: fixed;
            font-size: 5rem;
            z-index: 10000;
            top: 50%;
            left: -100px;
            transform: translateY(-50%);
            animation: flyAcross 4s cubic-bezier(0.25, 0.1, 0.25, 1) forwards;
            pointer-events: none;
            filter: drop-shadow(0 10px 8px rgba(0,0,0,0.3));
        `;

        const style = document.createElement('style');
        style.textContent = `
            @keyframes flyAcross {
                0% { left: -100px; transform: translateY(-50%) rotate(10deg); }
                25% { transform: translateY(calc(-50% - 50px)) rotate(-10deg); }
                50% { transform: translateY(calc(-50% + 50px)) rotate(10deg); }
                75% { transform: translateY(calc(-50% - 30px)) rotate(-5deg); }
                100% { left: 110vw; transform: translateY(-50%) rotate(0deg); }
            }
        `;

        document.head.appendChild(style);
        document.body.appendChild(bee);

        // Pulizia
        setTimeout(() => {
            bee.remove();
            style.remove();
        }, 4500);
    }

});

// ============================================
// UTILITY FUNCTIONS
// ============================================

// Debounce function for performance
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Check if element is in viewport
function isInViewport(element) {
    const rect = element.getBoundingClientRect();
    return (
        rect.top >= 0 &&
        rect.left >= 0 &&
        rect.bottom <= (window.innerHeight || document.documentElement.clientHeight) &&
        rect.right <= (window.innerWidth || document.documentElement.clientWidth)
    );
}
