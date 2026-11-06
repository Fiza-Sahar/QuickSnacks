document.addEventListener("DOMContentLoaded", () => {
  window.addEventListener("load", () => {
    const loader = document.querySelector(".loader-wrapper");
    if (loader) {
      // ⏳ Keep loader visible for 2 seconds after load
      setTimeout(() => {
        loader.style.transition = "opacity 0.6s ease";
        loader.style.opacity = "0";
        setTimeout(() => loader.style.display = "none", 6000);
      }, 5000); // <-- change this value (in ms) for longer/shorter wait
    }
  });
});
  window.addEventListener("load", function () {
    const loader = document.querySelector(".loader-wrapper");
    if (!loader) {
      document.body.classList.add("page-loaded");
      return;
    }

    // fade out the loader
    loader.style.transition = "opacity 0.6s ease";
    loader.style.opacity = "0";

    // after fade-out, hide it and trigger animations
    setTimeout(() => {
      loader.style.display = "none";
      document.body.classList.add("page-loaded"); // <-- triggers CSS above
    }, 500);
  });





  window.addEventListener("load", function () {
  const loader = document.querySelector(".loader-wrapper");
  if (!loader) {
    document.body.classList.add("page-loaded");
    return;
  }

  // ⏳ Wait 2000ms (2 seconds) before fading out
  setTimeout(() => {
    loader.style.transition = "opacity 0.6s ease";
    loader.style.opacity = "0";

    // after fade-out, hide it
    setTimeout(() => {
      loader.style.display = "none";
      document.body.classList.add("page-loaded");
    }, 500);
  }, 5000); // <--- change this number to control how long loader stays
});


// loader.js
(function () {
  const loader = document.querySelector('.loader-wrapper');
  if (!loader) return;

  // mark body as loading (prevents scroll)
  document.body.classList.add('is-loading');

  // add fade-in class automatically to common sections if not present
  const autoSelectors = ['.page-header', '.menu-category', '.menu-item', 'footer'];
  autoSelectors.forEach(sel => {
    document.querySelectorAll(sel).forEach(el => {
      if (!el.classList.contains('fade-in')) el.classList.add('fade-in');
    });
  });

  const MIN_SHOW_MS = 600; // minimum loader visible time
  const startTimestamp = Date.now();

  // Wait for full window load (images/fonts) then hide loader and show content
  window.addEventListener('load', () => {
    const elapsed = Date.now() - startTimestamp;
    const wait = Math.max(0, MIN_SHOW_MS - elapsed);

    setTimeout(() => {
      // fade loader out via CSS class
      loader.classList.add('hidden');

      // show content with a small stagger
      const fadeEls = Array.from(document.querySelectorAll('.fade-in'));
      fadeEls.forEach((el, i) => {
        // override any inline animation-delay by setting transitionDelay inline
        el.style.transitionDelay = `${i * 80}ms`;
        // add class that switches opacity/transform
        el.classList.add('show');
      });

      // restore scrolling once content starts showing
      document.body.classList.remove('is-loading');

      // remove loader node from DOM after fade completes
      setTimeout(() => {
        if (loader.parentNode) loader.parentNode.removeChild(loader);
      }, 4500);
    }, wait);
  });
})();
