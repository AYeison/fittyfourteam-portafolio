// AriPerez Beauty Studio - Gallery Controller (PhotoSwipe)
(function() {
  'use strict';

  var galleryElements = document.querySelectorAll('.my-gallery figure');
  if (!galleryElements.length || typeof PhotoSwipe === 'undefined') return;

  var items = [];
  galleryElements.forEach(function(figure) {
    var link = figure.querySelector('a');
    var img = figure.querySelector('img');
    var caption = figure.querySelector('figcaption');
    if (link && img) {
      items.push({
        src: link.getAttribute('href'),
        w: parseInt(link.getAttribute('data-size')?.split('x')[0]) || 600,
        h: parseInt(link.getAttribute('data-size')?.split('x')[1]) || 400,
        title: caption ? caption.textContent : img.getAttribute('alt') || ''
      });
    }
  });

  galleryElements.forEach(function(figure, index) {
    figure.addEventListener('click', function(e) {
      e.preventDefault();
      var pswpElement = document.querySelectorAll('.pswp')[0];
      if (pswpElement) {
        var options = { index: index, bgOpacity: 0.9, showHideOpacity: true };
        var gallery = new PhotoSwipe(pswpElement, PhotoSwipeUI_Default, items, options);
        gallery.init();
      }
    });
  });
})();
