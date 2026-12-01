// Email chooser. Any mailto: link opens a small panel with Gmail, Outlook,
// the default mail app, and a copy button, so it works whatever the visitor uses.
(function () {
  var links = document.querySelectorAll('a[href^="mailto:"]');
  if (!links.length || !window.HTMLDialogElement) return;

  var dlg = document.createElement('dialog');
  dlg.className = 'mail-pop';
  document.body.appendChild(dlg);

  function build(to) {
    var enc = encodeURIComponent(to);
    dlg.innerHTML =
      '<p class="mail-pop-title">Email me</p>' +
      '<p class="mail-pop-addr">' + to + '</p>' +
      '<div class="mail-pop-opts">' +
        '<a href="https://mail.google.com/mail/?view=cm&fs=1&to=' + enc + '" target="_blank" rel="noopener">Gmail</a>' +
        '<a href="https://outlook.office.com/mail/deeplink/compose?to=' + enc + '" target="_blank" rel="noopener">Outlook</a>' +
        '<a href="mailto:' + to + '" data-native>Apple Mail or default app</a>' +
        '<button type="button" data-copy>Copy address</button>' +
      '</div>' +
      '<button type="button" class="mail-pop-close" data-close aria-label="Close">&times;</button>';
    dlg.querySelector('[data-copy]').addEventListener('click', function () {
      var b = this;
      function done() { b.textContent = 'Copied'; setTimeout(function () { b.textContent = 'Copy address'; }, 1600); }
      if (navigator.clipboard) { navigator.clipboard.writeText(to).then(done, done); }
      else {
        var r = document.createRange(); r.selectNodeContents(dlg.querySelector('.mail-pop-addr'));
        var s = window.getSelection(); s.removeAllRanges(); s.addRange(r);
        try { document.execCommand('copy'); } catch (e) {}
        done();
      }
    });
    dlg.querySelector('[data-close]').addEventListener('click', function () { dlg.close(); });
    var opts = dlg.querySelectorAll('.mail-pop-opts a');
    for (var i = 0; i < opts.length; i++) opts[i].addEventListener('click', function () { dlg.close(); });
  }

  dlg.addEventListener('click', function (e) { if (e.target === dlg) dlg.close(); });

  for (var i = 0; i < links.length; i++) {
    links[i].addEventListener('click', function (e) {
      e.preventDefault();
      build(this.getAttribute('href').replace(/^mailto:/, '').split('?')[0]);
      dlg.showModal();
    });
  }
})();
