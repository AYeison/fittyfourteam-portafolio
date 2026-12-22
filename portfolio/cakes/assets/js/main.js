jQuery(function ($) {
    'use strict';

    $('.service-slider').owlCarousel({
        margin: 30,
        loop: true,
        autoplay: true,
        responsive: {
            0: {
                items: 1
            },
            768: {
                items: 3
            },
            992: {
                items: 4
            }
        }


        
    });

    $('.owl-carousel').owlCarousel({
      loop:true,
      margin:0,
      nav:false,
      dots:false,
      responsive:{
          0:{
              items:1
          },
          600:{
              items:3
          },
          1000:{
              items:4
          }
      }
  })

    // magnific popup
	$('.image-popup').magnificPopup({
        type: 'image',
        closeOnContentClick: true,
        closeBtnInside: false,
        fixedContentPos: true,
        mainClass: 'mfp-no-margins mfp-with-zoom', // class to remove default margin from left and right side
         gallery: {
          enabled: true,
          navigateByImgClick: true,
          preload: [0,1] // Will preload 0 - before current, and 1 after the current image
        },
        image: {
          verticalFit: true
        },
        zoom: {
          enabled: true,
          duration: 300 // don't foget to change the duration also in CSS
        }
      });

  // Porfolio isotope and filter
  $(window).on('load', function() {
    var portfolioIsotope = $('.portfolio-container').isotope({
      itemSelector: '.portfolio-item',
      layoutMode: 'fitRows'
    });

    $('#portfolio-flters li').on('click', function() {
      $("#portfolio-flters li").removeClass('filter-active');
      $(this).addClass('filter-active');

      portfolioIsotope.isotope({
        filter: $(this).data('filter')
      });
    });

  });

    // Initi AOS
  AOS.init({
    duration: 800,
    easing: "ease-in-out"
  });

  
  
});

$(document).ready(function(){
  //Lightbox
  $(document).on("click", '[data-toggle="lightbox"]', function (event) {
    event.preventDefault();
    $(this).ekkoLightbox();
  });

  window.addEventListener("scroll", function(){
    var nav = document.querySelector("nav");
    var header = document.querySelector(".page-header");
    nav.classList.toggle("sticky", window.scrollY > 0);
    if (header) header.classList.toggle("scrolled", window.scrollY > 0);
  });

  $(document).on('click', 'ul li', function(){
    $(this).addClass('active').siblings().removeClass('active')
  })

});

