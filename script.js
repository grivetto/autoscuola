// ============================================
// MULTILINGUAL SUPPORT (IT, EN, ES, TH)
// ============================================

const AUTOSCUOLA_LANG_META = {
  it: {
    code: 'IT',
    flag: 'https://flagcdn.com/w40/it.png',
    alt: 'Italiano',
    title: 'Switch to English',
    next: 'en'
  },
  en: {
    code: 'EN',
    flag: 'https://flagcdn.com/w40/gb.png',
    alt: 'English',
    title: 'Cambiar a Español',
    next: 'es'
  },
  es: {
    code: 'ES',
    flag: 'https://flagcdn.com/w40/es.png',
    alt: 'Español',
    title: 'เปลี่ยนเป็นภาษาไทย',
    next: 'th'
  },
  th: {
    code: 'TH',
    flag: 'https://flagcdn.com/w40/th.png',
    alt: 'ภาษาไทย',
    title: 'Passa a Italiano',
    next: 'it'
  }
};

const AUTOSCUOLA_TRANSLATIONS = {
  it: {
    nav_courses: "Corsi",
    nav_why: "Perché Noi",
    nav_instructors: "Istruttori",
    nav_reviews: "Recensioni",
    nav_pricing: "Prezzi",
    nav_book: "Prenota Lezione Gratuita",
    hero_badge: "🏆 30 Anni di Esperienza - Autoscuola Guido Benissimo",
    hero_title: "Impara a Guidare con Sicurezza",
    hero_sub: "Istruzione professionale alla guida con istruttori esperti e pazienti. Ottieni la patente più velocemente con i nostri metodi di insegnamento comprovati e veicoli moderni.",
    hero_cta1: "Prenota Lezione di Prova Gratuita",
    hero_cta2: "Scopri i Nostri Corsi",
    stat_exp: "Anni di Esperienza",
    stat_students: "Studenti Formati",
    stat_pass: "Promossi al Primo Tentativo",
    courses_title: "I Nostri Corsi di Guida",
    courses_sub: "Scegli il corso perfetto per le tue esigenze. Tutti i corsi includono formazione teorica e pratica.",
    why_title: "Perché Scegliere la Nostra Autoscuola",
    instructors_title: "I Nostri Istruttori Esperti",
    reviews_title: "Cosa Dicono i Nostri Studenti",
    pricing_title: "Prezzi Trasparenti",
    contact_title: "Inizia il Tuo Viaggio Oggi"
  },
  en: {
    nav_courses: "Courses",
    nav_why: "Why Us",
    nav_instructors: "Instructors",
    nav_reviews: "Reviews",
    nav_pricing: "Pricing",
    nav_book: "Book Free Trial",
    hero_badge: "🏆 30 Years of Experience - Guido Benissimo Driving School",
    hero_title: "Learn to Drive with Confidence",
    hero_sub: "Professional driving education with patient, certified instructors. Get your driving license faster with modern cars and proven methods.",
    hero_cta1: "Book Free Trial Lesson",
    hero_cta2: "Explore Our Courses",
    stat_exp: "Years of Experience",
    stat_students: "Trained Students",
    stat_pass: "First-Time Pass Rate",
    courses_title: "Our Driving Courses",
    courses_sub: "Choose the perfect course for your needs. All courses include theoretical and practical training.",
    why_title: "Why Choose Our Driving School",
    instructors_title: "Our Expert Instructors",
    reviews_title: "What Our Students Say",
    pricing_title: "Transparent Pricing",
    contact_title: "Start Your Journey Today"
  },
  es: {
    nav_courses: "Cursos",
    nav_why: "Por Qué Nosotros",
    nav_instructors: "Profesores",
    nav_reviews: "Reseñas",
    nav_pricing: "Precios",
    nav_book: "Reservar Clase Gratis",
    hero_badge: "🏆 30 Años de Experiencia - Autoescuela Guido Benissimo",
    hero_title: "Aprende a Conducir con Seguridad",
    hero_sub: "Formación profesional al volante con profesores pacientes y certificados. Consigue tu carné más rápido con vehículos modernos y métodos de éxito garantizado.",
    hero_cta1: "Reservar Clase de Prueba Gratuita",
    hero_cta2: "Descubrir Nuestros Cursos",
    stat_exp: "Años de Experiencia",
    stat_students: "Alumnos Formados",
    stat_pass: "Aprobados a la Primera",
    courses_title: "Nuestros Cursos de Conducción",
    courses_sub: "Elige el curso ideal según tus necesidades. Todos incluyen formación teórica y práctica intensiva.",
    why_title: "Por Qué Elegir Nuestra Autoescuela",
    instructors_title: "Nuestros Profesores Expertos",
    reviews_title: "Lo Que Dicen Nuestros Alumnos",
    pricing_title: "Precios Claros y Transparentes",
    contact_title: "Comienza Tu Aventura Hoy"
  },
  th: {
    nav_courses: "หลักสูตร",
    nav_why: "ทำไมต้องเรา",
    nav_instructors: "ครูฝึก",
    nav_reviews: "รีวิว",
    nav_pricing: "ราคา",
    nav_book: "จองทดลองเรียนฟรี",
    hero_badge: "🏆 ประสบการณ์กว่า 30 ปี - โรงเรียนสอนขับรถ Guido Benissimo",
    hero_title: "เรียนขับรถอย่างมั่นใจและปลอดภัย",
    hero_sub: "การสอนขับรถระดับมืออาชีพโดยครูฝึกที่ใจเย็นและได้รับใบรับรอง สอบผ่านใบขับขี่ได้รวดเร็วยิ่งขึ้นด้วยยานพาหนะทันสมัยและหลักสูตรที่พิสูจน์แล้ว",
    hero_cta1: "จองบทเรียนทดลองฟรี",
    hero_cta2: "สำรวจหลักสูตรของเรา",
    stat_exp: "ปีแห่งประสบการณ์",
    stat_students: "นักเรียนที่ผ่านการอบรม",
    stat_pass: "สอบผ่านตั้งแต่ครั้งแรก",
    courses_title: "หลักสูตรการสอนขับรถของเรา",
    courses_sub: "เลือกหลักสูตรที่ตรงกับความต้องการของคุณ ทุกหลักสูตรครอบคลุมทั้งภาคทฤษฎีและการปฏิบัติ",
    why_title: "ทำไมถึงควรเลือกโรงเรียนของเรา",
    instructors_title: "ครูฝึกผู้เชี่ยวชาญของเรา",
    reviews_title: "เสียงตอบรับจากนักเรียนของเรา",
    pricing_title: "ราคาชัดเจน โปร่งใส",
    contact_title: "เริ่มต้นการเดินทางของคุณวันนี้"
  }
};

