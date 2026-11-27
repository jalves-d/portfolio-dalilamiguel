// Visor de imágenes: abre los enlaces .zoom en un <dialog>, con flechas y Esc.
(function () {
  var dlg = document.querySelector('.lb');
  var links = Array.prototype.slice.call(document.querySelectorAll('a.zoom'));
  if (!dlg || !links.length || typeof dlg.showModal !== 'function') return;
  var img = dlg.querySelector('img'), cap = dlg.querySelector('figcaption'), cur = 0, opener = null;
  function show(i) {
    cur = (i + links.length) % links.length;
    var a = links[cur];
    img.src = a.getAttribute('href');
    img.alt = a.querySelector('img') ? a.querySelector('img').alt : '';
    cap.textContent = a.getAttribute('data-cap') || '';
  }
  links.forEach(function (a, i) {
    a.addEventListener('click', function (ev) {
      ev.preventDefault(); opener = a; show(i); dlg.showModal();
    });
  });
  dlg.querySelector('.lb-prev').addEventListener('click', function () { show(cur - 1); });
  dlg.querySelector('.lb-next').addEventListener('click', function () { show(cur + 1); });
  dlg.querySelector('.lb-close').addEventListener('click', function () { dlg.close(); });
  dlg.addEventListener('click', function (ev) { if (ev.target === dlg || ev.target.tagName === 'FIGURE') dlg.close(); });
  dlg.addEventListener('close', function () { if (opener) opener.focus(); });
  document.addEventListener('keydown', function (ev) {
    if (!dlg.open) return;
    if (ev.key === 'ArrowRight') show(cur + 1);
    if (ev.key === 'ArrowLeft') show(cur - 1);
  });
})();
