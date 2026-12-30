/* ==========================================================================
   Article Detail Page: Dynamic Content by ?id=<slug>
   ========================================================================== */

document.addEventListener('DOMContentLoaded', function () {
  var articles = (window.STTechData && window.STTechData.articles) || [];
  if (!articles.length) return;

  var params = new URLSearchParams(window.location.search);
  var requestedId = params.get('id');
  var article = articles.find(function (item) {
    return item.id === requestedId;
  });

  // Có id trên URL nhưng không có bài viết tương ứng: chuyển sang trang 404
  if (!article && requestedId) {
    window.location.replace('./404.html');
    return;
  }
  article = article || articles[0];

  var catEl = document.getElementById('article-category');
  var metaEl = document.getElementById('article-meta');
  var titleEl = document.getElementById('article-title');
  var imgEl = document.getElementById('article-image');
  var leadEl = document.getElementById('article-lead');
  var bodyEl = document.getElementById('article-paragraphs');
  var ctaEl = document.getElementById('article-cta-text');
  var relatedEl = document.getElementById('related-articles');

  document.title = article.title + ' — STTech';

  if (catEl) {
    catEl.textContent = article.category;
    catEl.className = 'badge ' + article.badgeClass;
  }
  if (metaEl) metaEl.textContent = article.date + ' • ' + article.readTime;
  if (titleEl) titleEl.textContent = article.title;
  if (imgEl) {
    imgEl.src = article.image;
    imgEl.alt = article.imageAlt;
  }
  if (leadEl) leadEl.textContent = article.summary;
  if (ctaEl) ctaEl.textContent = article.ctaText;

  if (bodyEl) {
    bodyEl.innerHTML = '';
    article.paragraphs.forEach(function (text) {
      var p = document.createElement('p');
      p.textContent = text;
      bodyEl.appendChild(p);
    });
  }

  if (relatedEl) {
    relatedEl.innerHTML = '';
    articles
      .filter(function (item) { return item.id !== article.id; })
      .forEach(function (item) {
        var link = document.createElement('a');
        link.href = './bai-viet.html?id=' + encodeURIComponent(item.id);
        link.className = 'related-card';

        var meta = document.createElement('div');
        meta.className = 'label-sm text-brand mb-sm';
        meta.textContent = item.category + ' • ' + item.date;

        var title = document.createElement('h3');
        title.className = 'title-md';
        title.textContent = item.title;

        link.appendChild(meta);
        link.appendChild(title);
        relatedEl.appendChild(link);
      });
  }
});
