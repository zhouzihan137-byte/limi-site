/**
 * Limi刻玉 - 黑金奢华主题
 * 统一脚本文件 v2.0
 */
(function () {
  'use strict';

  // ============================================
  // 1. 导航栏滚动效果
  // ============================================
  var header = document.querySelector('.header');
  if (header) {
    var ticking = false;
    window.addEventListener('scroll', function () {
      if (!ticking) {
        requestAnimationFrame(function () {
          header.classList.toggle('scrolled', window.scrollY > 50);
          ticking = false;
        });
        ticking = true;
      }
    });
  }

  // ============================================
  // 2. 平滑滚动
  // ============================================
  document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener('click', function (e) {
      var targetId = this.getAttribute('href');
      if (!targetId || targetId === '#') return;
      var target = document.querySelector(targetId);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  // ============================================
  // 3. 表单提交处理
  // ============================================
  var contactForm = document.querySelector('.contact-form');
  if (contactForm) {
    contactForm.addEventListener('submit', function (e) {
      e.preventDefault();
      var inputs = this.querySelectorAll('input[required], textarea[required]');
      var valid = true;
      inputs.forEach(function (input) {
        if (!input.value.trim()) {
          valid = false;
          input.style.borderColor = '#e74c3c';
        } else {
          input.style.borderColor = '';
        }
      });
      if (!valid) { showToast('请填写所有必填字段', 'error'); return; }
      showToast('感谢您的留言！我们会尽快与您联系。');
      this.reset();
    });
  }

  // ============================================
  // 4. Toast 提示
  // ============================================
  function showToast(message, type) {
    var existing = document.querySelector('.toast');
    if (existing) existing.remove();
    var toast = document.createElement('div');
    toast.className = 'toast' + (type === 'error' ? ' error' : '');
    toast.textContent = message;
    document.body.appendChild(toast);
    requestAnimationFrame(function () { toast.classList.add('show'); });
    setTimeout(function () {
      toast.classList.remove('show');
      setTimeout(function () { if (toast.parentNode) toast.remove(); }, 350);
    }, 3000);
  }

  // ============================================
  // 5. 滚动淡入动画
  // ============================================
  var fadeElements = document.querySelectorAll('.fade-in');
  if (fadeElements.length > 0 && 'IntersectionObserver' in window) {
    var fadeObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          fadeObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    fadeElements.forEach(function (el) { fadeObserver.observe(el); });
  } else if (fadeElements.length > 0) {
    fadeElements.forEach(function (el) { el.classList.add('visible'); });
  }

  // ============================================
  // 6. 全屏 Banner 轮播（首页）
  // ============================================
  var heroSection = document.querySelector('.hero-carousel');
  if (heroSection) {
    var heroSlides = heroSection.querySelectorAll('.hero-slide');
    var heroDots = heroSection.querySelectorAll('.hero-dot');
    var heroArrowLeft = heroSection.querySelector('.hero-arrow-left');
    var heroArrowRight = heroSection.querySelector('.hero-arrow-right');
    var heroCurrent = 0;
    var heroTotal = heroSlides.length;
    var heroAutoTimer = null;
    var heroDelay = 5000;

    function showHeroSlide(index) {
      heroSlides.forEach(function (s) { s.classList.remove('active'); });
      heroDots.forEach(function (d) { d.classList.remove('active'); });
      heroCurrent = ((index % heroTotal) + heroTotal) % heroTotal;
      heroSlides[heroCurrent].classList.add('active');
      if (heroDots[heroCurrent]) heroDots[heroCurrent].classList.add('active');
    }

    function heroNext() { showHeroSlide(heroCurrent + 1); }
    function heroPrev() { showHeroSlide(heroCurrent - 1); }

    function startHeroAuto() {
      stopHeroAuto();
      heroAutoTimer = setInterval(heroNext, heroDelay);
    }
    function stopHeroAuto() {
      if (heroAutoTimer) { clearInterval(heroAutoTimer); heroAutoTimer = null; }
    }

    if (heroArrowRight) heroArrowRight.addEventListener('click', function () { heroNext(); stopHeroAuto(); startHeroAuto(); });
    if (heroArrowLeft) heroArrowLeft.addEventListener('click', function () { heroPrev(); stopHeroAuto(); startHeroAuto(); });
    heroDots.forEach(function (dot) {
      dot.addEventListener('click', function () {
        showHeroSlide(parseInt(this.dataset.index));
        stopHeroAuto(); startHeroAuto();
      });
    });

    heroSection.addEventListener('mouseenter', stopHeroAuto);
    heroSection.addEventListener('mouseleave', startHeroAuto);

    startHeroAuto();
  }

  // ============================================
  // 7. 精选商品轮播 Carousel
  // ============================================
  var carouselEl = document.getElementById('productCarousel');
  if (carouselEl) {
    var track = carouselEl.querySelector('.carousel-track');
    var viewport = carouselEl.querySelector('.carousel-viewport');
    var slides = Array.prototype.slice.call(track.querySelectorAll('.carousel-slide'));
    var totalSlides = slides.length;
    var dotsContainer = document.getElementById('carouselDots');
    var arrowLeft = carouselEl.querySelector('.carousel-arrow-left');
    var arrowRight = carouselEl.querySelector('.carousel-arrow-right');

    var currentIndex = 0;
    var autoPlayInterval = null;
    var autoPlayDelay = 3000;
    var isTransitioning = false;

    function getVisibleCount() {
      var w = window.innerWidth;
      if (w <= 480) return 1;
      if (w <= 992) return 2;
      return 3;
    }

    var visibleCount = getVisibleCount();

    function setupClones() {
      track.querySelectorAll('.carousel-clone').forEach(function (c) { c.remove(); });
      for (var i = totalSlides - 1; i >= totalSlides - visibleCount; i--) {
        var clone = slides[i].cloneNode(true);
        clone.classList.add('carousel-clone');
        track.insertBefore(clone, track.firstChild);
      }
      for (var j = 0; j < visibleCount; j++) {
        var clone2 = slides[j].cloneNode(true);
        clone2.classList.add('carousel-clone');
        track.appendChild(clone2);
      }
    }

    function getSlideWidth() {
      var realSlide = track.querySelector('.carousel-slide:not(.carousel-clone)');
      if (!realSlide) return 0;
      var style = window.getComputedStyle(realSlide);
      return realSlide.offsetWidth + parseFloat(style.marginRight || 0);
    }

    function goTo(index, instant) {
      currentIndex = index;
      var offset = -(index + visibleCount) * getSlideWidth();
      track.style.transition = instant ? 'none' : 'transform 0.5s cubic-bezier(0.25, 0.46, 0.45, 0.94)';
      track.style.transform = 'translateX(' + offset + 'px)';
      updateDots();
    }

    function next() { if (!isTransitioning) { isTransitioning = true; goTo(currentIndex + 1); } }
    function prev() { if (!isTransitioning) { isTransitioning = true; goTo(currentIndex - 1); } }

    track.addEventListener('transitionend', function () {
      isTransitioning = false;
      if (currentIndex >= totalSlides) goTo(0, true);
      else if (currentIndex < 0) goTo(totalSlides - 1, true);
    });

    function buildDots() {
      if (!dotsContainer) return;
      dotsContainer.innerHTML = '';
      for (var i = 0; i < totalSlides; i++) {
        var dot = document.createElement('button');
        dot.className = 'carousel-dot' + (i === 0 ? ' active' : '');
        dot.setAttribute('aria-label', '跳转到第' + (i + 1) + '张');
        dot.dataset.index = i;
        dot.addEventListener('click', function () {
          if (isTransitioning) return;
          isTransitioning = true;
          goTo(parseInt(this.dataset.index));
        });
        dotsContainer.appendChild(dot);
      }
    }

    function updateDots() {
      if (!dotsContainer) return;
      var dots = dotsContainer.querySelectorAll('.carousel-dot');
      var realIndex = ((currentIndex % totalSlides) + totalSlides) % totalSlides;
      dots.forEach(function (d, i) { d.classList.toggle('active', i === realIndex); });
    }

    function startAutoPlay() { stopAutoPlay(); autoPlayInterval = setInterval(next, autoPlayDelay); }
    function stopAutoPlay() { if (autoPlayInterval) { clearInterval(autoPlayInterval); autoPlayInterval = null; } }

    carouselEl.addEventListener('mouseenter', stopAutoPlay);
    carouselEl.addEventListener('mouseleave', startAutoPlay);
    carouselEl.addEventListener('touchstart', stopAutoPlay, { passive: true });
    carouselEl.addEventListener('touchend', function () { setTimeout(startAutoPlay, 500); });

    arrowLeft.addEventListener('click', function () { prev(); stopAutoPlay(); setTimeout(startAutoPlay, autoPlayDelay); });
    arrowRight.addEventListener('click', function () { next(); stopAutoPlay(); setTimeout(startAutoPlay, autoPlayDelay); });

    // 拖拽
    var isDragging = false, dragStartX = 0, dragCurrentX = 0, dragStartOffset = 0;

    function onDragStart(x) {
      if (isTransitioning) return;
      isDragging = true; dragStartX = x; dragCurrentX = x;
      dragStartOffset = -(currentIndex + visibleCount) * getSlideWidth();
      track.classList.add('is-dragging'); stopAutoPlay();
    }
    function onDragMove(x) {
      if (!isDragging) return;
      dragCurrentX = x;
      track.style.transform = 'translateX(' + (dragStartOffset + dragCurrentX - dragStartX) + 'px)';
    }
    function onDragEnd() {
      if (!isDragging) return;
      isDragging = false; track.classList.remove('is-dragging');
      var diff = dragCurrentX - dragStartX;
      var threshold = getSlideWidth() * 0.2;
      if (diff < -threshold) next();
      else if (diff > threshold) prev();
      else goTo(currentIndex);
      setTimeout(startAutoPlay, autoPlayDelay);
    }

    viewport.addEventListener('mousedown', function (e) { e.preventDefault(); onDragStart(e.clientX); });
    window.addEventListener('mousemove', function (e) { if (isDragging) onDragMove(e.clientX); });
    window.addEventListener('mouseup', function () { if (isDragging) onDragEnd(); });
    viewport.addEventListener('touchstart', function (e) { onDragStart(e.touches[0].clientX); }, { passive: true });
    viewport.addEventListener('touchmove', function (e) { onDragMove(e.touches[0].clientX); }, { passive: true });
    viewport.addEventListener('touchend', onDragEnd);
    viewport.addEventListener('selectstart', function (e) { if (isDragging) e.preventDefault(); });

    var resizeTimer;
    window.addEventListener('resize', function () {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(function () {
        var newVisible = getVisibleCount();
        if (newVisible !== visibleCount) { visibleCount = newVisible; setupClones(); goTo(0, true); }
      }, 200);
    });

    setupClones();
    buildDots();
    goTo(0, true);
    startAutoPlay();
  }

  // ============================================
  // 8. 统计数字动画
  // ============================================
  var statsEls = document.querySelectorAll('.stats-bar, .stats-grid');
  if (statsEls.length > 0 && 'IntersectionObserver' in window) {
    var statsAnimated = false;
    var statsObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting && !statsAnimated) {
          statsAnimated = true;
          animateStats();
          statsObserver.disconnect();
        }
      });
    }, { threshold: 0.4 });
    statsEls.forEach(function (el) { statsObserver.observe(el); });
  }

  function animateStats() {
    var statNumbers = document.querySelectorAll('.stat-number, .stat-num, .stats-grid .number');
    statNumbers.forEach(function (el) {
      var text = el.textContent.trim();
      var match = text.match(/(\d+)/);
      if (!match) return;
      var end = parseInt(match[1]);
      var suffix = text.replace(match[1], '');
      var start = 0, duration = 2000, startTime = null;
      function step(timestamp) {
        if (!startTime) startTime = timestamp;
        var progress = Math.min((timestamp - startTime) / duration, 1);
        var eased = 1 - Math.pow(1 - progress, 3);
        el.textContent = Math.floor(eased * end) + suffix;
        if (progress < 1) requestAnimationFrame(step);
      }
      requestAnimationFrame(step);
    });
  }

  // ============================================
  // 9. 当前页面导航高亮
  // ============================================
  var currentPath = window.location.pathname;
  var navLinks = document.querySelectorAll('.navbar a');
  navLinks.forEach(function (link) {
    var href = link.getAttribute('href');
    if (!href) return;
    if (currentPath.endsWith('/') || currentPath === '') {
      if (href === 'index.html' || href === '/' || href === './') link.classList.add('active');
    } else if (href && currentPath.includes(href.replace(/^\.\//, ''))) {
      link.classList.add('active');
    }
  });

  // ============================================
  // 10. 表单输入框实时验证
  // ============================================
  document.querySelectorAll('.form-group input, .form-group textarea').forEach(function (input) {
    input.addEventListener('input', function () {
      if (this.style.borderColor === 'rgb(231, 76, 60)') this.style.borderColor = '';
    });
  });

})();