function getCurrentAutoscuolaLanguage() {
  try {
    if (typeof window !== 'undefined') {
      const params = new URLSearchParams(window.location.search);
      const urlLang = params.get('lang')?.toLowerCase();
      if (urlLang && AUTOSCUOLA_LANG_META[urlLang]) return urlLang;
    }
    const saved = localStorage.getItem('autoscuola_lang');
    if (saved && AUTOSCUOLA_LANG_META[saved]) return saved;
  } catch(e) {}
  return 'it';
}

function applyAutoscuolaLanguage(lang) {
  if (!AUTOSCUOLA_LANG_META[lang]) lang = 'it';
  try {
    localStorage.setItem('autoscuola_lang', lang);
  } catch(e) {}
  document.documentElement.lang = lang;

  const meta = AUTOSCUOLA_LANG_META[lang];
  const flagEl = document.getElementById('langFlag');
  const codeEl = document.getElementById('langCode');
  const btnEl = document.getElementById('langToggleBtn');

  if (flagEl) flagEl.src = meta.flag;
  if (codeEl) codeEl.textContent = meta.code;
  if (btnEl) btnEl.title = meta.title;

  const dict = AUTOSCUOLA_TRANSLATIONS[lang] || AUTOSCUOLA_TRANSLATIONS.it;
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (dict[key]) {
      el.textContent = dict[key];
    }
  });
}

function cycleAutoscuolaLanguage() {
  const current = getCurrentAutoscuolaLanguage();
  const next = AUTOSCUOLA_LANG_META[current].next;
  applyAutoscuolaLanguage(next);
}

document.addEventListener('DOMContentLoaded', function() {
  applyAutoscuolaLanguage(getCurrentAutoscuolaLanguage());
  const btn = document.getElementById('langToggleBtn');
  if (btn) {
    btn.addEventListener('click', function(e) {
      e.preventDefault();
      cycleAutoscuolaLanguage();
    });
  }
});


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
