// Mail links. The href stays mailto: so a configured mail app opens as usual.
// If nothing takes the click (common in Chrome with no email handler set),
// the page keeps focus, so we open a Gmail compose window instead.
(function () {
  var links = document.querySelectorAll('a[href^="mailto:"]');
  for (var i = 0; i < links.length; i++) {
    links[i].addEventListener('click', function (e) {
      var to = this.getAttribute('href').replace(/^mailto:/, '').split('?')[0];
      var t0 = Date.now();
      setTimeout(function () {
        // A mail app stealing focus or the tab being hidden means mailto worked.
        if (document.hasFocus() && !document.hidden && Date.now() - t0 < 1500) {
          window.open('https://mail.google.com/mail/?view=cm&fs=1&to=' + encodeURIComponent(to), '_blank', 'noopener');
        }
      }, 700);
    });
  }
})();
