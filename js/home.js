/* ==========================================================================
   Home Page: 8 Core Products Pagination (4 cards per page)
   ========================================================================== */

document.addEventListener('DOMContentLoaded', function () {
  var cards = Array.from(document.querySelectorAll('[data-product-card]'));
  var prevBtn = document.getElementById('products-prev');
  var nextBtn = document.getElementById('products-next');
  var dots = Array.from(document.querySelectorAll('[data-products-dot]'));

  if (!cards.length || !prevBtn || !nextBtn) return;

  var pageSize = 4;
  var currentPage = 0;
  var totalPages = Math.ceil(cards.length / pageSize);

  function renderPage(page) {
    currentPage = Math.max(0, Math.min(page, totalPages - 1));
    var start = currentPage * pageSize;
    var end = start + pageSize;

    cards.forEach(function (card, index) {
      card.hidden = index < start || index >= end;
    });

    prevBtn.disabled = currentPage === 0;
    nextBtn.disabled = currentPage === totalPages - 1;

    dots.forEach(function (dot, index) {
      var active = index === currentPage;
      dot.classList.toggle('is-active', active);
      dot.setAttribute('aria-selected', String(active));
    });
  }

  prevBtn.addEventListener('click', function () { renderPage(currentPage - 1); });
  nextBtn.addEventListener('click', function () { renderPage(currentPage + 1); });
  dots.forEach(function (dot) {
    dot.addEventListener('click', function () {
      renderPage(Number(dot.dataset.productsDot || 0));
    });
  });

  renderPage(0);
});
