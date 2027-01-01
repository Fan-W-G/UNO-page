/* ==========================================================================
   UNO Project Page Interactive Controller
   - Synchronized Dual-Card Video Showcases + Speed Multiplier Badges
   - 6-Scene x (7-8 Objects) Single-View Interactive Object Token Attention
   - Dynamic Manipulation Shift Title/Environment Tag & KaTeX Auto-Render
   ========================================================================== */

var ATTN_SCENES = [
  {
    id: 'dusk-dining',
    aspect: '16 / 9',
    thumb: 'static/images/thumbs/attn_scene_s1_dusk_dining.webp?v=5',
    objects: [
      { title: 'Front Chair',     video: 'static/videos/attention/s1_01_chair_front.mp4?v=5',  thumb: 'static/images/thumbs/attn_s1_01_chair_front.webp?v=5' },
      { title: 'Mid Chair',       video: 'static/videos/attention/s1_02_chair_mid.mp4?v=5',    thumb: 'static/images/thumbs/attn_s1_02_chair_mid.webp?v=5' },
      { title: 'Back Chair',      video: 'static/videos/attention/s1_03_chair_back.mp4?v=5',   thumb: 'static/images/thumbs/attn_s1_03_chair_back.webp?v=5' },
      { title: 'Globe Lamp',      video: 'static/videos/attention/s1_04_pendant_lamp.mp4?v=5', thumb: 'static/images/thumbs/attn_s1_04_pendant_lamp.webp?v=5' },
      { title: 'Wall Frame',      video: 'static/videos/attention/s1_05_wall_frame.mp4?v=5',   thumb: 'static/images/thumbs/attn_s1_05_wall_frame.webp?v=5' },
      { title: 'Display Cabinet', video: 'static/videos/attention/s1_06_cabinet.mp4?v=5',      thumb: 'static/images/thumbs/attn_s1_06_cabinet.webp?v=5' },
      { title: 'Back Table',      video: 'static/videos/attention/s1_07_table_back.mp4?v=5',   thumb: 'static/images/thumbs/attn_s1_07_table_back.webp?v=5' }
    ]
  },
  {
    id: 'amber-screens',
    aspect: '3 / 2',
    thumb: 'static/images/thumbs/attn_scene_s2_amber_screens.webp?v=5',
    objects: [
      { title: 'Left Monitor',  video: 'static/videos/attention/s2_01_mon_left.mp4?v=5',    thumb: 'static/images/thumbs/attn_s2_01_mon_left.webp?v=5' },
      { title: 'Right Monitor', video: 'static/videos/attention/s2_02_mon_right.mp4?v=5',   thumb: 'static/images/thumbs/attn_s2_02_mon_right.webp?v=5' },
      { title: 'Back Monitor',  video: 'static/videos/attention/s2_03_mon_back.mp4?v=5',    thumb: 'static/images/thumbs/attn_s2_03_mon_back.webp?v=5' },
      { title: 'Right Desk',    video: 'static/videos/attention/s2_04_desk_right.mp4?v=5',  thumb: 'static/images/thumbs/attn_s2_04_desk_right.webp?v=5' },
      { title: 'Left Desk',     video: 'static/videos/attention/s2_05_desk_left.mp4?v=5',   thumb: 'static/images/thumbs/attn_s2_05_desk_left.webp?v=5' },
      { title: 'Office Chair',  video: 'static/videos/attention/s2_06_chair_front.mp4?v=5', thumb: 'static/images/thumbs/attn_s2_06_chair_front.webp?v=5' },
      { title: 'Wall Unit',     video: 'static/videos/attention/s2_07_wall_unit.mp4?v=5',   thumb: 'static/images/thumbs/attn_s2_07_wall_unit.webp?v=5' }
    ]
  },
  {
    id: 'curtain-pass',
    aspect: '16 / 9',
    thumb: 'static/images/thumbs/attn_scene_s3_curtain_pass.webp?v=5',
    objects: [
      { title: 'Right Chair', video: 'static/videos/attention/s3_01_chair_right.mp4?v=5', thumb: 'static/images/thumbs/attn_s3_01_chair_right.webp?v=5' },
      { title: 'Left Chair',  video: 'static/videos/attention/s3_02_chair_left.mp4?v=5',  thumb: 'static/images/thumbs/attn_s3_02_chair_left.webp?v=5' },
      { title: 'Far Chair',   video: 'static/videos/attention/s3_03_chair_far.mp4?v=5',   thumb: 'static/images/thumbs/attn_s3_03_chair_far.webp?v=5' },
      { title: 'Wall Shelf',  video: 'static/videos/attention/s3_04_wall_shelf.mp4?v=5',  thumb: 'static/images/thumbs/attn_s3_04_wall_shelf.webp?v=5' },
      { title: 'Sideboard',   video: 'static/videos/attention/s3_05_sideboard.mp4?v=5',   thumb: 'static/images/thumbs/attn_s3_05_sideboard.webp?v=5' },
      { title: 'Table Plant', video: 'static/videos/attention/s3_06_plant.mp4?v=5',       thumb: 'static/images/thumbs/attn_s3_06_plant.webp?v=5' },
      { title: 'Curtain',     video: 'static/videos/attention/s3_07_curtain.mp4?v=5',     thumb: 'static/images/thumbs/attn_s3_07_curtain.webp?v=5' }
    ]
  },
  {
    id: 'five-bottles',
    aspect: '16 / 9',
    thumb: 'static/images/thumbs/attn_scene_s4_five_bottles.webp?v=5',
    objects: [
      { title: 'Jug 1 (Left)',   video: 'static/videos/attention/s4_01_jug_1.mp4?v=5',   thumb: 'static/images/thumbs/attn_s4_01_jug_1.webp?v=5' },
      { title: 'Jug 2',          video: 'static/videos/attention/s4_02_jug_2.mp4?v=5',   thumb: 'static/images/thumbs/attn_s4_02_jug_2.webp?v=5' },
      { title: 'Jug 3 (Center)', video: 'static/videos/attention/s4_03_jug_3.mp4?v=5',   thumb: 'static/images/thumbs/attn_s4_03_jug_3.webp?v=5' },
      { title: 'Jug 4',          video: 'static/videos/attention/s4_04_jug_4.mp4?v=5',   thumb: 'static/images/thumbs/attn_s4_04_jug_4.webp?v=5' },
      { title: 'Jug 5 (Right)',  video: 'static/videos/attention/s4_05_jug_5.mp4?v=5',   thumb: 'static/images/thumbs/attn_s4_05_jug_5.webp?v=5' },
      { title: 'White Cabinet',  video: 'static/videos/attention/s4_06_cabinet.mp4?v=5', thumb: 'static/images/thumbs/attn_s4_06_cabinet.webp?v=5' },
      { title: 'Potted Plant',   video: 'static/videos/attention/s4_07_plant.mp4?v=5',   thumb: 'static/images/thumbs/attn_s4_07_plant.webp?v=5' }
    ]
  },
  {
    id: 'blue-red-row',
    aspect: '3 / 2',
    thumb: 'static/images/thumbs/attn_scene_s5_blue_red_row.webp?v=5',
    objects: [
      { title: 'Red Chair',        video: 'static/videos/attention/s5_01_red_chair.mp4?v=5',    thumb: 'static/images/thumbs/attn_s5_01_red_chair.webp?v=5' },
      { title: 'Left Blue Chair',  video: 'static/videos/attention/s5_02_blue_chair_l.mp4?v=5', thumb: 'static/images/thumbs/attn_s5_02_blue_chair_l.webp?v=5' },
      { title: 'Right Blue Chair', video: 'static/videos/attention/s5_03_blue_chair_r.mp4?v=5', thumb: 'static/images/thumbs/attn_s5_03_blue_chair_r.webp?v=5' },
      { title: 'Wooden Desk',      video: 'static/videos/attention/s5_04_desk.mp4?v=5',         thumb: 'static/images/thumbs/attn_s5_04_desk.webp?v=5' },
      { title: 'Whiteboard',       video: 'static/videos/attention/s5_05_whiteboard.mp4?v=5',   thumb: 'static/images/thumbs/attn_s5_05_whiteboard.webp?v=5' },
      { title: 'Storage Crate',    video: 'static/videos/attention/s5_06_crate.mp4?v=5',        thumb: 'static/images/thumbs/attn_s5_06_crate.webp?v=5' },
      { title: 'Hanging Jacket',   video: 'static/videos/attention/s5_07_jacket.mp4?v=5',       thumb: 'static/images/thumbs/attn_s5_07_jacket.webp?v=5' },
      { title: 'Blue Door',        video: 'static/videos/attention/s5_08_door.mp4?v=5',         thumb: 'static/images/thumbs/attn_s5_08_door.webp?v=5' }
    ]
  },
  {
    id: 'crystal-light',
    aspect: '16 / 9',
    thumb: 'static/images/thumbs/attn_scene_s6_crystal_light.webp?v=5',
    objects: [
      { title: 'Chandelier',    video: 'static/videos/attention/s6_01_chandelier.mp4?v=5',   thumb: 'static/images/thumbs/attn_s6_01_chandelier.webp?v=5' },
      { title: 'Round Mirror',  video: 'static/videos/attention/s6_02_mirror.mp4?v=5',       thumb: 'static/images/thumbs/attn_s6_02_mirror.webp?v=5' },
      { title: 'Center Chair',  video: 'static/videos/attention/s6_03_chair_center.mp4?v=5', thumb: 'static/images/thumbs/attn_s6_03_chair_center.webp?v=5' },
      { title: 'Left Armchair', video: 'static/videos/attention/s6_04_chair_left.mp4?v=5',   thumb: 'static/images/thumbs/attn_s6_04_chair_left.webp?v=5' },
      { title: 'Right Chair',   video: 'static/videos/attention/s6_05_chair_right.mp4?v=5',  thumb: 'static/images/thumbs/attn_s6_05_chair_right.webp?v=5' },
      { title: 'Side Table',    video: 'static/videos/attention/s6_06_side_table.mp4?v=5',   thumb: 'static/images/thumbs/attn_s6_06_side_table.webp?v=5' },
      { title: 'Doorway Arch',  video: 'static/videos/attention/s6_07_doorway.mp4?v=5',      thumb: 'static/images/thumbs/attn_s6_07_doorway.webp?v=5' }
    ]
  }
];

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

  // 2. Initialize 6-Scene Interactive Object Token Attention Showcase
  var attnShowcase = document.getElementById('showcase-attention');
  if (attnShowcase && ATTN_SCENES.length > 0) {
    var attnVideo = attnShowcase.querySelector('.attn-single-video');
    var attnCard = attnShowcase.querySelector('.single-video-card');
    var attnBadge = attnShowcase.querySelector('.badge-main');
    var attnSpeed = attnShowcase.querySelector('.video-speed-badge');
    var objDock = attnShowcase.querySelector('.attn-object-dock');
    var sceneDock = attnShowcase.querySelector('.attn-scene-dock');

    var curSceneIdx = 0;
    var curObjIdx = 0;
    var attnInView = true;
    var attnPaused = false;
    var attnLoadToken = 0;
    var sceneBtns = [];
    var objBtns = [];

    function playAttnIfAllowed() {
      if (!attnInView || attnPaused) {
        attnVideo.pause();
        return;
      }
      var p = attnVideo.play();
      if (p && typeof p.catch === 'function') p.catch(function () {});
    }

    function selectAttnObject(oIdx) {
      var scene = ATTN_SCENES[curSceneIdx];
      if (!scene || oIdx < 0 || oIdx >= scene.objects.length) return;
      curObjIdx = oIdx;
      attnPaused = false;
      attnShowcase.classList.remove('is-user-paused');

      objBtns.forEach(function (b, i) {
        b.classList.toggle('is-active', i === oIdx);
      });

      var obj = scene.objects[oIdx];
      if (attnBadge) attnBadge.textContent = obj.title;
      if (attnSpeed) attnSpeed.textContent = '1×';

      attnLoadToken += 1;
      var tok = attnLoadToken;
      attnVideo.pause();
      attnVideo.src = obj.video;
      attnVideo.load();
      attnVideo.addEventListener('canplay', function () {
        if (tok !== attnLoadToken) return;
        attnVideo.currentTime = 0;
        playAttnIfAllowed();
      }, { once: true });
    }

    function selectAttnScene(sIdx) {
      if (sIdx < 0 || sIdx >= ATTN_SCENES.length) return;
      curSceneIdx = sIdx;
      var scene = ATTN_SCENES[sIdx];

      if (attnCard) {
        attnCard.style.aspectRatio = scene.aspect;
      }

      sceneBtns.forEach(function (b, i) {
        b.classList.toggle('is-active', i === sIdx);
        var fill = b.querySelector('.thumb-progress-fill');
        if (fill) fill.style.transform = i === sIdx ? 'scaleX(0.08)' : 'scaleX(0)';
      });

      objDock.innerHTML = '';
      objBtns = [];
      scene.objects.forEach(function (obj, oIdx) {
        var btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'attn-obj-btn' + (oIdx === 0 ? ' is-active' : '');
        btn.innerHTML =
          '<img class="attn-obj-thumb" src="' + obj.thumb + '" alt="' + obj.title + '">' +
          '<span class="attn-obj-cat">' + obj.title + '</span>';
        btn.addEventListener('click', function () {
          if (oIdx === curObjIdx && attnPaused) {
            attnPaused = false;
            attnShowcase.classList.remove('is-user-paused');
            playAttnIfAllowed();
            return;
          }
          selectAttnObject(oIdx);
        });
        objDock.appendChild(btn);
        objBtns.push(btn);
      });

      selectAttnObject(0);
    }

    ATTN_SCENES.forEach(function (scene, sIdx) {
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'thumb-item' + (sIdx === 0 ? ' is-active' : '');
      btn.innerHTML =
        '<img src="' + scene.thumb + '" alt="Attention Scene ' + (sIdx + 1) + '">' +
        '<span class="thumb-progress"><span class="thumb-progress-fill"></span></span>';
      btn.addEventListener('click', function () {
        if (sIdx === curSceneIdx && attnPaused) {
          attnPaused = false;
          attnShowcase.classList.remove('is-user-paused');
          playAttnIfAllowed();
          return;
        }
        selectAttnScene(sIdx);
      });
      sceneDock.appendChild(btn);
      sceneBtns.push(btn);
    });

    attnVideo.addEventListener('timeupdate', function () {
      var dur = attnVideo.duration;
      if (dur && isFinite(dur) && dur > 0) {
        var ratio = Math.min(1, Math.max(0.08, attnVideo.currentTime / dur));
        var fill = sceneBtns[curSceneIdx] ? sceneBtns[curSceneIdx].querySelector('.thumb-progress-fill') : null;
        if (fill) fill.style.transform = 'scaleX(' + ratio.toFixed(3) + ')';
      }
    });

    attnVideo.addEventListener('ended', function () {
      attnVideo.currentTime = 0;
      playAttnIfAllowed();
    });

    if (attnCard) {
      attnCard.addEventListener('click', function () {
        attnPaused = !attnPaused;
        attnShowcase.classList.toggle('is-user-paused', attnPaused);
        if (attnPaused) attnVideo.pause();
        else playAttnIfAllowed();
      });
    }

    if ('IntersectionObserver' in window) {
      var attnObs = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          attnInView = entry.isIntersecting;
          playAttnIfAllowed();
        });
      }, { threshold: 0.2 });
      attnObs.observe(attnShowcase);
    }

    selectAttnScene(0);
  }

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
