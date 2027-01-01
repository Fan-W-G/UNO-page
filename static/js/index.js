/* ==========================================================================
   UNO Project Page Interactive Controller
   - Synchronized Dual-Card Video Showcases + Speed Multiplier Badges
   - Single-View Interactive Per-Category Object Token Attention Showcase
   - Dynamic Manipulation Shift Title/Environment Tag & KaTeX Auto-Render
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

  // 1. Initialize every .dual-showcase section
  var showcases = document.querySelectorAll('.dual-showcase');
  showcases.forEach(function (showcase) {
    var leftVideo = showcase.querySelector('.video-left');
    var rightVideo = showcase.querySelector('.video-right');
    var leftBadgeMain = showcase.querySelector('.badge-left-main');
    var rightBadgeMain = showcase.querySelector('.badge-right-main');
    var speedBadges = Array.prototype.slice.call(showcase.querySelectorAll('.video-speed-badge'));
    var shiftTitleEl = showcase.querySelector('.manip-shift-title');
    var shiftEnvEl = showcase.querySelector('.manip-env-pill');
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
      var speedStr = btn.getAttribute('data-speed') || '1×';

      if (leftBadgeMain && btn.hasAttribute('data-left-main')) {
        leftBadgeMain.textContent = btn.getAttribute('data-left-main');
      }
      if (rightBadgeMain && btn.hasAttribute('data-right-main')) {
        rightBadgeMain.textContent = btn.getAttribute('data-right-main');
      }
      speedBadges.forEach(function (sb) {
        sb.textContent = speedStr;
      });

      if (shiftTitleEl && btn.hasAttribute('data-shift-title')) {
        shiftTitleEl.textContent = btn.getAttribute('data-shift-title');
      }
      if (shiftEnvEl && btn.hasAttribute('data-shift-env')) {
        var envText = btn.getAttribute('data-shift-env');
        shiftEnvEl.textContent = envText;
        shiftEnvEl.classList.toggle('is-real', envText.toLowerCase().indexOf('real') !== -1);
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

    leftVideo.addEventListener('ended', function () {
      leftVideo.currentTime = 0;
      rightVideo.currentTime = 0;
      playBothIfAllowed();
    });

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

    if ('IntersectionObserver' in window) {
      var observer = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          inViewport = entry.isIntersecting;
          playBothIfAllowed();
        });
      }, { threshold: 0.2 });
      observer.observe(showcase);
    }

    selectThumb(0);
  });

  // 2. Initialize Single-View Interactive Object Attention Showcase
  var singleShowcases = document.querySelectorAll('.single-attn-showcase');
  singleShowcases.forEach(function (showcase) {
    var video = showcase.querySelector('.attn-single-video');
    var card = showcase.querySelector('.single-video-card');
    var cornerBadge = showcase.querySelector('.badge-main');
    var speedBadge = showcase.querySelector('.video-speed-badge');
    var buttons = Array.prototype.slice.call(showcase.querySelectorAll('.attn-obj-btn'));

    if (!video || buttons.length === 0) return;

    var activeIdx = 0;
    var inViewport = true;
    var userPaused = false;

    function playIfAllowed() {
      if (!inViewport || userPaused) {
        video.pause();
        return;
      }
      var p = video.play();
      if (p && typeof p.catch === 'function') p.catch(function () {});
    }

    function selectObject(idx) {
      if (idx < 0 || idx >= buttons.length) return;
      activeIdx = idx;
      userPaused = false;
      showcase.classList.remove('is-user-paused');

      buttons.forEach(function (btn, i) {
        btn.classList.toggle('is-active', i === idx);
      });

      var btn = buttons[idx];
      var src = btn.getAttribute('data-src');
      var label = btn.getAttribute('data-badge') || 'Interactive Object Query';
      var spd = btn.getAttribute('data-speed') || '1×';

      if (cornerBadge) cornerBadge.textContent = label;
      if (speedBadge) speedBadge.textContent = spd;

      video.pause();
      video.src = src;
      video.load();
      video.addEventListener('canplay', function () {
        video.currentTime = 0;
        playIfAllowed();
      }, { once: true });
    }

    video.addEventListener('ended', function () {
      video.currentTime = 0;
      playIfAllowed();
    });

    buttons.forEach(function (btn, idx) {
      btn.addEventListener('click', function () {
        if (idx === activeIdx && userPaused) {
          userPaused = false;
          showcase.classList.remove('is-user-paused');
          playIfAllowed();
          return;
        }
        selectObject(idx);
      });
    });

    if (card) {
      card.addEventListener('click', function () {
        userPaused = !userPaused;
        showcase.classList.toggle('is-user-paused', userPaused);
        if (userPaused) video.pause();
        else playIfAllowed();
      });
    }

    if ('IntersectionObserver' in window) {
      var obs = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          inViewport = entry.isIntersecting;
          playIfAllowed();
        });
      }, { threshold: 0.2 });
      obs.observe(showcase);
    }

    selectObject(0);
  });

  // 3. Render LaTeX Math in Method Overview Caption via KaTeX if loaded
  if (typeof renderMathInElement === 'function') {
    renderMathInElement(document.body, {
      delimiters: [
        { left: '$$', right: '$$', display: true },
        { left: '$', right: '$', display: false }
      ],
      throwOnError: false
    });
  }

  // 4. Pending link hints
  var pendingLinks = document.querySelectorAll('[data-pending-asset]');
  pendingLinks.forEach(function (btn) {
    btn.addEventListener('click', function (e) {
      e.preventDefault();
      showToast(btn.getAttribute('data-pending-asset'));
    });
  });

  // 5. Copy BibTeX button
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

  // 6. Click-to-zoom lightbox for Teaser & Method Overview figures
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
