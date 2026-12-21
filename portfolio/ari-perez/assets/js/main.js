// AriPerez Beauty Studio - Main JavaScript
(function() {
  'use strict';

  // Smooth scroll para links ancla
  document.querySelectorAll('a[href^="#"]').forEach(function(anchor) {
    anchor.addEventListener('click', function(e) {
      var target = document.querySelector(this.getAttribute('href'));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  // Navbar toggle para mobile
  var toggler = document.querySelector('.navbar-toggler');
  var navbar = document.querySelector('.navbar-collapse');
  if (toggler && navbar) {
    toggler.addEventListener('click', function() {
      navbar.classList.toggle('show');
      var expanded = toggler.getAttribute('aria-expanded') === 'true';
      toggler.setAttribute('aria-expanded', !expanded);
    });
  }

  // Accordion toggle
  document.querySelectorAll('.accordion .btn-link').forEach(function(btn) {
    btn.addEventListener('click', function(e) {
      e.preventDefault();
      var targetId = this.getAttribute('data-target');
      var target = document.querySelector(targetId);
      if (target) {
        var isOpen = target.classList.contains('show');
        // Close all
        document.querySelectorAll('.accordion .collapse').forEach(function(c) {
          c.classList.remove('show');
        });
        document.querySelectorAll('.accordion .btn-link').forEach(function(b) {
          b.setAttribute('aria-expanded', 'false');
          b.classList.add('collapsed');
        });
        // Open clicked if it was closed
        if (!isOpen) {
          target.classList.add('show');
          this.setAttribute('aria-expanded', 'true');
          this.classList.remove('collapsed');
        }
      }
    });
  });
})();
