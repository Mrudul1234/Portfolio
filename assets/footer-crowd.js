/*!
 * Skiper39 CrowdCanvas + WhiteContactOrbitButton ("Get in touch") for the site footer
 */
(function () {
  "use strict";

  var SPRITE_SRC =
    "https://cdn.21st.dev/assets/localized/abdb8990a7bef8c2f5af3e45f0a3c969c4b0603fba8be92e81347de4ea4e1ed7.png";
  var ROWS = 15;
  var COLS = 7;

  function randomRange(min, max) {
    return min + Math.random() * (max - min);
  }

  function randomIndex(array) {
    return (randomRange(0, array.length) | 0);
  }

  function removeFromArray(array, i) {
    return array.splice(i, 1)[0];
  }

  function removeItemFromArray(array, item) {
    var idx = array.indexOf(item);
    if (idx !== -1) removeFromArray(array, idx);
  }

  function removeRandomFromArray(array) {
    return removeFromArray(array, randomIndex(array));
  }

  function prefersReducedMotion() {
    return Boolean(
      window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches
    );
  }

  function easePower2In(t) {
    return t * t * t;
  }

  function mountGetInTouchButton(footer) {
    if (footer.querySelector(".cgt-get-in-touch-wrap")) return;
    var box = footer.querySelector(".framer-7judbf");
    if (!box) return;

    var wrap = document.createElement("div");
    wrap.className = "cgt-get-in-touch-wrap";

    var btn = document.createElement("button");
    btn.type = "button";
    btn.className = "cgt-orbit-btn";
    btn.setAttribute("aria-expanded", "false");
    btn.setAttribute("aria-label", "Get in touch");
    btn.innerHTML =
      '<span class="cgt-orbit-label">Get in touch</span>' +
      '<span class="cgt-orbit-circle" aria-hidden="true">' +
      '<span class="cgt-orbit-circle-bg"></span>' +
      '<svg class="cgt-orbit-arrow" width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round">' +
      '<path d="M5 12h14"></path>' +
      '<path d="m12 5 7 7-7 7"></path>' +
      "</svg>" +
      "</span>";

    btn.addEventListener("click", function () {
      var isOpen = footer.getAttribute("data-contact-open") === "true";
      var nextOpen = !isOpen;
      footer.setAttribute("data-contact-open", nextOpen ? "true" : "false");
      btn.setAttribute("aria-expanded", nextOpen ? "true" : "false");
    });

    wrap.appendChild(btn);
    footer.insertBefore(wrap, box);
  }

  function initCrowdOnFooter(footer, img) {
    if (footer.querySelector("canvas.cgt-crowd-canvas")) return;

    var canvas = document.createElement("canvas");
    canvas.className = "cgt-crowd-canvas";
    canvas.setAttribute("aria-hidden", "true");
    footer.insertBefore(canvas, footer.firstChild);

    var ctx = canvas.getContext("2d");
    if (!ctx) return;

    var stage = { width: 0, height: 0 };
    var allPeeps = [];
    var availablePeeps = [];
    var crowd = [];
    var lastTime = 0;
    var animationFrame = 0;
    var isVisible = false;

    function createPeeps() {
      var width = img.naturalWidth;
      var height = img.naturalHeight;
      if (!width || !height) return;
      var total = ROWS * COLS;
      var rectWidth = width / ROWS;
      var rectHeight = height / COLS;

      allPeeps.length = 0;
      for (var i = 0; i < total; i++) {
        allPeeps.push({
          image: img,
          rect: [
            (i % ROWS) * rectWidth,
            ((i / ROWS) | 0) * rectHeight,
            rectWidth,
            rectHeight,
          ],
          width: rectWidth,
          height: rectHeight,
          x: 0,
          y: 0,
          anchorY: 0,
          scaleX: 1,
          startX: 0,
          endX: 0,
          startY: 0,
          elapsed: 0,
          duration: 10,
          timeScale: 1,
        });
      }
    }

    function resetPeep(peep) {
      var direction = Math.random() > 0.5 ? 1 : -1;
      var drawScale = stage.width < 640 ? 0.92 : 1.12;
      var scaledH = peep.height * drawScale;
      var scaledW = peep.width * drawScale;

      // Anchor front row flush against the very bottom edge of the footer (compensating for sprite cell padding)
      var bottomY = stage.height - scaledH + Math.round(scaledH * 0.16);
      var topY = Math.max(12, stage.height - scaledH - Math.round(scaledH * 0.48));
      var t = easePower2In(Math.random());
      var startY = bottomY - (bottomY - topY) * t;
      var startX;
      var endX;

      if (direction === 1) {
        startX = -scaledW;
        endX = stage.width;
        peep.scaleX = drawScale;
      } else {
        startX = stage.width + scaledW;
        endX = 0;
        peep.scaleX = -drawScale;
      }

      peep.x = startX;
      peep.y = startY;
      peep.anchorY = startY;
      peep.startX = startX;
      peep.endX = endX;
      peep.startY = startY;
      peep.drawScale = drawScale;
      peep.duration = 10;
      peep.timeScale = randomRange(0.5, 1.5);
      peep.elapsed = 0;
    }

    function addPeepToCrowd(initialProgress) {
      var peep = removeRandomFromArray(availablePeeps);
      resetPeep(peep);
      if (typeof initialProgress === "number") {
        peep.elapsed = initialProgress * peep.duration;
      }
      crowd.push(peep);
      crowd.sort(function (a, b) {
        return a.anchorY - b.anchorY;
      });
      return peep;
    }

    function initCrowd() {
      while (availablePeeps.length) {
        addPeepToCrowd(Math.random());
      }
    }

    function updatePeep(peep, dt) {
      peep.elapsed += dt * peep.timeScale;
      if (peep.elapsed >= peep.duration) {
        removeItemFromArray(crowd, peep);
        availablePeeps.push(peep);
        addPeepToCrowd(0);
        return;
      }
      var progress = peep.elapsed / peep.duration;
      peep.x = peep.startX + (peep.endX - peep.startX) * progress;

      var yPhase = (peep.elapsed % 0.5) / 0.25;
      var yT = yPhase <= 1 ? yPhase : 2 - yPhase;
      var easedY = 0.5 - 0.5 * Math.cos(Math.PI * yT);
      peep.y = peep.startY - 10 * easedY;
    }

    function render() {
      var dpr = window.devicePixelRatio || 1;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.save();
      ctx.scale(dpr, dpr);

      for (var i = 0; i < crowd.length; i++) {
        var peep = crowd[i];
        ctx.save();
        ctx.translate(peep.x, peep.y);
        ctx.scale(peep.scaleX, peep.drawScale || 1.15);
        ctx.drawImage(
          peep.image,
          peep.rect[0],
          peep.rect[1],
          peep.rect[2],
          peep.rect[3],
          0,
          0,
          peep.width,
          peep.height
        );
        ctx.restore();
      }
      ctx.restore();
    }

    function adjustHeightOnly(newH) {
      var dpr = window.devicePixelRatio || 1;
      var deltaY = newH - stage.height;
      stage.height = newH;
      canvas.height = Math.round(newH * dpr);

      for (var i = 0; i < crowd.length; i++) {
        crowd[i].y += deltaY;
        crowd[i].anchorY += deltaY;
        crowd[i].startY += deltaY;
      }
      render();
    }

    function resize() {
      var w = canvas.clientWidth || footer.clientWidth || window.innerWidth;
      var h = canvas.clientHeight || footer.clientHeight || 520;
      if (w <= 0 || h <= 0) return;

      if (crowd.length > 0 && w === stage.width && h !== stage.height) {
        adjustHeightOnly(h);
        return;
      }

      var dpr = window.devicePixelRatio || 1;
      stage.width = w;
      stage.height = h;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);

      crowd.length = 0;
      availablePeeps.length = 0;
      for (var i = 0; i < allPeeps.length; i++) {
        availablePeeps.push(allPeeps[i]);
      }
      initCrowd();
      render();
    }

    function tick(now) {
      animationFrame = 0;
      if (!isVisible) return;

      var dt = lastTime ? Math.min(0.05, (now - lastTime) / 1000) : 0.016;
      lastTime = now;

      if (prefersReducedMotion() || footer.offsetParent === null) {
        return;
      }

      for (var i = crowd.length - 1; i >= 0; i--) {
        updatePeep(crowd[i], dt);
      }
      render();
      animationFrame = requestAnimationFrame(tick);
    }

    function stopLoop() {
      if (animationFrame) cancelAnimationFrame(animationFrame);
      animationFrame = 0;
      lastTime = 0;
    }

    function startLoop() {
      if (!isVisible || prefersReducedMotion() || animationFrame) return;
      lastTime = 0;
      animationFrame = requestAnimationFrame(tick);
    }

    createPeeps();
    resize();

    if (typeof IntersectionObserver !== "undefined") {
      var visibilityObserver = new IntersectionObserver(function (entries) {
        for (var i = 0; i < entries.length; i++) {
          if (entries[i].target !== footer) continue;
          isVisible = entries[i].isIntersecting && entries[i].intersectionRatio > 0;
          if (isVisible) {
            render();
            startLoop();
          } else {
            stopLoop();
          }
        }
      }, { threshold: 0 });
      visibilityObserver.observe(footer);
    } else {
      isVisible = true;
      startLoop();
    }

    window.addEventListener("resize", resize);
    if (typeof ResizeObserver !== "undefined") {
      var ro = new ResizeObserver(function () {
        if (canvas.clientWidth !== stage.width || canvas.clientHeight !== stage.height) {
          resize();
        }
      });
      ro.observe(footer);
    }
  }

  function enhanceAllFooters(img) {
    var footers = document.querySelectorAll("footer.framer-8mqpo");
    if (!footers.length) return false;

    var complete = true;
    for (var i = 0; i < footers.length; i++) {
      mountGetInTouchButton(footers[i]);
      if (img) initCrowdOnFooter(footers[i], img);
      if (!footers[i].querySelector("canvas.cgt-crowd-canvas")) complete = false;
    }
    return complete;
  }

  function boot() {
    enhanceAllFooters(null);

    var img = new Image();
    img.crossOrigin = "anonymous";
    var pending = 0;
    var footerObserver = null;
    if (typeof MutationObserver !== "undefined") {
      footerObserver = new MutationObserver(function () {
        if (pending) return;
        pending = requestAnimationFrame(function () {
          pending = 0;
          var sprite =
            img.complete && img.naturalWidth && img.naturalHeight ? img : null;
          enhanceAllFooters(sprite);
        });
      });
      footerObserver.observe(document.body, { childList: true, subtree: true });
    }

    img.onload = function () {
      enhanceAllFooters(img);
    };
    img.src = SPRITE_SRC;
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot, { once: true });
  } else {
    boot();
  }
})();
