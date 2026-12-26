(function () {
  var observer = null;
  var hasVisitedHome = false;

  function revealVisibleImmediately(forceAll) {
    var reveals = document.querySelectorAll('.reveal:not(.is-visible)');
    var vh = window.innerHeight || 800;

    reveals.forEach(function (el) {
      if (forceAll) {
        el.classList.add('is-visible');
        return;
      }
      var rect = el.getBoundingClientRect();
      if (rect.top < vh + 80) {
        el.classList.add('is-visible');
      }
    });
  }

  function initScrollReveal() {
    if (observer) {
      observer.disconnect();
      observer = null;
    }

    var isReturnVisit = hasVisitedHome && location.pathname === '/';
    var hasHash = Boolean(location.hash);

    if (location.pathname === '/') {
      hasVisitedHome = true;
    }

    // Never flash cards invisible when returning to the homepage or jumping to #work
    if (isReturnVisit || hasHash || !('IntersectionObserver' in window)) {
      revealVisibleImmediately(true);
      return;
    }

    revealVisibleImmediately(false);

    var remaining = document.querySelectorAll('.reveal:not(.is-visible)');
    if (!remaining.length) return;

    observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.05, rootMargin: '0px 0px 100px 0px' }
    );

    remaining.forEach(function (el) {
      observer.observe(el);
    });
  }

  // Reveal synchronously right after swap so the incoming ViewTransition snapshot has 0 blank cards
  document.addEventListener('astro:after-swap', function () {
    revealVisibleImmediately(hasVisitedHome || Boolean(location.hash));
  });

  initScrollReveal();
  document.addEventListener('astro:page-load', initScrollReveal);
})();
