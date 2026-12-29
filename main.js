// Khylee Hollins-Greene | portfolio
// 1) Footer year.
// 2) Click any photo (a button with class "zoom") to see it larger. Press Esc or click Close.
// 3) Dropdowns: "Open everything" / "Close everything" buttons, and links that jump to a project
//    (for example #pullup) open that project's dropdown first.

(function () {
  var year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();

  // ---------- photo viewer ----------
  var dialog = document.getElementById('lightbox');
  var bigImg = document.getElementById('lb-img');
  var caption = document.getElementById('lb-cap');
  var closeBtn = document.getElementById('lb-close');

  // ---------- dropdown helpers ----------
  function setAll(containerSelector, open) {
    var box = document.querySelector(containerSelector);
    if (!box) return;
    box.querySelectorAll('details').forEach(function (d) { d.open = open; });
  }

  function openTarget(id, scroll) {
    if (!id) return;
    var el = document.getElementById(id);
    if (!el) return;
    var node = el;
    while (node) {                       // open the item and every dropdown around it
      if (node.tagName === 'DETAILS') node.open = true;
      node = node.parentElement;
    }
    if (scroll) {
      setTimeout(function () { el.scrollIntoView({ behavior: 'auto', block: 'start' }); }, 30);
    }
  }

  document.addEventListener('click', function (e) {
    var openBtn = e.target.closest('[data-acc-open]');
    if (openBtn) { setAll(openBtn.getAttribute('data-acc-open'), true); return; }
    var closeAll = e.target.closest('[data-acc-close]');
    if (closeAll) { setAll(closeAll.getAttribute('data-acc-close'), false); return; }

    var link = e.target.closest('a[href^="#"]');
    if (link && link.getAttribute('href').length > 1) {
      openTarget(link.getAttribute('href').slice(1), false);
    }

    var btn = e.target.closest('button.zoom');
    if (btn && dialog && typeof dialog.showModal === 'function') {
      var img = btn.querySelector('img');
      var fig = btn.closest('figure');
      var cap = fig ? fig.querySelector('figcaption') : null;
      bigImg.src = img.getAttribute('src');
      bigImg.alt = img.getAttribute('alt') || '';
      caption.textContent = cap ? cap.textContent : '';
      dialog.showModal();
      return;
    }
    if (dialog && (e.target === dialog || e.target === closeBtn)) dialog.close();
  });

  // open the right dropdown when the page loads with #something or the hash changes
  window.addEventListener('hashchange', function () { openTarget(location.hash.slice(1), true); });
  if (location.hash.length > 1) openTarget(location.hash.slice(1), true);
})();
