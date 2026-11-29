(function () {
  var MAX_TILT_X = 3.5;
  var MAX_TILT_Y = 3;

  var GISCUS_ATTRS = [
    'data-repo',
    'data-repo-id',
    'data-category',
    'data-category-id',
    'data-mapping',
    'data-term',
    'data-strict',
    'data-reactions-enabled',
    'data-emit-metadata',
    'data-input-position',
    'data-lang',
  ];

  var reducedMQ = window.matchMedia
    ? window.matchMedia('(prefers-reduced-motion: reduce)')
    : { matches: false };
  var hoverMQ = window.matchMedia
    ? window.matchMedia('(hover: hover) and (pointer: fine)')
    : { matches: true };

  function isReducedMotion() {
    return Boolean(reducedMQ && reducedMQ.matches);
  }

  function toUrl(href) {
    try {
      return new URL(href, window.location.href);
    } catch (_) {
      return null;
    }
  }

  function resetCardTiltState() {
    var cards = document.querySelectorAll('[data-card]');
    for (var i = 0; i < cards.length; i += 1) {
      var card = cards[i];
      card.classList.remove('is-tilting', 'card-deal-in');
      card.style.removeProperty('--tilt-rx');
      card.style.removeProperty('--tilt-ry');
      card.style.removeProperty('--mx');
      card.style.removeProperty('--my');
      card.style.removeProperty('--deal-delay');
    }
  }

  function mountGiscus(root) {
    var scope = root && typeof root.querySelector === 'function' ? root : document;
    var container = scope.querySelector('#giscus-container');
    if (!container || container.dataset.giscusMounted === '1') {
      return false;
    }
    var theme = document.documentElement.dataset.theme === 'latte'
      ? 'catppuccin_latte'
      : 'catppuccin_mocha';
    var script = document.createElement('script');
    script.src = 'https://giscus.app/client.js';
    script.async = true;
    script.crossOrigin = 'anonymous';
    for (var i = 0; i < GISCUS_ATTRS.length; i += 1) {
      var attr = GISCUS_ATTRS[i];
      var val = container.getAttribute(attr);
      if (val !== null) {
        script.setAttribute(attr, val);
      }
    }
    script.setAttribute('data-theme', theme);
    container.dataset.giscusMounted = '1';
    container.appendChild(script);

    try {
      window.dispatchEvent(new CustomEvent('wimpys-giscus-mounted', {
        detail: { theme: theme },
      }));
    } catch (_) {
      // Ignore CustomEvent issues in legacy browsers.
    }
    if (typeof window.syncBlogGiscusTheme === 'function') {
      window.syncBlogGiscusTheme(document.documentElement.dataset.theme);
    }
    return true;
  }

  function bindCard(card) {
    if (!card || card.dataset.cardBound === '1') {
      return;
    }
    card.dataset.cardBound = '1';

    function getCardHref() {
      var primaryLink = card.querySelector('.post-card-link');
      return (primaryLink && primaryLink.getAttribute('href')) || card.dataset.postUrl || '';
    }

    function resetTilt() {
      card.classList.remove('is-tilting');
      card.style.setProperty('--tilt-rx', '0deg');
      card.style.setProperty('--tilt-ry', '0deg');
      card.style.setProperty('--mx', '50%');
      card.style.setProperty('--my', '50%');
    }

    card.addEventListener('pointermove', function (event) {
      if (isReducedMotion() || !hoverMQ.matches) {
        return;
      }
      var rect = card.getBoundingClientRect();
      if (!rect.width || !rect.height) {
        return;
      }
      var nx = ((event.clientX - rect.left) / rect.width) * 2 - 1;
      var ny = ((event.clientY - rect.top) / rect.height) * 2 - 1;
      nx = Math.max(-1, Math.min(1, nx));
      ny = Math.max(-1, Math.min(1, ny));

      card.classList.add('is-tilting');
      card.style.setProperty('--tilt-rx', (-ny * MAX_TILT_X).toFixed(2) + 'deg');
      card.style.setProperty('--tilt-ry', (nx * MAX_TILT_Y).toFixed(2) + 'deg');
      card.style.setProperty('--mx', ((nx + 1) * 50).toFixed(2) + '%');
      card.style.setProperty('--my', ((ny + 1) * 50).toFixed(2) + '%');
    }, { passive: true });

    card.addEventListener('pointerleave', resetTilt);
    card.addEventListener('pointercancel', resetTilt);

    // Allow clicking anywhere on fallback/search/related cards without PJAX interception
    // so normal browser navigation, @view-transition, and browser Back always work cleanly.
    card.addEventListener('click', function (event) {
      if (event.defaultPrevented || event.button !== 0) {
        return;
      }
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) {
        return;
      }
      var clickedLink = event.target && event.target.closest ? event.target.closest('a') : null;
      if (clickedLink) {
        return;
      }
      var targetUrl = toUrl(getCardHref());
      if (!targetUrl || targetUrl.origin !== window.location.origin) {
        return;
      }
      window.location.assign(targetUrl.href);
    });
  }

  function initPlayingCards(root) {
    var scope = root && typeof root.querySelectorAll === 'function' ? root : document;
    var cards = scope.querySelectorAll('[data-card]');
    for (var i = 0; i < cards.length; i += 1) {
      bindCard(cards[i]);
    }
  }

  window.addEventListener('pageshow', function () {
    resetCardTiltState();
  });

  window.initPlayingCards = initPlayingCards;
  window.mountGiscus = mountGiscus;

  function boot() {
    initPlayingCards(document);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})();
