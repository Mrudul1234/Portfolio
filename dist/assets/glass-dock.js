/*!
 * GlassDock — 3-item Liquid Glass Dock with spring physics & site-matched colors
 * Items: Home (Purple), About me (Green), Projects (Yellow/Amber)
 */
(function () {
  "use strict";

  var DEFAULT_DOCK_SETTINGS = {
    magnification: 1.26,
    influenceRadius: 135,
    maxLift: 12,
    reflectionOpacity: 0.72,
    enableBounce: true,
  };

  var SQUIRCLE_PATH =
    "M 31 6 H 89 C 105.5 6 114 14.5 114 31 V 89 C 114 105.5 105.5 114 89 114 H 31 C 14.5 114 6 105.5 6 89 V 31 C 6 14.5 14.5 6 31 6 Z";

  var uidCounter = 0;

  function nextUid() {
    uidCounter += 1;
    return "gd" + uidCounter;
  }

  function normalizePath(p) {
    var clean = (p || "/").replace(/\/+$/, "");
    return clean || "/";
  }

  function getRoutePrefix() {
    var p = normalizePath(location.pathname);
    return p === "/" ? "./" : "../";
  }

  function getActiveDockId() {
    var p = normalizePath(location.pathname);
    if (p === "/about-me") return "about";
    if (p === "/projects" || p.indexOf("/projects/") === 0) return "projects";
    return "home";
  }

  function computeProximityIntensity(distance, influenceRadius) {
    if (influenceRadius <= 0) return 0;
    var s = Math.max(0, 1 - Math.abs(distance) / influenceRadius);
    return s * s * (3 - 2 * s);
  }

  function writeDockIconTargets(params) {
    var count = params.count;
    var baseSize = params.baseSize;
    var gap = params.gap;
    var pointerX = params.pointerX;
    var settings = params.settings;
    var outScales = params.outScales;
    var outLifts = params.outLifts;
    var outZIndices = params.outZIndices;

    if (pointerX === null || settings.magnification <= 1.001) {
      for (var i = 0; i < count; i++) {
        outScales[i] = 1;
        outLifts[i] = 0;
        outZIndices[i] = 3;
      }
      return;
    }

    var step = baseSize + gap;
    var scaleDelta = settings.magnification - 1;

    for (var j = 0; j < count; j++) {
      var iconCenterX = j * step + baseSize / 2;
      var distance = pointerX - iconCenterX;
      var intensity = computeProximityIntensity(distance, settings.influenceRadius);
      outScales[j] = 1 + scaleDelta * intensity;
      outLifts[j] = -settings.maxLift * intensity;
      outZIndices[j] = 3 + Math.round(10 * intensity);
    }
  }

  function stepSpring(value, velocity, target, dtSeconds, options) {
    var stiffness = (options && options.stiffness) || 460;
    var damping = (options && options.damping) || 36;
    var valueThreshold = (options && options.valueThreshold) || 0.0005;
    var velocityThreshold = (options && options.velocityThreshold) || 0.001;

    var clampedDt = Math.min(0.032, Math.max(0.001, dtSeconds));
    var subDt = clampedDt * 0.5;
    var x = value;
    var v = velocity;

    for (var s = 0; s < 2; s++) {
      var force = (target - x) * stiffness;
      var accel = force - v * damping;
      v += accel * subDt;
      x += v * subDt;
    }

    if (Math.abs(target - x) < valueThreshold && Math.abs(v) < velocityThreshold) {
      return { value: target, velocity: 0, settled: true };
    }
    return { value: x, velocity: v, settled: false };
  }

  function computeDockLayoutMetrics(viewportWidth) {
    if (viewportWidth >= 900) {
      return { baseSize: 52, gap: 10 };
    }
    if (viewportWidth >= 640) {
      return { baseSize: 46, gap: 8 };
    }
    return { baseSize: 40, gap: 6 };
  }

  function buildSquircleShell(opts, innerMarkup) {
    var uid = nextUid();
    return (
      '<svg viewBox="0 0 120 120" class="dock-icon-svg" aria-hidden="true">' +
      "<defs>" +
      '<linearGradient id="' + uid + '-bg" x1="0" y1="0" x2="0.15" y2="1">' +
      '<stop offset="0%" stop-color="' + opts.topColor + '" />' +
      '<stop offset="52%" stop-color="' + opts.midColor + '" />' +
      '<stop offset="100%" stop-color="' + opts.bottomColor + '" />' +
      "</linearGradient>" +
      '<linearGradient id="' + uid + '-rim" x1="0" y1="0" x2="0" y2="1">' +
      '<stop offset="0%" stop-color="' + opts.rimColor + '" />' +
      '<stop offset="28%" stop-color="rgba(255,255,255,0.16)" />' +
      '<stop offset="75%" stop-color="rgba(255,255,255,0.03)" />' +
      '<stop offset="100%" stop-color="rgba(0,0,0,0.28)" />' +
      "</linearGradient>" +
      '<radialGradient id="' + uid + '-topglow" cx="0.5" cy="0.06" r="0.65">' +
      '<stop offset="0%" stop-color="rgba(255,255,255,0.24)" />' +
      '<stop offset="100%" stop-color="rgba(255,255,255,0)" />' +
      "</radialGradient>" +
      '<clipPath id="' + uid + '-clip"><path d="' + SQUIRCLE_PATH + '" /></clipPath>' +
      "</defs>" +
      '<path d="' + SQUIRCLE_PATH + '" transform="translate(0.9, 6.5) scale(0.985)" fill="rgba(8, 10, 26, 0.14)" />' +
      '<path d="' + SQUIRCLE_PATH + '" transform="translate(0, 3.8)" fill="rgba(8, 10, 26, 0.26)" />' +
      '<path d="' + SQUIRCLE_PATH + '" fill="url(#' + uid + '-bg)" />' +
      '<path d="' + SQUIRCLE_PATH + '" fill="url(#' + uid + '-topglow)" />' +
      '<g clip-path="url(#' + uid + '-clip)">' + innerMarkup(uid) + "</g>" +
      '<path d="' + SQUIRCLE_PATH + '" fill="none" stroke="url(#' + uid + '-rim)" stroke-width="2.1" />' +
      "</svg>"
    );
  }

  // 1. Home Icon — Purple (#8427de / #7e22ce)
  function renderHomeIcon() {
    return buildSquircleShell(
      {
        topColor: "#9333ea",
        midColor: "#8427de",
        bottomColor: "#581c87",
        rimColor: "rgba(233, 213, 255, 0.78)",
      },
      function (uid) {
        return (
          "<defs>" +
          '<linearGradient id="' + uid + '-tl" x1="0" y1="0" x2="0.2" y2="1"><stop offset="0%" stop-color="#f0abfc"/><stop offset="100%" stop-color="#c026d3"/></linearGradient>' +
          '<linearGradient id="' + uid + '-tr" x1="0" y1="0" x2="0.2" y2="1"><stop offset="0%" stop-color="#c4b5fd"/><stop offset="100%" stop-color="#7c3aed"/></linearGradient>' +
          '<linearGradient id="' + uid + '-bl" x1="0" y1="0" x2="0.2" y2="1"><stop offset="0%" stop-color="#fde68a"/><stop offset="100%" stop-color="#f4ac28"/></linearGradient>' +
          '<linearGradient id="' + uid + '-br" x1="0" y1="0" x2="0.2" y2="1"><stop offset="0%" stop-color="#6ee7b7"/><stop offset="100%" stop-color="#039754"/></linearGradient>' +
          "</defs>" +
          '<g fill="#1e063a" fill-opacity="0.42">' +
          '<rect x="23" y="26.5" width="33" height="33" rx="8.5" />' +
          '<rect x="64" y="26.5" width="33" height="33" rx="8.5" />' +
          '<rect x="23" y="67.5" width="33" height="33" rx="8.5" />' +
          '<rect x="64" y="67.5" width="33" height="33" rx="8.5" />' +
          "</g>" +
          '<g class="dock-tile-tl"><rect x="23" y="23" width="33" height="33" rx="8.5" fill="url(#' + uid + '-tl)"/><rect x="23.8" y="23.8" width="31.4" height="31.4" rx="7.8" fill="none" stroke="rgba(255,255,255,0.48)" stroke-width="1.2"/></g>' +
          '<g class="dock-tile-tr"><rect x="64" y="23" width="33" height="33" rx="8.5" fill="url(#' + uid + '-tr)"/><rect x="64.8" y="23.8" width="31.4" height="31.4" rx="7.8" fill="none" stroke="rgba(255,255,255,0.52)" stroke-width="1.2"/></g>' +
          '<g class="dock-tile-bl"><rect x="23" y="64" width="33" height="33" rx="8.5" fill="url(#' + uid + '-bl)"/><rect x="23.8" y="64.8" width="31.4" height="31.4" rx="7.8" fill="none" stroke="rgba(255,255,255,0.45)" stroke-width="1.2"/></g>' +
          '<g class="dock-tile-br"><rect x="64" y="64" width="33" height="33" rx="8.5" fill="url(#' + uid + '-br)"/><rect x="64.8" y="64.8" width="31.4" height="31.4" rx="7.8" fill="none" stroke="rgba(255,255,255,0.45)" stroke-width="1.2"/></g>'
        );
      }
    );
  }

  // 2. About me Icon — Green (#039754 / #059669)
  function renderAboutIcon() {
    return buildSquircleShell(
      {
        topColor: "#10b981",
        midColor: "#039754",
        bottomColor: "#065f46",
        rimColor: "rgba(167, 243, 208, 0.72)",
      },
      function (uid) {
        return (
          "<defs>" +
          '<radialGradient id="' + uid + '-head" cx="0.38" cy="0.28" r="0.68">' +
          '<stop offset="0%" stop-color="#ffffff"/><stop offset="48%" stop-color="#e2f5ec"/><stop offset="85%" stop-color="#87b59f"/><stop offset="100%" stop-color="#a8d5be"/>' +
          "</radialGradient>" +
          '<radialGradient id="' + uid + '-bust" cx="0.4" cy="0.22" r="0.72">' +
          '<stop offset="0%" stop-color="#ffffff"/><stop offset="45%" stop-color="#d8efe3"/><stop offset="85%" stop-color="#76a38d"/><stop offset="100%" stop-color="#a8d5be"/>' +
          "</radialGradient>" +
          "</defs>" +
          '<g class="dock-profile-bust">' +
          '<path d="M 27 94 C 27 73 41.5 65.5 60 65.5 C 78.5 65.5 93 73 93 94 C 93 100 86 102.5 60 102.5 C 34 102.5 27 100 27 94 Z" fill="#022c1b" fill-opacity="0.45"/>' +
          '<path d="M 27 90 C 27 69 41.5 61.5 60 61.5 C 78.5 61.5 93 69 93 90 C 93 96 86 98.5 60 98.5 C 34 98.5 27 96 27 90 Z" fill="url(#' + uid + '-bust)"/>' +
          '<path d="M 28 89.5 C 28 70 42 62.5 60 62.5 C 78 62.5 92 70 92 89.5" fill="none" stroke="rgba(255,255,255,0.52)" stroke-width="1.2"/>' +
          "</g>" +
          '<g class="dock-profile-head">' +
          '<circle cx="60" cy="43" r="16.5" fill="#022c1b" fill-opacity="0.45"/>' +
          '<circle cx="60" cy="39" r="16.5" fill="url(#' + uid + '-head)"/>' +
          '<circle cx="60" cy="39" r="15.8" fill="none" stroke="rgba(255,255,255,0.48)" stroke-width="1"/>' +
          "</g>"
        );
      }
    );
  }

  // 3. Projects Icon — Yellow / Amber (#f4ac28 / #fbbf24)
  function renderProjectsIcon() {
    return buildSquircleShell(
      {
        topColor: "#fbbf24",
        midColor: "#f4ac28",
        bottomColor: "#b45309",
        rimColor: "rgba(254, 240, 138, 0.78)",
      },
      function (uid) {
        return (
          "<defs>" +
          '<linearGradient id="' + uid + '-folder" x1="0" y1="0" x2="0" y2="1">' +
          '<stop offset="0%" stop-color="#f59e0b" stop-opacity="0.88"/><stop offset="100%" stop-color="#92400e" stop-opacity="0.96"/>' +
          "</linearGradient>" +
          '<linearGradient id="' + uid + '-win" x1="0" y1="0" x2="1" y2="1">' +
          '<stop offset="0%" stop-color="#2c1604" stop-opacity="0.95"/><stop offset="100%" stop-color="#140801" stop-opacity="0.97"/>' +
          "</linearGradient>" +
          "</defs>" +
          '<path class="dock-code-folder" d="M 22 33 C 22 29 25 26 29 26 H 46 C 49 26 51 28 53 31 L 56 35 H 88 C 92 35 95 38 95 42 V 82 C 95 86 92 89 88 89 H 29 C 25 89 22 86 22 82 Z" fill="url(#' + uid + '-folder)" stroke="#fef08a" stroke-opacity="0.65" stroke-width="1.5"/>' +
          '<g class="dock-code-card">' +
          '<rect x="26" y="45.5" width="74" height="52" rx="8" fill="#1a0c02" fill-opacity="0.55"/>' +
          '<rect x="26" y="42" width="74" height="52" rx="8" fill="url(#' + uid + '-win)" stroke="#fcd34d" stroke-opacity="0.58" stroke-width="1.3"/>' +
          '<line x1="33" y1="43.5" x2="93" y2="43.5" stroke="rgba(254, 243, 199, 0.35)" stroke-width="1"/>' +
          '<circle class="dock-code-dot dock-code-dot-1" cx="34.5" cy="50" r="2.1" fill="#ff5f56"/>' +
          '<circle class="dock-code-dot dock-code-dot-2" cx="41.5" cy="50" r="2.1" fill="#ffbd2e"/>' +
          '<circle class="dock-code-dot dock-code-dot-3" cx="48.5" cy="50" r="2.1" fill="#27c93f"/>' +
          '<g fill="none" stroke="#fbbf24" stroke-opacity="0.32" stroke-width="7.5" stroke-linecap="round" stroke-linejoin="round">' +
          '<polyline class="dock-code-left" points="51,62 42,69 51,76"/>' +
          '<line class="dock-code-slash" x1="65" y1="59.5" x2="59" y2="78.5"/>' +
          '<polyline class="dock-code-right" points="73,62 82,69 73,76"/>' +
          "</g>" +
          '<g fill="none" stroke="#fde047" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round">' +
          '<polyline class="dock-code-left" points="51,62 42,69 51,76"/>' +
          '<line class="dock-code-slash" x1="65" y1="59.5" x2="59" y2="78.5"/>' +
          '<polyline class="dock-code-right" points="73,62 82,69 73,76"/>' +
          "</g>" +
          '<g class="dock-code-lines" stroke="rgba(254, 240, 138, 0.5)" stroke-width="1.4" stroke-linecap="round">' +
          '<line x1="33" y1="81" x2="43" y2="81"/><line x1="33" y1="85" x2="49" y2="85"/><line x1="33" y1="89" x2="39" y2="89"/><line x1="43" y1="89" x2="54" y2="89" stroke-opacity="0.6"/>' +
          "</g></g>"
        );
      }
    );
  }

  function renderIconSvg(id) {
    if (id === "about") return renderAboutIcon();
    if (id === "projects") return renderProjectsIcon();
    return renderHomeIcon();
  }

  function mountDock() {
    if (document.getElementById("glass-dock-root")) return;

    var prefix = getRoutePrefix();
    var activeId = getActiveDockId();
    var items = [
      { id: "home", label: "Home", href: prefix, dotColor: "#8427de" },
      { id: "about", label: "About me", href: prefix + "about-me/", dotColor: "#039754" },
      { id: "projects", label: "Projects", href: prefix + "projects/", dotColor: "#f4ac28" },
    ];

    var root = document.createElement("div");
    root.id = "glass-dock-root";

    var nav = document.createElement("nav");
    nav.className = "gd-nav";
    nav.setAttribute("aria-label", "Application Dock");

    var stage = document.createElement("div");
    stage.className = "gd-stage";

    var shelfWrap = document.createElement("div");
    shelfWrap.className = "gd-shelf-wrap";
    shelfWrap.setAttribute("aria-hidden", "true");

    var shelfSlab = document.createElement("div");
    shelfSlab.className = "gd-shelf-slab";

    var reflections = document.createElement("div");
    reflections.className = "gd-reflections";

    var capLeft = document.createElement("div");
    capLeft.className = "gd-cap-left";
    var capRight = document.createElement("div");
    capRight.className = "gd-cap-right";

    shelfSlab.appendChild(reflections);
    shelfSlab.appendChild(capLeft);
    shelfSlab.appendChild(capRight);

    var shelfDeck = document.createElement("div");
    shelfDeck.className = "gd-shelf-deck";

    var shelfLip = document.createElement("div");
    shelfLip.className = "gd-shelf-lip";

    shelfWrap.appendChild(shelfSlab);
    shelfWrap.appendChild(shelfDeck);
    shelfWrap.appendChild(shelfLip);

    var row = document.createElement("div");
    row.className = "gd-row";

    var appCount = items.length;
    var slotRefs = [];
    var btnRefs = [];
    var visualRefs = [];
    var tooltipRefs = [];
    var dotRefs = [];
    var reflectionItemRefs = [];

    items.forEach(function (app, index) {
      var isActive = activeId === app.id;

      var slot = document.createElement("div");
      slot.className = "dock-item dock-slot";
      slot.setAttribute("data-active", isActive ? "true" : "false");
      slot.style.zIndex = "3";

      var tooltip = document.createElement("div");
      tooltip.className = "dock-tooltip";
      tooltip.setAttribute("role", "tooltip");
      tooltip.textContent = app.label;
      var arrow = document.createElement("span");
      arrow.className = "dock-tooltip-arrow";
      arrow.setAttribute("aria-hidden", "true");
      tooltip.appendChild(arrow);

      var link = document.createElement("a");
      link.href = app.href;
      link.className = "dock-icon-btn";
      link.setAttribute("aria-label", app.label);
      if (isActive) {
        link.setAttribute("aria-current", "page");
      }

      var visual = document.createElement("span");
      visual.className = "dock-icon-visual";
      visual.innerHTML = renderIconSvg(app.id);
      link.appendChild(visual);

      var dot = document.createElement("span");
      dot.className = "gd-dot";
      dot.setAttribute("aria-hidden", "true");
      dot.style.opacity = isActive ? "1" : "0";
      dot.style.backgroundColor = app.dotColor;
      dot.style.boxShadow = isActive ? "0 0 8px " + app.dotColor : "none";

      slot.appendChild(tooltip);
      slot.appendChild(link);
      slot.appendChild(dot);
      row.appendChild(slot);

      var refItem = document.createElement("div");
      refItem.className = "gd-reflection-item";
      refItem.innerHTML = renderIconSvg(app.id);
      reflections.appendChild(refItem);

      slotRefs.push(slot);
      btnRefs.push(link);
      visualRefs.push(visual);
      tooltipRefs.push(tooltip);
      dotRefs.push(dot);
      reflectionItemRefs.push(refItem);
    });

    stage.appendChild(shelfWrap);
    stage.appendChild(row);
    nav.appendChild(stage);
    root.appendChild(nav);
    document.body.appendChild(root);

    // Physics state
    var baseSize = 64;
    var gap = 12;
    var effectiveSettings = Object.assign({}, DEFAULT_DOCK_SETTINGS);
    var rowRect = null;
    var pointerActive = false;
    var pendingClientX = null;
    var animRaf = 0;
    var bounceRaf = 0;
    var bounceTimer = 0;
    var lastFrameTime = 0;

    var currentScales = new Array(appCount).fill(1);
    var scaleVels = new Array(appCount).fill(0);
    var targetScales = new Array(appCount).fill(1);
    var currentLifts = new Array(appCount).fill(0);
    var liftVels = new Array(appCount).fill(0);
    var targetLifts = new Array(appCount).fill(0);
    var targetZ = new Array(appCount).fill(3);
    var lastZ = new Array(appCount).fill(3);

    function prefersReducedMotion() {
      return Boolean(
        window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches
      );
    }

    function applyLayoutMetrics() {
      var m = computeDockLayoutMetrics(window.innerWidth);
      baseSize = m.baseSize;
      gap = m.gap;
      var ratio = baseSize / 84;
      effectiveSettings = {
        magnification: DEFAULT_DOCK_SETTINGS.magnification,
        influenceRadius: DEFAULT_DOCK_SETTINGS.influenceRadius * Math.max(0.55, ratio),
        maxLift: DEFAULT_DOCK_SETTINGS.maxLift * Math.max(0.5, ratio),
        reflectionOpacity: DEFAULT_DOCK_SETTINGS.reflectionOpacity,
        enableBounce: DEFAULT_DOCK_SETTINGS.enableBounce,
      };

      var unscaledRowWidth = appCount * baseSize + (appCount - 1) * gap;
      var shelfPadX = Math.round(baseSize * 0.38);
      var shelfTotalWidth = unscaledRowWidth + shelfPadX * 2;
      var shelfHeight = Math.round(baseSize * 0.58);
      var shelfThickness = Math.round(baseSize * 0.29);
      var shelfFrontDeck = Math.round(baseSize * 0.17);
      var shelfRadius = Math.round(shelfHeight * 0.48);
      var iconsBottomOffset = shelfThickness + shelfFrontDeck;
      var reflectionStartTop = shelfHeight - shelfFrontDeck;

      stage.style.paddingTop = Math.round(baseSize * 0.55) + "px";
      stage.style.paddingBottom = iconsBottomOffset + 4 + "px";

      shelfWrap.style.width = shelfTotalWidth + "px";
      shelfWrap.style.height = shelfHeight + shelfThickness + "px";

      shelfSlab.style.height = shelfHeight + shelfThickness + "px";
      shelfSlab.style.borderRadius = shelfRadius + "px";

      reflections.style.top = reflectionStartTop + "px";
      reflections.style.width = unscaledRowWidth + "px";
      reflections.style.gap = gap + "px";
      reflections.style.opacity = String(effectiveSettings.reflectionOpacity);

      shelfDeck.style.height = shelfHeight + "px";
      shelfDeck.style.borderRadius = shelfRadius + "px";

      shelfLip.style.top = shelfHeight - 1 + "px";

      row.style.width = unscaledRowWidth + "px";
      row.style.gap = gap + "px";

      for (var i = 0; i < appCount; i++) {
        slotRefs[i].style.width = baseSize + "px";
        slotRefs[i].style.height = baseSize + "px";
        reflectionItemRefs[i].style.width = baseSize + "px";
        reflectionItemRefs[i].style.height = baseSize + "px";
        tooltipRefs[i].style.bottom =
          Math.round(baseSize * Math.max(1.22, effectiveSettings.magnification) + 14) + "px";
        dotRefs[i].style.bottom = "-" + Math.round(baseSize * 0.13) + "px";
        var isAct = items[i].id === getActiveDockId();
        dotRefs[i].style.width = isAct ? "6px" : "4.5px";
        dotRefs[i].style.height = isAct ? "6px" : "4.5px";
      }
      rowRect = null;
    }

    function measureRowRect() {
      var r = row.getBoundingClientRect();
      rowRect = { left: r.left, width: r.width };
      return rowRect;
    }

    function applyTargets(relX) {
      writeDockIconTargets({
        count: appCount,
        baseSize: baseSize,
        gap: gap,
        pointerX: relX,
        settings: effectiveSettings,
        outScales: targetScales,
        outLifts: targetLifts,
        outZIndices: targetZ,
      });

      for (var i = 0; i < appCount; i++) {
        if (lastZ[i] !== targetZ[i]) {
          lastZ[i] = targetZ[i];
          slotRefs[i].style.zIndex = String(targetZ[i]);
        }
      }
    }

    function stepAnimation(now) {
      if (pointerActive && pendingClientX !== null) {
        var r = rowRect || measureRowRect();
        if (r) applyTargets(pendingClientX - r.left);
        pendingClientX = null;
      }

      var prevTime = lastFrameTime || now - 16.667;
      var dt = (now - prevTime) / 1000;
      lastFrameTime = now;

      var needsNext = false;
      for (var i = 0; i < appCount; i++) {
        var sStep = stepSpring(currentScales[i], scaleVels[i], targetScales[i], dt, {
          stiffness: 460,
          damping: 36,
          valueThreshold: 0.0005,
          velocityThreshold: 0.002,
        });
        var lStep = stepSpring(currentLifts[i], liftVels[i], targetLifts[i], dt, {
          stiffness: 460,
          damping: 36,
          valueThreshold: 0.02,
          velocityThreshold: 0.08,
        });

        currentScales[i] = sStep.value;
        scaleVels[i] = sStep.velocity;
        currentLifts[i] = lStep.value;
        liftVels[i] = lStep.velocity;

        if (!sStep.settled || !lStep.settled) needsNext = true;

        visualRefs[i].style.transform =
          "translate3d(0, " +
          lStep.value.toFixed(2) +
          "px, 0) scale(" +
          sStep.value.toFixed(4) +
          ")";
      }

      if (needsNext) {
        animRaf = requestAnimationFrame(stepAnimation);
      } else {
        animRaf = 0;
        lastFrameTime = 0;
      }
    }

    function ensureAnimationLoop() {
      if (prefersReducedMotion()) {
        if (pointerActive && pendingClientX !== null) {
          var r = rowRect || measureRowRect();
          if (r) applyTargets(pendingClientX - r.left);
          pendingClientX = null;
        }
        for (var i = 0; i < appCount; i++) {
          currentScales[i] = targetScales[i];
          currentLifts[i] = targetLifts[i];
          scaleVels[i] = 0;
          liftVels[i] = 0;
          visualRefs[i].style.transform =
            "translate3d(0, " +
            targetLifts[i].toFixed(2) +
            "px, 0) scale(" +
            targetScales[i].toFixed(4) +
            ")";
        }
        return;
      }
      if (!animRaf) {
        lastFrameTime = 0;
        animRaf = requestAnimationFrame(stepAnimation);
      }
    }

    function resetDock() {
      pointerActive = false;
      pendingClientX = null;
      applyTargets(null);
      ensureAnimationLoop();
    }

    nav.addEventListener("pointerenter", function (e) {
      if (e.pointerType && e.pointerType !== "mouse") return;
      measureRowRect();
      pointerActive = true;
      pendingClientX = e.clientX;
      ensureAnimationLoop();
    });

    nav.addEventListener("pointermove", function (e) {
      if (e.pointerType && e.pointerType !== "mouse") return;
      pointerActive = true;
      pendingClientX = e.clientX;
      ensureAnimationLoop();
    });

    nav.addEventListener("pointerleave", resetDock);
    window.addEventListener("blur", resetDock);
    window.addEventListener("resize", applyLayoutMetrics);

    btnRefs.forEach(function (btn, index) {
      btn.addEventListener("focus", function () {
        pointerActive = false;
        pendingClientX = null;
        applyTargets(index * (baseSize + gap) + baseSize / 2);
        ensureAnimationLoop();
      });
      btn.addEventListener("blur", resetDock);
      btn.addEventListener("click", function () {
        if (effectiveSettings.enableBounce && !prefersReducedMotion()) {
          if (bounceRaf) cancelAnimationFrame(bounceRaf);
          if (bounceTimer) clearTimeout(bounceTimer);
          btnRefs.forEach(function (b) {
            b.classList.remove("animate-dock-bounce");
          });
          bounceRaf = requestAnimationFrame(function () {
            bounceRaf = 0;
            btn.classList.add("animate-dock-bounce");
            bounceTimer = setTimeout(function () {
              btn.classList.remove("animate-dock-bounce");
              bounceTimer = 0;
            }, 580);
          });
        }
      });
    });

    applyLayoutMetrics();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", mountDock, { once: true });
  } else {
    mountDock();
  }
})();
