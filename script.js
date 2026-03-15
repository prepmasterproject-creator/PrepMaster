/* ============================================
   PROGRESS BAR
   ============================================ */

function updateProgressBar() {
    const progressBar = document.querySelector('.progress-bar');
    const windowHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const scrolled = (window.scrollY / windowHeight) * 100;
    progressBar.style.width = scrolled + '%';
}

window.addEventListener('scroll', updateProgressBar);

/* ============================================
   SCROLL REVEAL ANIMATIONS (INTERSECTION OBSERVER)
   ============================================ */

const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('active');
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Observe all sections
document.addEventListener('DOMContentLoaded', () => {
    const sections = document.querySelectorAll('.content-section');
    sections.forEach(section => {
        observer.observe(section);
    });
});



/* ============================================
   SMOOTH ANCHOR SCROLLING
   ============================================ */

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const href = this.getAttribute('href');
        
        if (href === '#') return;

        const target = document.querySelector(href);
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

/* ============================================
   PAGE LOAD ANIMATION
   ============================================ */

window.addEventListener('load', () => {
    document.body.classList.add('loaded');
});

/* ============================================
   MOBILE MENU & RESPONSIVE BEHAVIOR
   ============================================ */

function handleResponsive() {
    const toc = document.querySelector('.table-of-contents');
    
    if (window.innerWidth <= 768 && toc) {
        toc.style.position = 'static';
    }
}

window.addEventListener('resize', handleResponsive);
handleResponsive();

/* ============================================
   DEBOUNCE FOR PERFORMANCE
   ============================================ */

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

/* ============================================
   OPTIMIZED SCROLL LISTENER
   ============================================ */

const optimizedScroll = debounce(() => {
    updateProgressBar();
}, 10);

window.addEventListener('scroll', optimizedScroll, { passive: true });

/* ============================================
   READING TIME CALCULATION (OPTIONAL)
   ============================================ */

function calculateReadingTime() {
    const text = document.querySelector('.legal-content').innerText;
    const wordsPerMinute = 200;
    const wordCount = text.trim().split(/\s+/).length;
    const readingTime = Math.ceil(wordCount / wordsPerMinute);
    
    return readingTime;
}

/* ============================================
   ACCESSIBILITY ENHANCEMENTS
   ============================================ */

// Add focus styles for keyboard navigation
document.addEventListener('keydown', (e) => {
    if (e.key === 'Tab') {
        document.body.classList.add('keyboard-focus');
    }
});

document.addEventListener('mousedown', () => {
    document.body.classList.remove('keyboard-focus');
});

/* ============================================
   ANIMATION PERFORMANCE OPTIMIZATION
   ============================================ */

if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    document.documentElement.style.scrollBehavior = 'auto';
    const style = document.createElement('style');
    style.textContent = `
        * {
            animation-duration: 0.01ms !important;
            transition-duration: 0.01ms !important;
        }
    `;
    document.head.appendChild(style);
}

/* ============================================
   CONSOLE EASTER EGG
   ============================================ */

console.log(
    '%cWelcome to our Privacy Policy & Terms of Service pages!',
    'color: #1E3A8A; font-size: 16px; font-weight: bold;'
);
console.log(
    '%cDesigned for modern EdTech platforms with premium SaaS aesthetics.',
    'color: #3B82F6; font-size: 14px;'
);
