// Portfolio Website JavaScript
// Author: Awais Syed
// Email: awaissyed1212@gmail.com

document.addEventListener('DOMContentLoaded', function() {
    console.log('🚀 Portfolio website loaded!');

    // Initialize all components
    initScrollEffects();
    initContactForm();
    initNavigation();
    initAnimations();
});

// Smooth scroll effects
function initScrollEffects() {
    // Add fade-in animation on scroll
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in-up');
            }
        });
    }, observerOptions);

    // Observe all cards and sections
    document.querySelectorAll('.card, .skill-card, .contact-info').forEach(el => {
        observer.observe(el);
    });
}

// Contact form enhancements
function initContactForm() {
    const contactForm = document.querySelector('#contact-form');

    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            // Add loading state to submit button
            const submitBtn = contactForm.querySelector('button[type="submit"]');
            if (submitBtn) {
                submitBtn.innerHTML = '<span class="loading"></span> Sending...';
                submitBtn.disabled = true;
            }
        });
    }

    // Real-time form validation
    const formInputs = document.querySelectorAll('.form-control');
    formInputs.forEach(input => {
        input.addEventListener('blur', validateField);
        input.addEventListener('input', clearValidationErrors);
    });
}

// Navigation enhancements
function initNavigation() {
    // Highlight active navigation item
    const currentPath = window.location.pathname;
    const navLinks = document.querySelectorAll('.navbar-nav .nav-link');

    navLinks.forEach(link => {
        if (link.getAttribute('href') === currentPath || 
            (currentPath === '/' && link.getAttribute('href') === '/')) {
            link.classList.add('active');
        }
    });

    // Mobile navigation auto-collapse
    const navbarCollapse = document.querySelector('.navbar-collapse');
    const navLinks2 = document.querySelectorAll('.navbar-nav .nav-link');

    navLinks2.forEach(link => {
        link.addEventListener('click', () => {
            if (navbarCollapse.classList.contains('show')) {
                navbarCollapse.classList.remove('show');
            }
        });
    });
}

// Animation utilities
function initAnimations() {
    // Typing effect for hero section
    const heroTitle = document.querySelector('.hero-content h1');
    if (heroTitle) {
        heroTitle.style.opacity = '0';
        setTimeout(() => {
            heroTitle.style.opacity = '1';
            heroTitle.classList.add('fade-in-up');
        }, 500);
    }

    // Stagger animations for skill cards
    const skillCards = document.querySelectorAll('.skill-card');
    skillCards.forEach((card, index) => {
        card.style.animationDelay = `${index * 0.1}s`;
    });

    // Project cards hover effect
    const projectCards = document.querySelectorAll('.project-card');
    projectCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-8px) scale(1.02)';
        });

        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });
}

// Form validation functions
function validateField(e) {
    const field = e.target;
    const value = field.value.trim();

    // Clear previous validation
    field.classList.remove('is-valid', 'is-invalid');

    // Validate based on field type
    switch (field.type) {
        case 'email':
            if (isValidEmail(value)) {
                field.classList.add('is-valid');
            } else if (value !== '') {
                field.classList.add('is-invalid');
                showFieldError(field, 'Please enter a valid email address');
            }
            break;

        case 'text':
            if (value.length >= 2) {
                field.classList.add('is-valid');
            } else if (value !== '') {
                field.classList.add('is-invalid');
                showFieldError(field, 'This field must be at least 2 characters');
            }
            break;

        default:
            if (value.length > 0) {
                field.classList.add('is-valid');
            }
    }
}

function clearValidationErrors(e) {
    const field = e.target;
    const errorDiv = field.parentNode.querySelector('.invalid-feedback');

    if (errorDiv && field.value.trim() !== '') {
        field.classList.remove('is-invalid');
        errorDiv.style.display = 'none';
    }
}

function showFieldError(field, message) {
    let errorDiv = field.parentNode.querySelector('.invalid-feedback');

    if (!errorDiv) {
        errorDiv = document.createElement('div');
        errorDiv.className = 'invalid-feedback';
        field.parentNode.appendChild(errorDiv);
    }

    errorDiv.textContent = message;
    errorDiv.style.display = 'block';
}

function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

// Utility functions
function showNotification(message, type = 'info') {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `alert alert-${type} alert-dismissible fade show position-fixed`;
    notification.style.cssText = 'top: 20px; right: 20px; z-index: 9999; max-width: 300px;';
    notification.innerHTML = `
        ${message}
        <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
    `;

    document.body.appendChild(notification);

    // Auto remove after 5 seconds
    setTimeout(() => {
        if (notification.parentNode) {
            notification.parentNode.removeChild(notification);
        }
    }, 5000);
}

// Smooth scrolling for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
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

// Loading screen (optional)
window.addEventListener('load', function() {
    const loader = document.querySelector('.loading-screen');
    if (loader) {
        loader.style.opacity = '0';
        setTimeout(() => {
            loader.style.display = 'none';
        }, 300);
    }
});

// Console welcome message
console.log(`
%c🚀 Welcome to Awais Syed's Portfolio! %c
%cBuilt with Flask, HTML, CSS, and JavaScript
%cFeel free to explore the code on GitHub!
`, 
'color: #007bff; font-size: 16px; font-weight: bold;',
'color: inherit;',
'color: #6c757d; font-style: italic;',
'color: #28a745;'
);