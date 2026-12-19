/* ============================================
   SHARED JAVASCRIPT — Common functionality
   ============================================ */

(function() {
  'use strict';
  
  // ============================================
  // MOBILE MENU
  // ============================================
  const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
  const mainNav = document.querySelector('.main-nav');
  
  if (mobileMenuBtn && mainNav) {
    mobileMenuBtn.addEventListener('click', function() {
      mainNav.classList.toggle('open');
      const isOpen = mainNav.classList.contains('open');
      mobileMenuBtn.setAttribute('aria-expanded', isOpen);
    });
  }
  
  // ============================================
  // FORM VALIDATION & SUBMISSION
  // ============================================
  const forms = document.querySelectorAll('form[data-validate]');
  
  forms.forEach(form => {
    form.addEventListener('submit', function(e) {
      e.preventDefault();
      
      let isValid = true;
      const formData = new FormData(form);
      const errors = [];
      
      // Clear previous errors
      form.querySelectorAll('.form-error').forEach(el => el.remove());
      form.querySelectorAll('.form-input, .form-textarea, .form-select').forEach(el => {
        el.style.borderColor = '';
      });
      
      // Validate required fields
      form.querySelectorAll('[required]').forEach(field => {
        const value = field.value.trim();
        if (!value) {
          isValid = false;
          showFieldError(field, 'Este campo es requerido');
          errors.push(field.name || field.id);
        }
        
        // Email validation
        if (field.type === 'email' && value) {
          const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
          if (!emailRegex.test(value)) {
            isValid = false;
            showFieldError(field, 'Ingresa un email válido');
            errors.push(field.name || field.id);
          }
        }
        
        // Phone validation
        if (field.type === 'tel' && value) {
          const phoneRegex = /^[\d\s\-+()]{10,}$/;
          if (!phoneRegex.test(value)) {
            isValid = false;
            showFieldError(field, 'Ingresa un teléfono válido');
            errors.push(field.name || field.id);
          }
        }
      });
      
      if (isValid) {
        // Simulate form submission
        const submitBtn = form.querySelector('button[type="submit"]');
        const originalText = submitBtn.textContent;
        submitBtn.textContent = 'Enviando...';
        submitBtn.disabled = true;
        
        setTimeout(() => {
          showFormSuccess(form, form.dataset.successMessage || '¡Gracias! Hemos recibido tu mensaje.');
          form.reset();
          submitBtn.textContent = originalText;
          submitBtn.disabled = false;
        }, 1000);
      }
    });
  });
  
  function showFieldError(field, message) {
    field.style.borderColor = '#dc2626';
    const errorDiv = document.createElement('div');
    errorDiv.className = 'form-error';
    errorDiv.textContent = message;
    field.parentNode.appendChild(errorDiv);
  }
  
  function showFormSuccess(form, message) {
    const successDiv = document.createElement('div');
    successDiv.className = 'form-success';
    successDiv.textContent = message;
    form.insertBefore(successDiv, form.firstChild);
    
    setTimeout(() => {
      successDiv.remove();
    }, 5000);
  }
  
  // ============================================
  // NEWSLETTER FORM
  // ============================================
  const newsletterForms = document.querySelectorAll('.newsletter-form');
  
  newsletterForms.forEach(form => {
    form.addEventListener('submit', function(e) {
      e.preventDefault();
      
      const emailInput = form.querySelector('input[type="email"]');
      const email = emailInput.value.trim();
      
      if (!email) {
        emailInput.style.borderColor = '#dc2626';
        return;
      }
      
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(email)) {
        emailInput.style.borderColor = '#dc2626';
        return;
      }
      
      emailInput.style.borderColor = '';
      const btn = form.querySelector('button');
      const originalText = btn.textContent;
      btn.textContent = 'Suscribiendo...';
      btn.disabled = true;
      
      setTimeout(() => {
        const successMsg = document.createElement('div');
        successMsg.className = 'form-success';
        successMsg.textContent = '¡Te has suscrito exitosamente!';
        successMsg.style.marginTop = '1rem';
        form.parentNode.insertBefore(successMsg, form.nextSibling);
        
        form.reset();
        btn.textContent = originalText;
        btn.disabled = false;
        
        setTimeout(() => successMsg.remove(), 5000);
      }, 1000);
    });
  });
  
  // ============================================
  // SMOOTH SCROLL FOR ANCHOR LINKS
  // ============================================
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      const href = this.getAttribute('href');
      if (href === '#') return;
      
      const target = document.querySelector(href);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });
  
  // ============================================
  // LAZY LOAD IMAGES
  // ============================================
  if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const img = entry.target;
          img.src = img.dataset.src;
          img.classList.add('loaded');
          observer.unobserve(img);
        }
      });
    });
    
    document.querySelectorAll('img[data-src]').forEach(img => {
      imageObserver.observe(img);
    });
  }
  
  // ============================================
  // SCROLL ANIMATIONS
  // ============================================
  if ('IntersectionObserver' in window) {
    const scrollObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.style.opacity = '1';
          entry.target.style.transform = 'translateY(0)';
        }
      });
    }, { threshold: 0.1 });
    
    document.querySelectorAll('.card, .service, .product, .tip').forEach(el => {
      el.style.opacity = '0';
      el.style.transform = 'translateY(20px)';
      el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
      scrollObserver.observe(el);
    });
  }
  
})();
