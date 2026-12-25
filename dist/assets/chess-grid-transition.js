/*!
 * ChessGridTransition — vanilla JS port of the Hyperiux Vault component
 * (https://vault.hyperiux.com) with identical layout, stagger, overlap,
 * easing curves (GSAP power2.out / power2.in / power1.out), and reduced-motion behavior.
 */
(function () {
  "use strict";

  var STORAGE_KEY = "cgt-pending";
  var PENDING_TTL_MS = 10000;
  var DEFAULT_GRID_SIZE = 8;
  var DEFAULT_DURATION = 1;
  // Overlap hides hairline seams between blocks
  var OVERLAP = 2;
  var REDUCED_MOTION_FADE = 0.2;

  var ROUTE_COLORS = {
    "/": "#7e22ce", // Tailwind purple-700 (matches site #8427de)
    "/about-me": "#059669", // Tailwind emerald-600 (matches site #039754)
    "/projects": "#fbbf24", // Tailwind amber-400 (matches site #f4ac28)
  };
  var DEFAULT_COLOR = ROUTE_COLORS["/"];

  var config = {
    gridSize: DEFAULT_GRID_SIZE,
    duration: DEFAULT_DURATION,
    color: null, // Optional global override; otherwise uses route-based Tailwind colors
  };

  function getColorForPath(pathname) {
    if (config.color) return config.color;
    var p = normalizePath(pathname || location.pathname);
    if (ROUTE_COLORS[p]) return ROUTE_COLORS[p];
    if (p.indexOf("/projects/") === 0) return ROUTE_COLORS["/projects"];
    return DEFAULT_COLOR;
  }

  function applyColor(color) {
    var nextColor = color || DEFAULT_COLOR;
    document.documentElement.style.setProperty("--cgt-color", nextColor);
    for (var i = 0; i < cells.length; i++) {
      cells[i].style.backgroundColor = nextColor;
    }
    return nextColor;
  }

  function clampNumber(value, min, max, fallback) {
    var next = Number(value);
    if (!Number.isFinite(next)) return fallback;
    return Math.min(max, Math.max(min, next));
  }

  function prefersReducedMotion() {
    if (typeof window === "undefined" || !window.matchMedia) return false;
    return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  }

  function getLayout() {
    var width = window.innerWidth;
    if (width <= 639) return "mobile";
    if (width <= 1025) return "tablet";
    return "desktop";
  }

  function getGridMetrics() {
    var layout = getLayout();
    var cols = Math.round(clampNumber(config.gridSize, 4, 16, DEFAULT_GRID_SIZE));
    var rows =
      layout === "mobile"
        ? Math.max(4, Math.round(cols * 1.125))
        : layout === "tablet"
          ? Math.max(4, Math.round(cols * 1.25))
          : Math.max(2, Math.round(cols * 0.5));
    var widthScale = layout === "mobile" ? 1.6 : 1;
    var safeDuration = clampNumber(config.duration, 0.25, 3, DEFAULT_DURATION);
    return {
      layout: layout,
      cols: cols,
      rows: rows,
      widthScale: widthScale,
      safeDuration: safeDuration,
    };
  }

  // Exact GSAP easing equivalents
  function easePower2Out(t) {
    return 1 - Math.pow(1 - t, 3);
  }

  function easePower2In(t) {
    return Math.pow(t, 3);
  }

  function easePower1Out(t) {
    return 1 - Math.pow(1 - t, 2);
  }

  var overlay = null;
  var cells = [];
  var currentMetrics = null;
  var rafId = 0;
  var isTransitioning = false;
  var safetyTimer = 0;

  function stopAnimation() {
    if (rafId) {
      cancelAnimationFrame(rafId);
      rafId = 0;
    }
    if (safetyTimer) {
      clearTimeout(safetyTimer);
      safetyTimer = 0;
    }
  }

  function setCellXPercent(cell, xPercent) {
    cell.style.transform = "translate3d(" + xPercent + "%, 0, 0)";
  }

  function parkCellsLeft() {
    var cols = currentMetrics.cols;
    for (var i = 0; i < cells.length; i++) {
      setCellXPercent(cells[i], -((i % cols) + 2) * 100);
    }
  }

  function parkCellsCovering() {
    for (var i = 0; i < cells.length; i++) {
      setCellXPercent(cells[i], 0);
    }
  }

  function buildGrid(coverInitially) {
    if (!overlay) {
      overlay = document.getElementById("cgt-overlay");
      if (!overlay) {
        overlay = document.createElement("div");
        overlay.id = "cgt-overlay";
        overlay.setAttribute("aria-hidden", "true");
        document.body.appendChild(overlay);
      }
    }

    currentMetrics = getGridMetrics();
    var cols = currentMetrics.cols;
    var rows = currentMetrics.rows;
    var widthScale = currentMetrics.widthScale;

    var frag = document.createDocumentFragment();
    cells = [];
    for (var index = 0; index < cols * rows; index++) {
      var col = index % cols;
      var row = Math.floor(index / cols);
      var span = document.createElement("span");
      span.className = "cgt-cell";
      if (config.color) {
        span.style.backgroundColor = config.color;
      }
      span.style.width = "calc(100% / " + cols + " * " + widthScale + " + " + OVERLAP + "px)";
      span.style.height = "calc(100% / " + rows + " + " + OVERLAP + "px)";
      span.style.left = "calc(" + col + " * 100% / " + cols + " * " + widthScale + " - " + OVERLAP / 2 + "px)";
      span.style.top = "calc(" + row + " * 100% / " + rows + " - " + OVERLAP / 2 + "px)";
      cells.push(span);
      frag.appendChild(span);
    }

    overlay.innerHTML = "";
    overlay.appendChild(frag);
    if (coverInitially) {
      parkCellsCovering();
    } else {
      parkCellsLeft();
    }
    overlay.classList.remove("cgt-unmounted");
    overlay.classList.add("cgt-ready");
  }

  function readPendingData() {
    try {
      var raw = sessionStorage.getItem(STORAGE_KEY);
      if (!raw) return null;
      var data = JSON.parse(raw);
      if (!data || typeof data.ts !== "number") return null;
      if (Date.now() - data.ts >= PENDING_TTL_MS) return null;
      return data;
    } catch (err) {
      return null;
    }
  }

  function writePendingFlag(color) {
    try {
      sessionStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({ ts: Date.now(), from: location.pathname, color: color || getColorForPath(location.pathname) })
      );
    } catch (err) {}
  }

  function clearPendingFlag() {
    try {
      sessionStorage.removeItem(STORAGE_KEY);
    } catch (err) {}
  }

  function getMain() {
    return document.getElementById("main");
  }

  function runTimeline(tasks, onComplete) {
    stopAnimation();
    var totalEnd = 0;
    for (var i = 0; i < tasks.length; i++) {
      var end = tasks[i].delay + tasks[i].duration;
      if (end > totalEnd) totalEnd = end;
    }

    var startTime = performance.now();

    function frame(now) {
      var elapsed = (now - startTime) / 1000;
      for (var i = 0; i < tasks.length; i++) {
        var task = tasks[i];
        var local = elapsed - task.delay;
        if (local <= 0) {
          task.apply(0);
        } else if (local >= task.duration) {
          task.apply(1);
        } else {
          task.apply(task.ease(local / task.duration));
        }
      }

      if (elapsed < totalEnd) {
        rafId = requestAnimationFrame(frame);
      } else {
        rafId = 0;
        if (onComplete) onComplete();
      }
    }

    rafId = requestAnimationFrame(frame);
  }

  function addGridTasks(tasks, direction, safeDuration) {
    var cols = currentMetrics.cols;
    var rows = currentMetrics.rows;
    var cellDuration = 0.8 * safeDuration;

    for (var row = 0; row < rows; row++) {
      for (var col = 0; col < cols; col++) {
        (function (cell, colIndex, rowIndex) {
          if (!cell) return;
          var delay = rowIndex * 0.1 + colIndex * 0.1;

          if (direction === 1) {
            var fromX = (cols - colIndex + 1) * 100;
            setCellXPercent(cell, fromX);
            tasks.push({
              delay: delay,
              duration: cellDuration,
              ease: easePower2Out,
              apply: function (p) {
                setCellXPercent(cell, fromX * (1 - p));
              },
            });
          } else {
            var toX = -(colIndex + 2) * 100;
            setCellXPercent(cell, 0);
            tasks.push({
              delay: delay,
              duration: cellDuration,
              ease: easePower2In,
              apply: function (p) {
                setCellXPercent(cell, toX * p);
              },
            });
          }
        })(cells[row * cols + col], col, row);
      }
    }
  }

  function playLeave(onComplete, targetPath) {
    if (isTransitioning) return;
    isTransitioning = true;
    var activeColor = applyColor(getColorForPath(targetPath || location.pathname));
    buildGrid(false);
    applyColor(activeColor);

    var main = getMain();
    var reduced = prefersReducedMotion();
    var safeDuration = currentMetrics.safeDuration;
    var tasks = [];

    if (main) {
      main.setAttribute("aria-busy", "true");
    }

    if (reduced) {
      if (main) {
        tasks.push({
          delay: 0,
          duration: REDUCED_MOTION_FADE,
          ease: easePower1Out,
          apply: function (p) {
            main.style.opacity = String(1 - p);
          },
        });
      }
      runTimeline(tasks, function () {
        writePendingFlag(activeColor);
        if (onComplete) onComplete();
      });
      return;
    }

    if (main) {
      tasks.push({
        delay: 0,
        duration: 0.8 * safeDuration,
        ease: easePower1Out,
        apply: function (p) {
          main.style.opacity = String(1 - p);
        },
      });
    }

    addGridTasks(tasks, 1, safeDuration);

    runTimeline(tasks, function () {
      document.documentElement.classList.add("cgt-entering");
      writePendingFlag(activeColor);
      if (onComplete) onComplete();
    });
  }

  function playEnter(onComplete, targetPath, overrideColor) {
    var pending = readPendingData();
    var activeColor = applyColor(
      overrideColor || (pending && pending.color) || getColorForPath(targetPath || location.pathname)
    );
    clearPendingFlag();
    var root = document.documentElement;
    var main = getMain();
    var reduced = prefersReducedMotion();

    buildGrid(!reduced);
    applyColor(activeColor);

    if (main && (!document.activeElement || document.activeElement === document.body)) {
      main.classList.add("cgt-focus-target");
      main.setAttribute("tabindex", "-1");
      try {
        main.focus({ preventScroll: true });
      } catch (err) {}
    }

    var safeDuration = currentMetrics.safeDuration;
    var tasks = [];

    function cleanup() {
      root.classList.remove("cgt-entering", "cgt-reduced");
      if (main) {
        main.style.removeProperty("opacity");
        main.removeAttribute("aria-busy");
      }
      isTransitioning = false;
      if (onComplete) onComplete();
    }

    // Fail-safe so the page can never stay hidden if animation is throttled
    safetyTimer = setTimeout(cleanup, Math.ceil((safeDuration * 3 + 2) * 1000));

    if (reduced) {
      root.classList.add("cgt-reduced");
      if (main) {
        main.style.opacity = "0";
        tasks.push({
          delay: 0,
          duration: REDUCED_MOTION_FADE,
          ease: easePower1Out,
          apply: function (p) {
            main.style.opacity = String(p);
          },
        });
      }
      runTimeline(tasks, function () {
        stopAnimation();
        cleanup();
      });
      return;
    }

    if (main) {
      main.style.opacity = "0";
      tasks.push({
        delay: safeDuration,
        duration: 0.8 * safeDuration,
        ease: easePower1Out,
        apply: function (p) {
          main.style.opacity = String(p);
        },
      });
    }

    // Remove solid backing once individual cells cover the viewport
    root.classList.remove("cgt-entering");

    addGridTasks(tasks, -1, safeDuration);

    runTimeline(tasks, function () {
      stopAnimation();
      cleanup();
    });
  }

  function resetToIdle() {
    stopAnimation();
    clearPendingFlag();
    isTransitioning = false;
    document.documentElement.classList.remove("cgt-entering", "cgt-reduced");
    var main = getMain();
    if (main) {
      main.style.removeProperty("opacity");
      main.removeAttribute("aria-busy");
    }
    buildGrid(false);
  }

  var STATIC_ROUTES = {
    "/": true,
    "/about-me": true,
    "/projects": true,
  };

  function normalizePath(pathname) {
    var clean = pathname.replace(/\/+$/, "");
    return clean || "/";
  }

  var bypassNextClick = false;
  var spaNavigating = false;

  function findAnchor(e) {
    if (typeof e.composedPath === "function") {
      var path = e.composedPath();
      for (var i = 0; i < path.length; i++) {
        var el = path[i];
        if (el && el.nodeType === 1 && el.tagName === "A" && el.hasAttribute("href")) {
          return el;
        }
      }
    }
    return e.target && e.target.closest ? e.target.closest("a[href]") : null;
  }

  function handleClick(e) {
    if (bypassNextClick) {
      bypassNextClick = false;
      return;
    }
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) {
      return;
    }
    var a = findAnchor(e);
    if (!a) return;
    if (a.target && a.target !== "_self") return;
    if (a.hasAttribute("download")) return;
    var href = a.getAttribute("href") || "";
    if (!href || href.charAt(0) === "#" || /^mailto:|^tel:|^javascript:/i.test(href)) return;

    var u;
    try {
      u = new URL(a.href, location.href);
    } catch (err) {
      return;
    }

    if (u.origin !== location.origin) return;
    if (
      normalizePath(u.pathname) === normalizePath(location.pathname) &&
      u.search === location.search
    ) {
      return;
    }

    // The static portfolio routes navigate immediately and use the shared CSS page reveal.
    // Keep the grid transition available for non-static Framer routes only.
    if (STATIC_ROUTES[normalizePath(u.pathname)]) return;

    e.preventDefault();
    e.stopPropagation();

    var isStatic = Boolean(STATIC_ROUTES[normalizePath(u.pathname)]);

    playLeave(function () {
      if (isStatic) {
        location.assign(u.href);
      } else {
        // Framer CMS SPA route (no standalone HTML file on disk):
        // let Framer swap the view behind the covered grid, then reveal.
        spaNavigating = true;
        bypassNextClick = true;
        try {
          a.click();
        } catch (err) {
          bypassNextClick = false;
          spaNavigating = false;
          location.assign(u.href);
          return;
        }
        setTimeout(function () {
          spaNavigating = false;
          playEnter(null, u.pathname, getColorForPath(u.pathname));
        }, 120);
      }
    }, u.pathname);
  }

  // Run immediately after <body> opens so entering cover is mounted before #main paints
  var pendingOnBoot = readPendingData();
  var isStaticPortfolioRoute = Boolean(STATIC_ROUTES[normalizePath(location.pathname)]);
  if (isStaticPortfolioRoute) {
    clearPendingFlag();
    document.documentElement.classList.remove("cgt-entering", "cgt-reduced");
  }
  var shouldEnter = !isStaticPortfolioRoute && (
    document.documentElement.classList.contains("cgt-entering") || Boolean(pendingOnBoot)
  );

  var bootColor = applyColor(
    (pendingOnBoot && pendingOnBoot.color) || getColorForPath(location.pathname)
  );
  buildGrid(shouldEnter && !prefersReducedMotion());
  applyColor(bootColor);

  if (shouldEnter) {
    isTransitioning = true;
    if (document.readyState === "loading") {
      document.addEventListener(
        "DOMContentLoaded",
        function () {
          playEnter(null, location.pathname, bootColor);
        },
        { once: true }
      );
    } else {
      requestAnimationFrame(function () {
        playEnter(null, location.pathname, bootColor);
      });
    }
  }

  // Window capture phase runs before document capture listeners and Framer SPA routing
  window.addEventListener("click", handleClick, true);

  // Safety net: if Framer navigates via pushState without going through an <a> click
  var origPushState = window.history.pushState;
  if (typeof origPushState === "function") {
    window.history.pushState = function (state, title, url) {
      var prevPath = normalizePath(location.pathname);
      var result = origPushState.apply(this, arguments);
      var nextPath = normalizePath(location.pathname);
      if (!spaNavigating && !isTransitioning && nextPath !== prevPath) {
        var nextColor = applyColor(getColorForPath(nextPath));
        buildGrid(!prefersReducedMotion());
        applyColor(nextColor);
        requestAnimationFrame(function () {
          playEnter(null, nextPath, nextColor);
        });
      }
      return result;
    };
  }

  // Restore cleanly from bfcache (browser Back/Forward)
  window.addEventListener("pageshow", function (event) {
    if (event.persisted) {
      resetToIdle();
    }
  });

  // Rebuild grid when crossing layout breakpoints while idle
  var resizeTimer = 0;
  window.addEventListener("resize", function () {
    if (isTransitioning) return;
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(function () {
      if (!isTransitioning) buildGrid(false);
    }, 100);
  });

  window.ChessGridTransition = {
    configure: function (opts) {
      if (!opts) return;
      if (opts.gridSize !== undefined) config.gridSize = opts.gridSize;
      if (opts.duration !== undefined) config.duration = opts.duration;
      if (opts.color !== undefined) {
        config.color = opts.color;
        applyColor(opts.color || getColorForPath(location.pathname));
      }
      if (!isTransitioning) {
        buildGrid(false);
        applyColor(getColorForPath(location.pathname));
      }
    },
    leave: playLeave,
    enter: playEnter,
    isTransitioning: function () {
      return isTransitioning;
    },
  };
})();
