/*jshint jquery:true */
$(document).ready(function ($) {
  "use strict";

  /* ------------------------------------------------- */
  /* = Portfolio Isotope
  /* ------------------------------------------------- */

  var winDow = $(window),
      $container = $('.iso-call'),
      $filter = $('.filter');

  try {
    if ($container.length && $.fn.isotope) {
      $container.imagesLoaded(function () {
        $container.isotope({
          filter: '*',
          layoutMode: 'masonry',
          animationOptions: {
            duration: 750,
            easing: 'linear'
          }
        });

        setTimeout(function () {
          winDow.trigger('resize');
        }, 1500);
      });
    }
  } catch (err) {}

  winDow.on('resize', function () {
    try {
      var selector = $filter.find('a.active').attr('data-filter') || '*';
      $container.isotope({ filter: selector });
    } catch (err) {}
  });

  $filter.find('a').on('click', function (e) {
    e.preventDefault();
    var selector = $(this).attr('data-filter');
    try {
      $container.isotope({ filter: selector });
    } catch (err) {}
  });

  /* ------------------------------------------------- */
  /* Menu Toggle
  /* ------------------------------------------------- */

  var menuToggle = $('a.open-menu-toggle'),
      menuList = $('nav.nav-menu-box'),
      socialLine = $('.social-line'),
      logoToggle = $('.logo');

  menuToggle.on('click', function (e) {
    e.preventDefault();
    $(this).toggleClass('active');
    menuList.toggleClass('active');
    socialLine.toggleClass('active');
    logoToggle.toggleClass('active');
  });

  /* Close menu when clicking page content */
  $('#content').on('click', function () {
    menuToggle.removeClass('active');
    menuList.removeClass('active');
    socialLine.removeClass('active');
    logoToggle.removeClass('active');
  });

  /* Prevent clicks inside contact form from closing menu */
  $('#contact-form').on('click', function (e) {
    e.stopPropagation();
  });

  /* ------------------------------------------------- */
  /* OWL Carousel
  /* ------------------------------------------------- */

  if ($.fn.owlCarousel) {
    $('.owl-carousel').each(function () {
      var items = $(this).data('num') || 3;

      $(this).owlCarousel({
        items: items,
        autoplay: true,
        loop: true,
        nav: true,
        responsive: {
          0: { items: 1 },
          768: { items: Math.max(1, items - 1) },
          1200: { items: items }
        }
      });
    });
  }

  /* ------------------------------------------------- */
  /* Magnific Popup
  /* ------------------------------------------------- */

  if ($.fn.magnificPopup) {
    $('.zoom').magnificPopup({
      type: 'image',
      gallery: { enabled: true }
    });
  }

  /* ------------------------------------------------- */
  /* Counter
  /* ------------------------------------------------- */

  if ($.fn.countTo && $.fn.appear) {
    $('.statistic-post').appear(function () {
      $('.timer').countTo({
        speed: 3000,
        refreshInterval: 50
      });
    });
  }

  /* ------------------------------------------------- */
  /* Google Map (safe)
  /* ------------------------------------------------- */

 if (typeof google !== 'undefined' && $('#map').length) {
  $('#map').gmap3({
    center: [37.7940035, -122.2463581],
    zoom: 12,
    scrollwheel: false
  }).marker({
    position: [37.7940035, -122.2463581]
  });
}

  /* ------------------------------------------------- */
  /* CONTACT FORM – AJAX SUBMIT (FINAL FIX)
  /* ------------------------------------------------- */

  $('#contact-form').on('submit', function (e) {
    e.preventDefault();

    var form = $(this);
    var statusBox = $('#form-status');

    statusBox.html('<span style="color:#555;">Sending message…</span>');

    $.ajax({
      url: form.attr('action'),
      type: 'POST',
      data: form.serialize(),
      success: function (response) {
        if (response.trim() === 'OK') {
          statusBox.html(
            '<span style="color:green;">Thank you! We will contact you shortly.</span>'
          );
          form[0].reset();
        } else {
          statusBox.html(
            '<span style="color:red;">Message failed. Please try again.</span>'
          );
        }
      },
      error: function () {
        statusBox.html(
          '<span style="color:red;">Server error. Please try again later.</span>'
        );
      }
    });
  });

  /* ------------------------------------------------- */
  /* SAFE PRELOADER
  /* ------------------------------------------------- */

  if (
    typeof Modernizr !== 'undefined' &&
    typeof PathLoader !== 'undefined' &&
    typeof classie !== 'undefined' &&
    document.getElementById('ip-container')
  ) {
    var container = document.getElementById('ip-container'),
        loaderEl = document.getElementById('ip-loader-circle');

    if (loaderEl) {
      var loader = new PathLoader(loaderEl);
      classie.add(container, 'loading');

      loader.setProgressFn(function (instance) {
        var progress = 0,
            interval = setInterval(function () {
              progress = Math.min(progress + Math.random() * 0.1, 1);
              instance.setProgress(progress);

              if (progress === 1) {
                clearInterval(interval);
                classie.remove(container, 'loading');
                classie.add(container, 'loaded');
                classie.add(document.body, 'layout-switch');
              }
            }, 80);
      });
    }
  } else {
    $('body').addClass('layout-switch');
  }

});
