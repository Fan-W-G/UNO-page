/* ==========================================================================
   UNO Project Page Interactive Controller
   - Synchronized Dual-Card Video Showcases + Cover-Thumbnail Docks
   - Live active-thumbnail progress indicator & viewport-aware autoplay
   - Click-to-zoom lightbox for Method Overview figure & Copy BibTeX
   ========================================================================== */

document.addEventListener('DOMContentLoaded', function () {
  var toastEl = document.getElementById('uno-toast');
  var toastTimer = null;

  function showToast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.classList.add('is-visible');
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      toastEl.classList.remove('is-visible');
    }, 2600);
  }

  // Initialize every .dual-showcase section
  var showcases = document.querySelectorAll('.dual-showcase');
  showcases.forEach(function (showcase) {
    var leftVideo = showcase.querySelector('.video-left');
    var rightVideo = showcase.querySelector('.video-right');
    var leftBadgeMain = showcase.querySelector('.badge-left-main');
    var leftBadgeSub = showcase.querySelector('.badge-left-sub');
    var rightBadgeMain = showcase.querySelector('.badge-right-main');
    var rightBadgeSub = showcase.querySelector('.badge-right-sub');
    var captionEl = showcase.querySelector('.showcase-active-caption');
    var thumbs = Array.prototype.slice.call(showcase.querySelectorAll('.thumb-item'));
    var cards = Array.prototype.slice.call(showcase.querySelectorAll('.dual-video-card'));

    if (!leftVideo || !rightVideo || thumbs.length === 0) return;

    var activeIndex = 0;
    var inViewport = true;
    var userPaused = false;
    var loadToken = 0;

    function playBothIfAllowed() {
      if (!inViewport || userPaused) {
        leftVideo.pause();
        rightVideo.pause();
        return;
      }
      var p1 = leftVideo.play();
      var p2 = rightVideo.play();
      if (p1 && typeof p1.catch === 'function') p1.catch(function () {});
      if (p2 && typeof p2.catch === 'function') p2.catch(function () {});
    }

    function selectThumb(index) {
      if (index < 0 || index >= thumbs.length) return;
      activeIndex = index;
      userPaused = false;
      showcase.classList.remove('is-user-paused');

      thumbs.forEach(function (btn, idx) {
        btn.classList.toggle('is-active', idx === index);
        var fill = btn.querySelector('.thumb-progress-fill');
        if (fill) {
          fill.style.transform = idx === index ? 'scaleX(0.08)' : 'scaleX(0)';
        }
      });

      var btn = thumbs[index];
      var leftSrc = btn.getAttribute('data-left');
      var rightSrc = btn.getAttribute('data-right');
      var posterSrc = btn.querySelector('img') ? btn.querySelector('img').getAttribute('src') : '';

      if (leftBadgeMain && btn.hasAttribute('data-left-main')) {
        leftBadgeMain.textContent = btn.getAttribute('data-left-main');
      }
      if (leftBadgeSub) {
        leftBadgeSub.textContent = btn.getAttribute('data-left-sub') || '';
      }
      if (rightBadgeMain && btn.hasAttribute('data-right-main')) {
        rightBadgeMain.textContent = btn.getAttribute('data-right-main');
      }
      if (rightBadgeSub) {
        rightBadgeSub.textContent = btn.getAttribute('data-right-sub') || '';
      }
      if (captionEl) {
        captionEl.textContent = btn.getAttribute('data-caption') || '';
      }

      loadToken += 1;
      var myToken = loadToken;

      leftVideo.pause();
      rightVideo.pause();

      if (posterSrc && leftVideo.getAttribute('data-use-poster') !== 'false') {
        leftVideo.setAttribute('poster', posterSrc);
      }

      leftVideo.src = leftSrc;
      rightVideo.src = rightSrc;
      leftVideo.load();
      rightVideo.load();

      var readyCount = 0;
      function onOneReady() {
        if (myToken !== loadToken) return;
        readyCount += 1;
        if (readyCount >= 2) {
          leftVideo.currentTime = 0;
          rightVideo.currentTime = 0;
          playBothIfAllowed();
        }
      }

      leftVideo.addEventListener('canplay', onOneReady, { once: true });
      rightVideo.addEventListener('canplay', onOneReady, { once: true });
      showcase.setAttribute('data-index', String(index));
    }

    // Keep left & right synchronized and animate active thumbnail bottom bar
    leftVideo.addEventListener('timeupdate', function () {
      var dur = leftVideo.duration;
      if (dur && isFinite(dur) && dur > 0) {
        var ratio = Math.min(1, Math.max(0.08, leftVideo.currentTime / dur));
        var activeFill = thumbs[activeIndex] ? thumbs[activeIndex].querySelector('.thumb-progress-fill') : null;
        if (activeFill) {
          activeFill.style.transform = 'scaleX(' + ratio.toFixed(3) + ')';
        }
        if (rightVideo.readyState >= 2 && Math.abs(leftVideo.currentTime - rightVideo.currentTime) > 0.22) {
          try {
            rightVideo.currentTime = leftVideo.currentTime;
          } catch (e) {}
        }
      }
    });

    // Loop both synchronously
    leftVideo.addEventListener('ended', function () {
      leftVideo.currentTime = 0;
      rightVideo.currentTime = 0;
      playBothIfAllowed();
    });

    // Click thumbnail to switch example
    thumbs.forEach(function (btn, idx) {
      btn.addEventListener('click', function () {
        if (idx === activeIndex && userPaused) {
          userPaused = false;
          showcase.classList.remove('is-user-paused');
          playBothIfAllowed();
          return;
        }
        selectThumb(idx);
      });
    });

    // Click either video card to toggle pause/play synchronously
    cards.forEach(function (card) {
      card.addEventListener('click', function () {
        userPaused = !userPaused;
        showcase.classList.toggle('is-user-paused', userPaused);
        if (userPaused) {
          leftVideo.pause();
          rightVideo.pause();
        } else {
          playBothIfAllowed();
        }
      });
    });

    // Viewport-aware autoplay/pause
    if ('IntersectionObserver' in window) {
      var observer = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          inViewport = entry.isIntersecting;
          playBothIfAllowed();
        });
      }, { threshold: 0.2 });
      observer.observe(showcase);
    }

    // Load initial example (index 0)
    selectThumb(0);
  });

  // Pending link hints
  var pendingLinks = document.querySelectorAll('[data-pending-asset]');
  pendingLinks.forEach(function (btn) {
    btn.addEventListener('click', function (e) {
      e.preventDefault();
      showToast(btn.getAttribute('data-pending-asset'));
    });
  });

  // Copy BibTeX button
  var copyBtn = document.getElementById('copy-bibtex-btn');
  var bibtexCode = document.getElementById('bibtex-code');
  if (copyBtn && bibtexCode) {
    copyBtn.addEventListener('click', function () {
      var text = bibtexCode.textContent.trim();
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(function () {
          showToast('BibTeX copied to clipboard');
        });
      }
    });
  }

  // Click-to-zoom lightbox for Method Overview figure
  var lightbox = document.getElementById('uno-lightbox');
  var lightboxImg = document.getElementById('uno-lightbox-img');
  var lightboxClose = document.getElementById('uno-lightbox-close');
  var zoomFigures = document.querySelectorAll('.zoomable-figure');

  function closeLightbox() {
    if (!lightbox) return;
    lightbox.classList.remove('is-open');
    if (lightboxImg) lightboxImg.src = '';
  }

  zoomFigures.forEach(function (img) {
    img.addEventListener('click', function () {
      if (!lightbox || !lightboxImg) return;
      var fullSrc = img.getAttribute('data-full-src') || img.src;
      lightboxImg.src = fullSrc;
      lightboxImg.alt = img.alt || '';
      lightbox.classList.add('is-open');
    });
  });

  if (lightbox) {
    lightbox.addEventListener('click', closeLightbox);
  }
  if (lightboxClose) {
    lightboxClose.addEventListener('click', function (e) {
      e.stopPropagation();
      closeLightbox();
    });
  }
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') closeLightbox();
  });
});
