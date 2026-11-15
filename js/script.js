// ===================================
// MOBILE MENU TOGGLE
// ===================================
let navHeightFrame;
function setNavbarHeight() {
    if (navHeightFrame) cancelAnimationFrame(navHeightFrame);
    navHeightFrame = requestAnimationFrame(() => {
        const navbar = document.querySelector('.navbar');
        if (!navbar) return;
        document.documentElement.style.setProperty('--navbar-height', navbar.offsetHeight + 'px');
    });
}

setNavbarHeight();
window.addEventListener('resize', setNavbarHeight);
window.addEventListener('load', setNavbarHeight);
if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(setNavbarHeight);
}
if (window.ResizeObserver) {
    const navbar = document.querySelector('.navbar');
    if (navbar) new ResizeObserver(setNavbarHeight).observe(navbar);
}

document.querySelectorAll('i[class*="fa-"]').forEach((icon) => {
    icon.setAttribute('aria-hidden', 'true');
});

document.addEventListener('DOMContentLoaded', function () {
    setNavbarHeight();
    const mobileToggle = document.querySelector('.mobile-toggle');
    const mobileMenu = document.querySelector('.mobile-menu');
    const mobileClose = document.querySelector('.mobile-close');
    const mobileLinks = document.querySelectorAll('.mobile-menu a');

    if (!mobileToggle || !mobileMenu || !mobileClose) return;

    function menuItems() {
        return [mobileClose, ...mobileLinks];
    }

    function openMenu() {
        mobileMenu.classList.add('active');
        mobileMenu.removeAttribute('inert');
        mobileToggle.setAttribute('aria-expanded', 'true');
        mobileToggle.setAttribute('aria-label', 'Close menu');
        document.body.style.overflow = 'hidden';
        mobileClose.focus();
    }

    function closeMenu(returnFocus) {
        mobileMenu.classList.remove('active');
        mobileMenu.setAttribute('inert', '');
        mobileToggle.setAttribute('aria-expanded', 'false');
        mobileToggle.setAttribute('aria-label', 'Open menu');
        document.body.style.overflow = '';
        if (returnFocus) mobileToggle.focus();
    }

    mobileToggle.addEventListener('click', function () {
        if (mobileMenu.classList.contains('active')) {
            closeMenu(true);
        } else {
            openMenu();
        }
    });

    mobileClose.addEventListener('click', function () {
        closeMenu(true);
    });

    mobileLinks.forEach(link => {
        link.addEventListener('click', function () {
            closeMenu(false);
        });
    });

    mobileMenu.addEventListener('click', function (e) {
        if (e.target === mobileMenu) closeMenu(true);
    });

    document.addEventListener('keydown', function (e) {
        if (!mobileMenu.classList.contains('active')) return;
        if (e.key === 'Escape') {
            e.preventDefault();
            closeMenu(true);
            return;
        }
        if (e.key !== 'Tab') return;
        const items = menuItems();
        const first = items[0];
        const last = items[items.length - 1];
        if (e.shiftKey && document.activeElement === first) {
            e.preventDefault();
            last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
            e.preventDefault();
            first.focus();
        }
    });
});

// ===================================
// NAVBAR SCROLL EFFECT
// ===================================
window.addEventListener('scroll', function () {
    const navbar = document.querySelector('.navbar');
    
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// ===================================
// SMOOTH SCROLL FOR ANCHOR LINKS
// ===================================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        
        // Only prevent default for links that point to elements on the page
        if (href !== '#' && document.querySelector(href)) {
            e.preventDefault();
            
            const target = document.querySelector(href);
            const navbarHeight = document.querySelector('.navbar').offsetHeight;
            const targetPosition = target.getBoundingClientRect().top + window.pageYOffset - navbarHeight;
            
            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            });
            if (this.classList.contains('skip-link')) target.focus();
        }
    });
});

// ===================================
// FADE-IN ANIMATION ON SCROLL
// ===================================
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe elements for fade-in animation
document.addEventListener('DOMContentLoaded', function() {
    const animateElements = document.querySelectorAll('.service-card, .area-card, .why-item');
    
    animateElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
});

// ===================================
// FORM VALIDATION & HANDLING
// ===================================
const contactForm = document.querySelector('.contact-form');

if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
        // Basic validation is handled by HTML5 required attributes
        // Additional validation can be added here if needed
        
        // Show loading state
        const submitBtn = this.querySelector('button[type="submit"]');
        const originalText = submitBtn.innerHTML;
        submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
        submitBtn.disabled = true;
        
        // Formspree will handle the actual submission
        // Reset button after a delay (in case of error)
        setTimeout(function() {
            submitBtn.innerHTML = originalText;
            submitBtn.disabled = false;
        }, 3000);
    });
}
