/*!
 * Site Brand helper — hides the top .framer-qu8yxn ("Mrudul" / M logo) across all pages
 * while keeping assets/logo.jpg as the browser favicon & site metadata icon.
 */
(function () {
  "use strict";

  function hideTopLogo() {
    var containers = document.querySelectorAll(".framer-qu8yxn");
    for (var i = 0; i < containers.length; i++) {
      if (containers[i].dataset.cgtBrandHidden === "true" && !containers[i].querySelector(".cgt-brand-logo-link")) continue;
      containers[i].style.display = "none";
      var existing = containers[i].querySelector(".cgt-brand-logo-link");
      if (existing && existing.parentNode) {
        existing.parentNode.removeChild(existing);
      }
      containers[i].dataset.cgtBrandHidden = "true";
    }
    return containers.length > 0;
  }

  function boot() {
    if (hideTopLogo() || typeof MutationObserver === "undefined") return;

    var pending = 0;
    var mo = new MutationObserver(function () {
      if (pending) return;
      pending = requestAnimationFrame(function () {
        pending = 0;
        if (hideTopLogo()) mo.disconnect();
      });
    });
    mo.observe(document.body, { childList: true, subtree: true });
    if (hideTopLogo()) {
      mo.disconnect();
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot, { once: true });
  } else {
    boot();
  }
})();
