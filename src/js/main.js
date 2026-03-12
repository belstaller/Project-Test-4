/**
 * Main JavaScript file
 * Handles application logic and user interactions
 */

// Import utilities
// import { debounce, formatDate } from './utils.js';

// ==================== 
// Constants
// ==================== 
const ANIMATION_DURATION = 300;

// ==================== 
// DOM Elements
// ==================== 
const ctaButton = document.getElementById('ctaButton');
const contactForm = document.getElementById('contactForm');
const navLinks = document.querySelectorAll('.nav-link');

// ==================== 
// Navigation
// ==================== 
const initNavigation = () => {
  navLinks.forEach(link => {
    link.addEventListener('click', e => {
      e.preventDefault();

      // Remove active class from all links
      navLinks.forEach(l => l.classList.remove('active'));

      // Add active class to clicked link
      link.classList.add('active');

      // Smooth scroll to section
      const targetId = link.getAttribute('href');
      const targetSection = document.querySelector(targetId);

      if (targetSection) {
        const offsetTop = targetSection.offsetTop - 80; // Account for fixed header
        window.scrollTo({
          top: offsetTop,
          behavior: 'smooth',
        });
      }
    });
  });

  // Update active link on scroll
  window.addEventListener('scroll', () => {
    const sections = document.querySelectorAll('.section, .hero');
    let currentSection = '';

    sections.forEach(section => {
      const sectionTop = section.offsetTop - 100;
      const sectionHeight = section.clientHeight;

      if (window.pageYOffset >= sectionTop && window.pageYOffset < sectionTop + sectionHeight) {
        currentSection = section.getAttribute('id');
      }
    });

    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${currentSection}`) {
        link.classList.add('active');
      }
    });
  });
};

// ==================== 
// CTA Button
// ==================== 
const initCTAButton = () => {
  if (ctaButton) {
    ctaButton.addEventListener('click', () => {
      showNotification('Welcome! Let\'s get started.', 'success');
      
      // Scroll to contact section
      const contactSection = document.getElementById('contact');
      if (contactSection) {
        contactSection.scrollIntoView({ behavior: 'smooth' });
      }
    });
  }
};

// ==================== 
// Contact Form
// ==================== 
const initContactForm = () => {
  if (contactForm) {
    contactForm.addEventListener('submit', e => {
      e.preventDefault();

      // Get form data
      const formData = new FormData(contactForm);
      const data = Object.fromEntries(formData);

      // Validate form
      if (!validateForm(data)) {
        showNotification('Please fill in all fields correctly.', 'error');
        return;
      }

      // Simulate form submission
      submitForm(data);
    });
  }
};

// ==================== 
// Form Validation
// ==================== 
const validateForm = data => {
  const { name, email, message } = data;

  // Basic validation
  if (!name || name.trim().length < 2) {
    return false;
  }

  if (!email || !isValidEmail(email)) {
    return false;
  }

  if (!message || message.trim().length < 10) {
    return false;
  }

  return true;
};

// ==================== 
// Form Submission
// ==================== 
const submitForm = data => {
  // Show loading state
  const submitButton = contactForm.querySelector('button[type="submit"]');
  const originalText = submitButton.textContent;
  submitButton.textContent = 'Sending...';
  submitButton.disabled = true;

  // Simulate API call
  setTimeout(() => {
    // Reset form
    contactForm.reset();

    // Reset button
    submitButton.textContent = originalText;
    submitButton.disabled = false;

    // Show success message
    showNotification('Message sent successfully!', 'success');

    // Log form data (in production, this would be sent to a server)
    console.log('Form submitted with data:', data);
  }, 1500);
};

// ==================== 
// Notifications
// ==================== 
const showNotification = (message, type = 'info') => {
  // Create notification element
  const notification = document.createElement('div');
  notification.className = `notification notification-${type}`;
  notification.textContent = message;

  // Add styles
  Object.assign(notification.style, {
    position: 'fixed',
    top: '20px',
    right: '20px',
    padding: '1rem 1.5rem',
    borderRadius: '0.5rem',
    color: '#fff',
    fontWeight: '500',
    boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)',
    zIndex: '1000',
    animation: 'slideInRight 0.3s ease-out',
    backgroundColor: type === 'success' ? '#10b981' : type === 'error' ? '#ef4444' : '#3b82f6',
  });

  // Add to DOM
  document.body.appendChild(notification);

  // Remove after delay
  setTimeout(() => {
    notification.style.animation = 'slideOutRight 0.3s ease-in';
    setTimeout(() => {
      document.body.removeChild(notification);
    }, ANIMATION_DURATION);
  }, 3000);
};

// Add animation keyframes
const addAnimationStyles = () => {
  if (!document.getElementById('notification-animations')) {
    const style = document.createElement('style');
    style.id = 'notification-animations';
    style.textContent = `
      @keyframes slideInRight {
        from {
          transform: translateX(100%);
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
          transform: translateX(100%);
          opacity: 0;
        }
      }
    `;
    document.head.appendChild(style);
  }
};

// ==================== 
// Scroll Animations
// ==================== 
const initScrollAnimations = () => {
  const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px',
  };

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
      }
    });
  }, observerOptions);

  // Observe feature cards
  const featureCards = document.querySelectorAll('.feature-card');
  featureCards.forEach((card, index) => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(20px)';
    card.style.transition = `all 0.5s ease-out ${index * 0.1}s`;
    observer.observe(card);
  });
};

// ==================== 
// Initialize App
// ==================== 
const init = () => {
  console.log('Initializing application...');
  
  addAnimationStyles();
  initNavigation();
  initCTAButton();
  initContactForm();
  initScrollAnimations();
  
  console.log('Application initialized successfully!');
};

// ==================== 
// Run on DOM Content Loaded
// ==================== 
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}

// Export functions for use in other modules
export { showNotification, validateForm };
