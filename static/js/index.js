/* ==========================================================================
   UNO Project Page Interactive Controller
   - Synchronized Dual-Card Video Showcases + Speed Multiplier Badges
   - 8-Scene Interactive Object Token Attention (Official r06_h23 & rgb_box)
   - Dynamic Manipulation Shift Title/Environment Tag & KaTeX Auto-Render
   ========================================================================== */

var ATTN_SCENES = [
  {
    id: 'marble-corner',
    aspect: '4 / 3',
    thumb: 'static/images/thumbs/attn_scene_s1_marble_corner.webp?v=6',
    objects: [
      { title: 'Left Chair',     attn: 'static/videos/attention/s1_q04608_r06_h23.mp4?v=6', box: 'static/videos/attention/s1_q04608_rgb_box.mp4?v=6', thumb: 'static/images/thumbs/attn_s1_q04608.webp?v=6' },
      { title: 'Opposite Chair', attn: 'static/videos/attention/s1_q00387_r06_h23.mp4?v=6', box: 'static/videos/attention/s1_q00387_rgb_box.mp4?v=6', thumb: 'static/images/thumbs/attn_s1_q00387.webp?v=6' },
      { title: 'Table Cup',      attn: 'static/videos/attention/s1_q06676_r06_h23.mp4?v=6', box: 'static/videos/attention/s1_q06676_rgb_box.mp4?v=6', thumb: 'static/images/thumbs/attn_s1_q06676.webp?v=6' }
    ]
  },
  {
    id: 'five-oak',
    aspect: '3 / 2',
    thumb: 'static/images/thumbs/attn_scene_s2_five_oak.webp?v=6',
    objects: [
      { title: 'Near Left Chair',  attn: 'static/videos/attention/s2_q03075_r06_h23.mp4?v=6', box: 'static/videos/attention/s2_q03075_rgb_box.mp4?v=6', thumb: 'static/images/thumbs/attn_s2_q03075.webp?v=6' },
      { title: 'Near Right Chair', attn: 'static/videos/attention/s2_q05633_r06_h23.mp4?v=6', box: 'static/videos/attention/s2_q05633_rgb_box.mp4?v=6', thumb: 'static/images/thumbs/attn_s2_q05633.webp?v=6' },
      { title: 'Far Left Chair',   attn: 'static/videos/attention/s2_q04158_r06_h23.mp4?v=6', box: 'static/videos/attention/s2_q04158_rgb_box.mp4?v=6', thumb: 'static/images/thumbs/attn_s2_q04158.webp?v=6' },
      { title: 'Far Right Chair',  attn: 'static/videos/attention/s2_q05366_r06_h23.mp4?v=6', box: 'static/videos/attention/s2_q05366_rgb_box.mp4?v=6', thumb: 'static/images/thumbs/attn_s2_q05366.webp?v=6' },
      { title: 'Left End Chair',   attn: 'static/videos/attention/s2_q03382_r06_h23.mp4?v=6', box: 'static/videos/attention/s2_q03382_rgb_box.mp4?v=6', thumb: 'static/images/thumbs/attn_s2_q03382.webp?v=6' }
    ]
  },
  {
    id: 'blue-desks',
    aspect: '3 / 2',
    thumb: 'static/images/thumbs/attn_scene_s3_blue_desks.webp?v=6',
    objects: [
      { title: 'Front Blue Chair', attn: 'static/videos/attention/s3_q00453_r06_h23.mp4?v=6', box: 'static/videos/attention/s3_q00453_rgb_box.mp4?v=6', thumb: 'static/images/thumbs/attn_s3_q00453.webp?v=6' },
      { title: 'Back Blue Chair',  attn: 'static/videos/attention/s3_q00164_r06_h23.mp4?v=6', box: 'static/videos/attention/s3_q00164_rgb_box.mp4?v=6', thumb: 'static/images/thumbs/attn_s3_q00164.webp?v=6' },
      { title: 'Left Monitor',     attn: 'static/videos/attention/s3_q00823_r06_h23.mp4?v=6', box: 'static/videos/attention/s3_q00823_rgb_box.mp4?v=6', thumb: 'static/images/thumbs/attn_s3_q00823.webp?v=6' },
      { title: 'Right Monitor',    attn: 'static/videos/attention/s3_q00193_r06_h23.mp4?v=6', box: 'static/videos/attention/s3_q00193_rgb_box.mp4?v=6', thumb: 'static/images/thumbs/attn_s3_q00193.webp?v=6' }
    ]
  },
  {
    id: 'rose-salon',
    aspect: '16 / 9',
    thumb: 'static/images/thumbs/attn_scene_s4_rose_salon.webp?v=6',
    objects: [
      { title: 'Left Chair',  attn: 'static/videos/attention/s4_q06431_r06_h23.mp4?v=6', box: 'static/videos/attention/s4_q06431_rgb_box.mp4?v=6', thumb: 'static/images/thumbs/attn_s4_q06431.webp?v=6' },
      { title: 'Right Chair', attn: 'static/videos/attention/s4_q06846_r06_h23.mp4?v=6', box: 'static/videos/attention/s4_q06846_rgb_box.mp4?v=6', thumb: 'static/images/thumbs/attn_s4_q06846.webp?v=6' },
      { title: 'Round Table', attn: 'static/videos/attention/s4_q08861_r06_h23.mp4?v=6', box: 'static/videos/attention/s4_q08861_rgb_box.mp4?v=6', thumb: 'static/images/thumbs/attn_s4_q08861.webp?v=6' },
      { title: 'Chandelier',  attn: 'static/videos/attention/s4_q08369_r06_h23.mp4?v=6', box: 'static/videos/attention/s4_q08369_rgb_box.mp4?v=6', thumb: 'static/images/thumbs/attn_s4_q08369.webp?v=6' }
    ]
  },
  {
    id: 'five-bottles',
    aspect: '16 / 9',
    thumb: 'static/images/thumbs/attn_scene_s5_five_bottles.webp?v=6',
    objects: [
      { title: 'Jug 1 (Left)',   attn: 'static/videos/attention/s5_q00003_r06_h23.mp4?v=6', box: 'static/videos/attention/s5_q00003_rgb_box.mp4?v=6', thumb: 'static/images/thumbs/attn_s5_q00003.webp?v=6' },
      { title: 'Jug 2',          attn: 'static/videos/attention/s5_q01930_r06_h23.mp4?v=6', box: 'static/videos/attention/s5_q01930_rgb_box.mp4?v=6', thumb: 'static/images/thumbs/attn_s5_q01930.webp?v=6' },
      { title: 'Jug 3 (Center)', attn: 'static/videos/attention/s5_q03983_r06_h23.mp4?v=6', box: 'static/videos/attention/s5_q03983_rgb_box.mp4?v=6', thumb: 'static/images/thumbs/attn_s5_q03983.webp?v=6' },
      { title: 'Jug 4',          attn: 'static/videos/attention/s5_q02956_r06_h23.mp4?v=6', box: 'static/videos/attention/s5_q02956_rgb_box.mp4?v=6', thumb: 'static/images/thumbs/attn_s5_q02956.webp?v=6' },
      { title: 'Jug 5 (Right)',  attn: 'static/videos/attention/s5_q03457_r06_h23.mp4?v=6', box: 'static/videos/attention/s5_q03457_rgb_box.mp4?v=6', thumb: 'static/images/thumbs/attn_s5_q03457.webp?v=6' }
    ]
  },
  {
    id: 'tulip-dining',
    aspect: '4 / 3',
    thumb: 'static/images/thumbs/attn_scene_s6_tulip_dining.webp?v=6',
    objects: [
      { title: 'Front Left Chair',  attn: 'static/videos/attention/s6_q03968_r06_h23.mp4?v=6', box: 'static/videos/attention/s6_q03968_rgb_box.mp4?v=6', thumb: 'static/images/thumbs/attn_s6_q03968.webp?v=6' },
      { title: 'Front Right Chair', attn: 'static/videos/attention/s6_q00768_r06_h23.mp4?v=6', box: 'static/videos/attention/s6_q00768_rgb_box.mp4?v=6', thumb: 'static/images/thumbs/attn_s6_q00768.webp?v=6' },
      { title: 'Back Chair',        attn: 'static/videos/attention/s6_q02724_r06_h23.mp4?v=6', box: 'static/videos/attention/s6_q02724_rgb_box.mp4?v=6', thumb: 'static/images/thumbs/attn_s6_q02724.webp?v=6' },
      { title: 'Table Flowers',     attn: 'static/videos/attention/s6_q00168_r06_h23.mp4?v=6', box: 'static/videos/attention/s6_q00168_rgb_box.mp4?v=6', thumb: 'static/images/thumbs/attn_s6_q00168.webp?v=6' }
    ]
  },
  {
    id: 'garden-end',
    aspect: '4 / 3',
    thumb: 'static/images/thumbs/attn_scene_s7_garden_end.webp?v=6',
    objects: [
      { title: 'Long Sofa',    attn: 'static/videos/attention/s7_q01034_r06_h23.mp4?v=6', box: 'static/videos/attention/s7_q01034_rgb_box.mp4?v=6', thumb: 'static/images/thumbs/attn_s7_q01034.webp?v=6' },
      { title: 'Pink Pillow',  attn: 'static/videos/attention/s7_q00653_r06_h23.mp4?v=6', box: 'static/videos/attention/s7_q00653_rgb_box.mp4?v=6', thumb: 'static/images/thumbs/attn_s7_q00653.webp?v=6' },
      { title: 'Light Pillow', attn: 'static/videos/attention/s7_q05512_r06_h23.mp4?v=6', box: 'static/videos/attention/s7_q05512_rgb_box.mp4?v=6', thumb: 'static/images/thumbs/attn_s7_q05512.webp?v=6' },
      { title: 'Potted Plant', attn: 'static/videos/attention/s7_q06921_r06_h23.mp4?v=6', box: 'static/videos/attention/s7_q06921_rgb_box.mp4?v=6', thumb: 'static/images/thumbs/attn_s7_q06921.webp?v=6' }
    ]
  },
  {
    id: 'coffee-corner',
    aspect: '4 / 3',
    thumb: 'static/images/thumbs/attn_scene_s8_coffee_corner.webp?v=6',
    objects: [
      { title: 'Coffee Maker', attn: 'static/videos/attention/s8_q03201_r06_h23.mp4?v=6', box: 'static/videos/attention/s8_q03201_rgb_box.mp4?v=6', thumb: 'static/images/thumbs/attn_s8_q03201.webp?v=6' },
      { title: 'Kettle',       attn: 'static/videos/attention/s8_q03592_r06_h23.mp4?v=6', box: 'static/videos/attention/s8_q03592_rgb_box.mp4?v=6', thumb: 'static/images/thumbs/attn_s8_q03592.webp?v=6' },
      { title: 'White Cup',    attn: 'static/videos/attention/s8_q03972_r06_h23.mp4?v=6', box: 'static/videos/attention/s8_q03972_rgb_box.mp4?v=6', thumb: 'static/images/thumbs/attn_s8_q03972.webp?v=6' }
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
    var navPillEl = showcase.querySelector('.nav-task-pill');
    var navPromptEl = showcase.querySelector('.nav-task-prompt');
    var navAnswerEl = showcase.querySelector('.nav-task-answer');
    var thumbs = Array.prototype.slice.call(showcase.querySelectorAll('.thumb-item'));
    var cards = Array.prototype.slice.call(showcase.querySelectorAll('.dual-video-card'));

    if (!leftVideo || !rightVideo || thumbs.length === 0) return;

    var activeIndex = 0;
    var inViewport = true;
    var userPaused = false;
    var loadToken = 0;
    var activeStages = null;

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

      if (navPillEl && btn.hasAttribute('data-task-pill')) {
        navPillEl.textContent = btn.getAttribute('data-task-pill');
        var tType = btn.getAttribute('data-task-type') || 'nav';
        navPillEl.classList.toggle('is-eqa', tType === 'eqa');
        navPillEl.classList.toggle('is-patrol', tType === 'patrol');
      }
      if (navPromptEl && btn.hasAttribute('data-task-prompt')) {
        navPromptEl.textContent = btn.getAttribute('data-task-prompt');
      }
      if (navAnswerEl && btn.hasAttribute('data-task-answer')) {
        navAnswerEl.textContent = btn.getAttribute('data-task-answer');
      }
      activeStages = null;
      if (btn.hasAttribute('data-task-stages')) {
        activeStages = btn.getAttribute('data-task-stages').split('|').map(function (seg) {
          var idx = seg.indexOf(':');
          return {
            t: parseFloat(seg.slice(0, idx)) || 0,
            label: seg.slice(idx + 1)
          };
        });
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
        if (activeStages && navAnswerEl) {
          var curLabel = activeStages[0].label;
          for (var si = 0; si < activeStages.length; si++) {
            if (leftVideo.currentTime >= activeStages[si].t) {
              curLabel = activeStages[si].label;
            }
          }
          if (navAnswerEl.textContent !== curLabel) {
            navAnswerEl.textContent = curLabel;
          }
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

  // 2. Initialize 8-Scene Interactive Object Token Attention Showcase (Official r06_h23 & rgb_box)
  var attnShowcase = document.getElementById('showcase-attention');
  if (attnShowcase && ATTN_SCENES.length > 0) {
    var attnVideo = attnShowcase.querySelector('.attn-single-video');
    var attnCard = attnShowcase.querySelector('.single-video-card');
    var attnBadge = attnShowcase.querySelector('.badge-main');
    var attnSpeed = attnShowcase.querySelector('.video-speed-badge');
    var modeBtns = Array.prototype.slice.call(attnShowcase.querySelectorAll('.attn-mode-btn'));
    var objDock = attnShowcase.querySelector('.attn-object-dock');
    var sceneDock = attnShowcase.querySelector('.attn-scene-dock');

    var curSceneIdx = 0;
    var curObjIdx = 0;
    var curMode = 'attn'; // 'attn' -> r06_h23.mp4, 'box' -> rgb_box.mp4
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

    function loadActiveClip(preserveTime, keepPauseState) {
      var scene = ATTN_SCENES[curSceneIdx];
      if (!scene) return;
      var obj = scene.objects[curObjIdx];
      if (!obj) return;

      var prevTime = preserveTime ? (attnVideo.currentTime || 0) : 0;
      if (!keepPauseState) {
        attnPaused = false;
        attnShowcase.classList.remove('is-user-paused');
      }

      if (attnBadge) attnBadge.textContent = obj.title;
      if (attnSpeed) attnSpeed.textContent = '1×';

      var src = curMode === 'box' ? obj.box : obj.attn;
      attnLoadToken += 1;
      var tok = attnLoadToken;

      attnVideo.pause();
      attnVideo.src = src;
      attnVideo.load();
      attnVideo.addEventListener('canplay', function () {
        if (tok !== attnLoadToken) return;
        if (prevTime > 0 && attnVideo.duration && isFinite(attnVideo.duration)) {
          try {
            attnVideo.currentTime = Math.min(prevTime, Math.max(0, attnVideo.duration - 0.04));
          } catch (e) {}
        } else {
          attnVideo.currentTime = 0;
        }
        playAttnIfAllowed();
      }, { once: true });
    }

    function selectAttnObject(oIdx, preserveTime) {
      var scene = ATTN_SCENES[curSceneIdx];
      if (!scene || oIdx < 0 || oIdx >= scene.objects.length) return;
      curObjIdx = oIdx;
      objBtns.forEach(function (b, i) {
        b.classList.toggle('is-active', i === oIdx);
      });
      loadActiveClip(Boolean(preserveTime), false);
    }

    function selectAttnMode(newMode) {
      if (newMode !== 'attn' && newMode !== 'box') return;
      if (newMode === curMode) return;
      curMode = newMode;
      modeBtns.forEach(function (b) {
        b.classList.toggle('is-active', b.getAttribute('data-mode') === curMode);
      });
      // Preserve exact timestamp & play/pause state so reader can compare same viewpoint!
      loadActiveClip(true, true);
    }

    modeBtns.forEach(function (b) {
      b.addEventListener('click', function () {
        selectAttnMode(b.getAttribute('data-mode'));
      });
    });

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
          // Keep current camera timestamp when switching among objects in the same scene!
          selectAttnObject(oIdx, true);
        });
        objDock.appendChild(btn);
        objBtns.push(btn);
      });

      selectAttnObject(0, false);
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

  // 2.5 Initialize Standalone Qualitative Real-World Manipulation Showcase (#showcase-franka)
  var qualShowcases = document.querySelectorAll('.single-demo-showcase');
  qualShowcases.forEach(function (showcase) {
    var video = showcase.querySelector('.qual-single-video');
    var card = showcase.querySelector('.qual-video-card');
    var titleEl = showcase.querySelector('.qual-demo-title');
    var badgeEl = showcase.querySelector('.qual-badge-main');
    var speedEl = showcase.querySelector('.video-speed-badge');
    var thumbs = Array.prototype.slice.call(showcase.querySelectorAll('.thumb-item'));

    if (!video || thumbs.length === 0) return;

    var activeIdx = 0;
    var inView = true;
    var paused = false;
    var loadTok = 0;

    function playQualIfAllowed() {
      if (!inView || paused) {
        video.pause();
        return;
      }
      var p = video.play();
      if (p && typeof p.catch === 'function') p.catch(function () {});
    }

    function selectQualThumb(idx) {
      if (idx < 0 || idx >= thumbs.length) return;
      activeIdx = idx;
      paused = false;
      showcase.classList.remove('is-user-paused');

      thumbs.forEach(function (b, i) {
        b.classList.toggle('is-active', i === idx);
        var fill = b.querySelector('.thumb-progress-fill');
        if (fill) fill.style.transform = i === idx ? 'scaleX(0.08)' : 'scaleX(0)';
      });

      var btn = thumbs[idx];
      var src = btn.getAttribute('data-src');
      var ttl = btn.getAttribute('data-title') || '';
      var spd = btn.getAttribute('data-speed') || '1×';
      var poster = btn.querySelector('img') ? btn.querySelector('img').getAttribute('src') : '';

      if (titleEl) titleEl.textContent = ttl;
      if (badgeEl) badgeEl.textContent = ttl;
      if (speedEl) speedEl.textContent = spd;
      if (poster) video.setAttribute('poster', poster);

      loadTok += 1;
      var myTok = loadTok;
      video.pause();
      video.src = src;
      video.load();
      video.addEventListener('canplay', function () {
        if (myTok !== loadTok) return;
        video.currentTime = 0;
        playQualIfAllowed();
      }, { once: true });
    }

    video.addEventListener('timeupdate', function () {
      var dur = video.duration;
      if (dur && isFinite(dur) && dur > 0) {
        var ratio = Math.min(1, Math.max(0.08, video.currentTime / dur));
        var fill = thumbs[activeIdx] ? thumbs[activeIdx].querySelector('.thumb-progress-fill') : null;
        if (fill) fill.style.transform = 'scaleX(' + ratio.toFixed(3) + ')';
      }
    });

    video.addEventListener('ended', function () {
      video.currentTime = 0;
      playQualIfAllowed();
    });

    thumbs.forEach(function (btn, idx) {
      btn.addEventListener('click', function () {
        if (idx === activeIdx && paused) {
          paused = false;
          showcase.classList.remove('is-user-paused');
          playQualIfAllowed();
          return;
        }
        selectQualThumb(idx);
      });
    });

    if (card) {
      card.addEventListener('click', function () {
        paused = !paused;
        showcase.classList.toggle('is-user-paused', paused);
        if (paused) video.pause();
        else playQualIfAllowed();
      });
    }

    if ('IntersectionObserver' in window) {
      var qObs = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          inView = entry.isIntersecting;
          playQualIfAllowed();
        });
      }, { threshold: 0.2 });
      qObs.observe(showcase);
    }

    selectQualThumb(0);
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
