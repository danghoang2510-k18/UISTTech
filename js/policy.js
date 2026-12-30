/* ==========================================================================
   Policy Page: Active Table-of-Contents Highlight on Scroll
   ========================================================================== */

document.addEventListener('DOMContentLoaded', function () {
  var links = Array.from(document.querySelectorAll('.toc-link'));
  var sections = Array.from(document.querySelectorAll('.policy-section[id]'));
  if (!links.length || !sections.length || !('IntersectionObserver' in window)) return;

  function setActive(id) {
    links.forEach(function (link) {
      link.classList.toggle('is-active', link.getAttribute('href') === '#' + id);
    });
  }

  var observer = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) setActive(entry.target.id);
      });
    },
    { rootMargin: '-120px 0px -60% 0px', threshold: 0 }
  );

  sections.forEach(function (section) { observer.observe(section); });
  setActive(sections[0].id);
});
