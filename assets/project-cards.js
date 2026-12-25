(function () {
  "use strict";

  var palettes = {
    purple: ["#2a0e52", "#5b21b6", "#8b2be2", "#c084fc", "#f3e8ff"],
    pink: ["#7a1650", "#db2777", "#f472b6", "#fbcfe8", "#fff1f8"],
    orange: ["#7c2d12", "#ea580c", "#ff8a3d", "#ffd0a8", "#fff7ed"],
    blue: ["#172554", "#3b4fd8", "#818cf8", "#c7d2fe", "#eef2ff"],
    teal: ["#053b36", "#0f766e", "#2dd4bf", "#99f6e4", "#f0fdfa"]
  };
  // Add a project with label, resultTag, description, repoUrl, files, and optional color.
  var projects = [
    { label: "Digit Recognition", resultTag: "97.6% test accuracy", description: "A neural network built with TensorFlow/Keras that recognizes handwritten digits from 0 to 9.", repoUrl: "https://github.com/Mrudul1234/Handwitten-Digit-Prediction-Using-DL", color: "purple", seed: 11, files: [
      { name: "README.md" }, { name: "ANN_Architecture.png", image: "https://raw.githubusercontent.com/Mrudul1234/Handwitten-Digit-Prediction-Using-DL/main/ANN_Architecture.png" },
      { name: "digit.ipynb", code: 'model=Sequential()\nmodel.add(Flatten(input_shape=(28,28)))\nmodel.add(Dense(128,activation="relu"))\nmodel.add(Dense(10,activation="softmax"))' }
    ] },
    { label: "Heart Disease", resultTag: "85.19% accuracy", description: "A tuned logistic regression model that predicts the presence of heart disease from patient data.", repoUrl: "https://github.com/Mrudul1234/ML-Heart-Disease-Prediction", color: "pink", seed: 23, files: [
      { name: "Heart_Disease_Prediction.csv" }, { name: "README.md" }, { name: "heart_ml_banner.png", image: "https://raw.githubusercontent.com/Mrudul1234/ML-Heart-Disease-Prediction/main/heart_ml_banner.png" },
      { name: "heart.ipynb", code: 'df=pd.read_csv("Heart_Disease_Prediction.csv")\ndf.isna().sum()\ndf=df.astype(int)' }
    ] },
    { label: "Phone Addiction", resultTag: "0.96 ROC-AUC", description: "A Kaggle competition model that predicts smartphone addiction from daily usage habits.", repoUrl: "https://github.com/Mrudul1234/Kaggle-Compition-1", color: "orange", seed: 37, files: [
      { name: "sample_submission.csv" }, { name: "submission.csv" }, { name: "README.md" },
      { name: "project.ipynb", code: 'train=pd.read_csv("train.csv")\ntest=pd.read_csv("test.csv")\ncat_col=train.select_dtypes(include=object)' }
    ] },

  ];

  function ProjectFolder(project, index) {
    var colorNames = Object.keys(palettes);
    var paletteName = project.color && palettes[project.color] ? project.color : colorNames[index % colorNames.length];
    var palette = palettes[paletteName];
    var card = document.createElement("article");
    card.className = "project-folder";
    card.style.setProperty("--folder-tint", palette[2]);
    card.style.setProperty("--folder-delay", (index * 80) + "ms");
    card.style.setProperty("--folder-seed", String(project.seed));
    var stage = document.createElement("div"); stage.className = "project-folder__stage";
    var folder = document.createElement("div"); folder.className = "project-folder__object"; folder.tabIndex = 0;
    folder.setAttribute("role", "button"); folder.setAttribute("aria-expanded", "false"); folder.setAttribute("aria-label", project.label + ", " + project.resultTag);
    palette.forEach(function (value, paletteIndex) { folder.style.setProperty("--p" + paletteIndex, value); });
    folder.style.setProperty("--folder-angle", ((project.seed * 17) % 360) + "deg");
    var art = document.createElement("div"); art.className = "project-folder__art";
    var files = document.createElement("div"); files.className = "project-folder__files"; files.setAttribute("aria-label", project.label + " files"); files.setAttribute("aria-hidden", "true");
    project.files.forEach(function (file, fileIndex) {
      var sheet = document.createElement("div"); sheet.className = "project-folder__file"; sheet.style.setProperty("--file-index", String(fileIndex));
      sheet.setAttribute("aria-hidden", "true");
      var sheetHead = document.createElement("span"); sheetHead.className = "project-folder__file-head";
      var name = document.createElement("span"); name.className = "project-folder__file-name"; name.textContent = file.name; sheetHead.appendChild(name);
      if (file.image) {
        var image = document.createElement("img"); image.className = "project-folder__preview"; image.src = file.image; image.alt = ""; image.loading = "lazy"; sheet.appendChild(image);
      } else if (file.code) {
        var code = document.createElement("pre"); code.className = "project-folder__code"; code.textContent = file.code; sheet.appendChild(code);
      } else {
        var lines = document.createElement("span"); lines.className = "project-folder__lines"; lines.setAttribute("aria-hidden", "true");
        [88, 72, 94, 57].forEach(function (w) { var line = document.createElement("i"); line.style.width = w + "%"; lines.appendChild(line); }); sheet.appendChild(lines);
      }
      sheet.appendChild(sheetHead); files.appendChild(sheet);
    });
    var front = document.createElement("div"); front.className = "project-folder__front";
    var title = document.createElement("span"); title.className = "project-folder__title"; title.textContent = project.label;
    var meta = document.createElement("span"); meta.className = "project-folder__meta"; meta.textContent = project.resultTag;
    front.appendChild(title); front.appendChild(meta);
    folder.appendChild(art); folder.appendChild(files); folder.appendChild(front); stage.appendChild(folder);
    var desc = document.createElement("p"); desc.className = "project-folder__description"; desc.textContent = project.description; desc.title = project.description;
    var link = document.createElement("a");
    link.className = "framer-tHRox framer-JFj7u framer-14cd4i8 framer-v-14cd4i8 framer-1e98t95 project-folder__github";
    link.setAttribute("data-border", "true"); link.setAttribute("data-framer-name", "Primary");
    link.style.cssText = "--border-bottom-width:1px;--border-color:var(--token-040d3d86-1538-4ae9-a142-5059428f767b, rgb(132, 39, 222));--border-left-width:1px;--border-right-width:1px;--border-style:solid;--border-top-width:1px;background-color:var(--token-ff14f010-34c5-4ada-b047-4cbbbdde5f72, rgb(255, 255, 255))";
    link.href = project.repoUrl; link.target = "_blank"; link.rel = "noopener noreferrer";
    link.innerHTML = '<div class="framer-q2e2cv" data-framer-component-type="RichTextContainer"><p class="framer-text framer-styles-preset-1u9lczf">GitHub</p></div><div class="framer-hzr3V framer-1qd6gm1" style="--esondr:var(--token-9a0d4a11-50be-4427-8bd5-52f24bcd6833, rgb(0, 0, 0))"></div><div class="framer-7gtk23-container" aria-hidden="true"><div class="project-folder__button-hover"><i></i><i></i><i></i></div></div>';
    card.appendChild(stage); card.appendChild(desc); card.appendChild(link);

    var hovering = false; var pinned = false; var lastPointerType = "";
    function update() {
      var open = hovering || pinned;
      folder.toggleAttribute("data-open", open);
      folder.setAttribute("aria-expanded", String(open));
      files.setAttribute("aria-hidden", String(!open));
    }
    folder.addEventListener("pointerdown", function (event) { lastPointerType = event.pointerType || ""; });
    folder.addEventListener("pointerenter", function (event) { if (event.pointerType === "mouse") { hovering = true; update(); } });
    folder.addEventListener("pointerleave", function (event) { if (event.pointerType === "mouse") { hovering = false; update(); } });
    folder.addEventListener("click", function () { if (lastPointerType !== "touch") return; pinned = !pinned; update(); });
    folder.addEventListener("keydown", function (event) {
      if (event.key === "Enter" || event.key === " ") { event.preventDefault(); pinned = !pinned; update(); }
      if (event.key === "Escape") { pinned = false; hovering = false; update(); }
    });
    return card;
  }

  function render() {
    var projectsPage = /\/projects\/?$/.test(location.pathname);
    var target = document.querySelector(projectsPage ? ".framer-17khwb9" : ".framer-s1nvq6");
    if (!target || target.querySelector(".project-folder")) return;
    target.dataset.folderCardsReady = "true";
    target.classList.add("project-folder-grid");
      target.replaceChildren.apply(target, (projectsPage ? projects : projects.slice(0, 3)).map(ProjectFolder));
  }
  function setupAboutPhoto() {
    if (!/\/about-me\/?$/.test(location.pathname)) return;
    document.querySelectorAll(".framer-144pvew").forEach(function (content) {
      content.querySelectorAll(".framer-1vyjpk7:not(.about-portrait)").forEach(function (legacyPhoto) {
        legacyPhoto.remove();
      });
      var photos = content.querySelectorAll(".framer-1vyjpk7.about-portrait");
      if (!photos.length) {
        var photo = document.createElement("div");
        photo.className = "framer-1vyjpk7 about-portrait";
        photo.setAttribute("data-framer-name", "Photo container");
        photo.setAttribute("role", "img");
        photo.setAttribute("aria-label", "Portrait of Mrudul");
        content.insertBefore(photo, content.firstElementChild);
        photos = [photo];
      }
      Array.from(photos).forEach(function (photo) {
      var existingPortrait = photo.querySelector('img[alt="Portrait of Mrudul"]');
      if (existingPortrait && existingPortrait.getAttribute("src") === "../assets/mrudul-portrait.webp?v=3" && photo.children.length === 1) return;
      photo.classList.remove("hidden-ugk7q0");
      photo.replaceChildren();
      var portrait = document.createElement("img");
      portrait.src = "../assets/mrudul-portrait.webp?v=3";
      portrait.alt = "Portrait of Mrudul";
      portrait.loading = "eager";
      photo.appendChild(portrait);
      photo.classList.add("about-portrait");
      photo.setAttribute("role", "img");
      photo.setAttribute("aria-label", "Portrait of Mrudul");
      photo.dataset.portraitReady = "true";
      });
    });
  }
  var isHomePage = location.pathname === "/" || /\/index\.html$/.test(location.pathname);
  var isProjectsPage = /\/projects\/?$/.test(location.pathname);
  var isProjectPage = isHomePage || isProjectsPage;
  function setupMotion() {
    if (!("IntersectionObserver" in window)) return;
    var targets = Array.from(document.querySelectorAll("#main h1, #main h2, #main p, #main .project-folder"));
    var visibleTargets = targets.filter(function (node) {
      var style = window.getComputedStyle(node), rect = node.getBoundingClientRect();
      return style.animationName === "none" && rect.top > window.innerHeight && !node.dataset.motionReveal;
    });
    if (!visibleTargets.length) return;
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        var node = entry.target; observer.unobserve(node); node.dataset.motionReveal = "done";
        node.classList.add("motion-reveal");
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
    visibleTargets.forEach(function (node, index) { node.style.setProperty("--motion-delay", (node.matches("h1,h2") ? 0 : node.matches("p") ? 80 : 160 + index * 80) + "ms"); observer.observe(node); });
  }
  function boot() {
    render();
    if (!/\/about-me\/?$/.test(location.pathname)) setupMotion();
    if (/\/about-me\/?$/.test(location.pathname)) {
      setupAboutPhoto();
      if ("MutationObserver" in window) {
        var photoObserver = new MutationObserver(setupAboutPhoto);
        photoObserver.observe(document.body, { childList: true, subtree: true });
      }
    }
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot, { once: true }); else boot();
  if (isProjectPage) new MutationObserver(render).observe(document.documentElement, { childList: true, subtree: true });
})();
