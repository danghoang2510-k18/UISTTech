/* ==========================================================================
   Products Page: Group Filters & LMS/EBook/RMS Showcase Carousel
   ========================================================================== */

document.addEventListener('DOMContentLoaded', function () {
  // 1. Category Filter Buttons
  var filterBtns = Array.from(document.querySelectorAll('.filter-btn'));
  var productRows = Array.from(document.querySelectorAll('.product-row'));

  function applyFilter(group) {
    filterBtns.forEach(function (btn) {
      var active = btn.dataset.filter === group;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-pressed', String(active));
    });

    productRows.forEach(function (row) {
      row.hidden = !(group === 'all' || row.dataset.group === group);
    });
  }

  filterBtns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      applyFilter(btn.dataset.filter || 'all');
    });
  });

  // 2. Learning Showcase Carousel (LMS / EBook / RMS)
  var carousel = document.getElementById('learning-carousel');
  var slides = Array.from(document.querySelectorAll('.learning-slide'));
  var badge = document.getElementById('learning-carousel-badge');
  var tabs = Array.from(document.querySelectorAll('.learning-tab'));
  var learningCards = Array.from(document.querySelectorAll('.learning-card'));

  if (!carousel || !slides.length || !tabs.length) return;

  var activeIndex = 0;
  var timer = null;
  var total = slides.length;
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function goToSlide(index) {
    activeIndex = (index + total) % total;

    slides.forEach(function (slide, i) {
      slide.classList.toggle('is-active', i === activeIndex);
    });

    var activeTab = tabs[activeIndex];
    if (badge && activeTab) {
      var nextLabel = activeTab.dataset.label || '';
      if (badge.textContent !== nextLabel) {
        badge.style.opacity = '0';
        setTimeout(function () {
          badge.textContent = nextLabel;
          badge.style.opacity = '1';
        }, 150);
      }
    }

    tabs.forEach(function (tab, i) {
      var isActive = i === activeIndex;
      tab.classList.toggle('is-active', isActive);
      tab.setAttribute('aria-pressed', String(isActive));
    });

    var activeCardKey = activeTab ? activeTab.dataset.card : '';
    learningCards.forEach(function (card) {
      card.classList.toggle('is-active', card.dataset.learningCard === activeCardKey);
    });
  }

  function stopAuto() {
    if (timer) {
      clearInterval(timer);
      timer = null;
    }
  }

  function startAuto() {
    if (reduceMotion) return;
    stopAuto();
    timer = setInterval(function () {
      goToSlide(activeIndex + 1);
    }, 3500);
  }

  tabs.forEach(function (tab) {
    tab.addEventListener('click', function () {
      goToSlide(Number(tab.dataset.slide || 0));
      startAuto();
    });
  });

  carousel.addEventListener('mouseenter', stopAuto);
  carousel.addEventListener('mouseleave', startAuto);
  carousel.addEventListener('focusin', stopAuto);
  carousel.addEventListener('focusout', startAuto);

  goToSlide(0);
  startAuto();
});
