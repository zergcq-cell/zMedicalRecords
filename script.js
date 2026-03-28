// Smooth scroll for navigation
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Navbar background on scroll
const navbar = document.querySelector('.navbar');

window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.style.background = 'rgba(255, 255, 255, 0.95)';
        navbar.style.boxShadow = '0 2px 8px rgba(0, 0, 0, 0.1)';
    } else {
        navbar.style.background = 'rgba(255, 255, 255, 0.8)';
        navbar.style.boxShadow = 'none';
    }
});

// Intersection Observer for fade-in animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe all feature cards, steps, and other elements
document.querySelectorAll('.feature-card, .step, .category-item, .spec-item, .support-card').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'opacity 0.6s ease-out, transform 0.6s ease-out';
    observer.observe(el);
});

// FAQ accordion functionality (optional enhancement)
document.querySelectorAll('.faq-list li').forEach(item => {
    item.style.cursor = 'pointer';

    item.addEventListener('click', () => {
        const answer = item.querySelector('p');
        const isExpanded = item.classList.contains('expanded');

        // Close all other items
        document.querySelectorAll('.faq-list li.expanded').forEach(otherItem => {
            if (otherItem !== item) {
                otherItem.classList.remove('expanded');
                otherItem.querySelector('p').style.maxHeight = '0';
                otherItem.querySelector('p').style.opacity = '0.7';
            }
        });

        // Toggle current item
        if (isExpanded) {
            item.classList.remove('expanded');
            answer.style.maxHeight = '0';
            answer.style.opacity = '0.7';
        } else {
            item.classList.add('expanded');
            answer.style.maxHeight = answer.scrollHeight + 'px';
            answer.style.opacity = '1';
        }
    });

    // Initialize answer styles
    const answer = item.querySelector('p');
    if (answer) {
        answer.style.maxHeight = '0';
        answer.style.overflow = 'hidden';
        answer.style.transition = 'max-height 0.3s ease-out, opacity 0.3s ease-out';
        answer.style.opacity = '0.7';
    }
});

// Phone mockup animation on scroll
const phoneMockup = document.querySelector('.phone-mockup');
if (phoneMockup) {
    window.addEventListener('scroll', () => {
        const scrolled = window.scrollY;
        const heroSection = document.querySelector('.hero');
        if (heroSection && scrolled < heroSection.offsetHeight) {
            phoneMockup.style.transform = `translateY(${scrolled * 0.1}px)`;
        }
    });
}

// Add current year to footer
const footerText = document.querySelector('.footer-text');
if (footerText) {
    const currentYear = new Date().getFullYear();
    footerText.textContent = `© ${currentYear} zMedicalRecords. All rights reserved.`;
}

// Console log for debugging
console.log('zMedicalRecords website loaded successfully');
