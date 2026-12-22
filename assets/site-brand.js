/*!
 * Site Brand helper — hides the top .framer-qu8yxn ("Mrudul" / M logo) across all pages
 * while keeping assets/logo.jpg as the browser favicon & site metadata icon.
 */
(function () {
  "use strict";

  function hideTopLogo() {
    var containers = document.querySelectorAll(".framer-qu8yxn");
    for (var i = 0; i < containers.length; i++) {
      containers[i].style.display = "none";
      var existing = containers[i].querySelector(".cgt-brand-logo-link");
      if (existing && existing.parentNode) {
        existing.parentNode.removeChild(existing);
      }
    }
  }

  function boot() {
    hideTopLogo();
    if (typeof MutationObserver !== "undefined") {
      var mo = new MutationObserver(hideTopLogo);
      mo.observe(document.body, { childList: true, subtree: true });
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot, { once: true });
  } else {
    boot();
  }
})();
