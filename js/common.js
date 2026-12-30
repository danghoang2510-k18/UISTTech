/* ==========================================================================
   STTech Shared UI Interactions
   Handles mobile drawer, products header dropdown, quick chat panel & toast.
   ========================================================================== */

(function () {
  'use strict';

  var toastTimer = null;

  function showToast(message, variant) {
    var toast = document.getElementById('toast');
    if (!toast) return;

    toast.textContent = message;
    toast.classList.toggle('toast--success', variant === 'success');
    toast.hidden = false;

    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      toast.hidden = true;
    }, 3500);
  }

  function initMobileDrawer() {
    var openBtn = document.getElementById('mobile-menu-btn');
    var drawer = document.getElementById('mobile-drawer');
    var closeBtn = document.getElementById('mobile-close-btn');
    if (!openBtn || !drawer) return;

    function setOpen(open) {
      drawer.hidden = !open;
      openBtn.setAttribute('aria-expanded', String(open));
    }

    openBtn.addEventListener('click', function () { setOpen(true); });
    if (closeBtn) closeBtn.addEventListener('click', function () { setOpen(false); });
    drawer.addEventListener('click', function (e) {
      if (e.target === drawer) setOpen(false);
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && !drawer.hidden) setOpen(false);
    });
  }

  function initProductsDropdown() {
    var wrap = document.getElementById('products-dropdown-wrap');
    var btn = document.getElementById('products-dropdown-btn');
    var menu = document.getElementById('products-dropdown-menu');
    if (!wrap || !btn || !menu) return;

    function setOpen(open) {
      wrap.classList.toggle('is-open', open);
      btn.setAttribute('aria-expanded', String(open));
    }

    btn.addEventListener('click', function (e) {
      e.stopPropagation();
      setOpen(!wrap.classList.contains('is-open'));
    });

    document.addEventListener('click', function (e) {
      if (!wrap.contains(e.target)) setOpen(false);
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') setOpen(false);
    });

    menu.querySelectorAll('.nav-dropdown__item, .nav-dropdown__more').forEach(function (link) {
      link.addEventListener('click', function () {
        var allBtn = document.querySelector('.filter-btn[data-filter="all"]');
        if (allBtn && !allBtn.classList.contains('is-active')) allBtn.click();
        setOpen(false);
      });
    });
  }

  function initQuickChat() {
    var panel = document.getElementById('chat-panel');
    var toggle = document.getElementById('chat-toggle');
    var closeBtn = document.getElementById('chat-close');
    var log = document.getElementById('chat-log');
    var form = document.getElementById('chat-form');
    var input = document.getElementById('chat-input');
    if (!panel || !toggle || !log || !form || !input) return;

    var answers = (window.STTechData && window.STTechData.productAnswers) || {};

    function ask(query) {
      var trimmed = query.trim();
      if (!trimmed) return;

      var userMsg = document.createElement('p');
      userMsg.className = 'chat-msg chat-msg--user';
      userMsg.textContent = trimmed;
      log.appendChild(userMsg);

      var upper = trimmed.toUpperCase();
      var matchedKey = Object.keys(answers).find(function (k) {
        return upper.indexOf(k) !== -1;
      });

      var botMsg = document.createElement('p');
      botMsg.className = 'chat-msg chat-msg--bot';
      botMsg.textContent = matchedKey
        ? answers[matchedKey]
        : 'Bạn có thể gọi Hotline 028 7300 6868 hoặc chọn “Đăng ký tư vấn miễn phí” để được hỗ trợ.';
      log.appendChild(botMsg);
      log.scrollTop = log.scrollHeight;
    }

    toggle.addEventListener('click', function () {
      panel.hidden = !panel.hidden;
      if (!panel.hidden) input.focus();
    });

    if (closeBtn) {
      closeBtn.addEventListener('click', function () { panel.hidden = true; });
    }

    document.querySelectorAll('[data-quick-ask]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        ask(btn.dataset.quickAsk || '');
      });
    });

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      ask(input.value);
      input.value = '';
    });
  }

  function initZaloButton() {
    var zaloBtn = document.getElementById('zalo-btn');
    if (!zaloBtn) return;

    zaloBtn.addEventListener('click', function () {
      showToast('Zalo OA: “STTech Hỗ trợ Giáo dục” — Tư vấn miễn phí trực tuyến.');
    });
  }

  window.STTechUI = { showToast: showToast };

  document.addEventListener('DOMContentLoaded', function () {
    initMobileDrawer();
    initProductsDropdown();
    initQuickChat();
    initZaloButton();
  });
})();
