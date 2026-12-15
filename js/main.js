/* ==========================================================================
   Éditions Hélium — Logique du site (langue + menu mobile + galerie)
   ========================================================================== */
(function () {
  "use strict";

  var saved = null;
  try { saved = localStorage.getItem("helium-lang"); } catch (e) { saved = null; }
  var currentLang = saved === "ar" ? "ar" : "fr";

  function t(key, lang) {
    var entry = window.I18N && window.I18N[key];
    if (!entry) return null;
    return entry[lang] || entry.fr;
  }

  function applyLanguage(lang, updateTitle) {
    currentLang = lang;
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";

    var nodes = document.querySelectorAll("[data-t]");
    for (var i = 0; i < nodes.length; i++) {
      var el = nodes[i];
      var text = t(el.getAttribute("data-t"), lang);
      if (text !== null) {
        if (/^h[1-6]$/.test(el.tagName)) {
          el.innerHTML = text.split("\n").map(function (l) { return "<span>" + l + "</span>"; }).join("");
        } else {
          el.textContent = text;
        }
      }
    }

    var phNodes = document.querySelectorAll("[data-t-ph]");
    for (var j = 0; j < phNodes.length; j++) {
      var ph = t(phNodes[j].getAttribute("data-t-ph"), lang);
      if (ph !== null) phNodes[j].setAttribute("placeholder", ph);
    }

    if (updateTitle) {
      var titleEl = document.querySelector("title[data-t]");
      if (titleEl) {
        var title = t(titleEl.getAttribute("data-t"), lang);
        if (title !== null) document.title = title + " — Éditions Hélium";
      }
    }

    var toggle = document.getElementById("lang-toggle");
    if (toggle) toggle.textContent = lang === "ar" ? "FR" : "ع";

    try { localStorage.setItem("helium-lang", lang); } catch (e) {}
  }

  function initLangToggle() {
    var toggle = document.getElementById("lang-toggle");
    if (toggle) {
      toggle.addEventListener("click", function () {
        var next = currentLang === "ar" ? "fr" : "ar";
        applyLanguage(next, true);
      });
    }
  }

  function initMobileNav() {
    var toggle = document.getElementById("nav-toggle");
    var nav = document.getElementById("site-nav");
    if (!toggle || !nav) return;
    toggle.addEventListener("click", function () {
      nav.classList.toggle("open");
      toggle.classList.toggle("open");
    });
    var links = nav.querySelectorAll("a");
    for (var i = 0; i < links.length; i++) {
      links[i].addEventListener("click", function () {
        nav.classList.remove("open");
        toggle.classList.remove("open");
      });
    }
  }

  /* Formulaire de contact (mailto sans serveur) */
  function initContactForm() {
    var form = document.getElementById("contact-form");
    if (!form) return;
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var d = new FormData(form);
      var name = d.get("name");
      var email = d.get("email");
      var phone = d.get("phone") || "";
      var subject = d.get("subject") || "";
      var message = d.get("message");
      var body = "Nom : " + name + "\nE-mail : " + email + "\nTéléphone : " + phone +
        "\nObjet : " + (typeof subject === "string" && subject.indexOf("/") !== -1 ? subject : subject) +
        "\n\n" + message;
      var href = "mailto:editionshelium@gmail.com?subject=" +
        encodeURIComponent("[" + subject + "] " + name) + "&body=" + encodeURIComponent(body);
      window.location.href = href;
      var status = document.getElementById("form-status");
      if (status) {
        var text = t("contact.success", currentLang);
        status.textContent = text || "Merci !";
        status.style.display = "block";
      }
    });
  }

  /* Galerie : filtres par artiste */
  function initGallery() {
    var filter = document.querySelector(".gal-filter");
    if (!filter) return;
    var figs = document.querySelectorAll(".gal-grid figure");
    function apply(f) {
      for (var i = 0; i < figs.length; i++) {
        figs[i].style.display = (f === "tous" || figs[i].getAttribute("data-artiste") === f) ? "" : "none";
      }
    }
    var initial = filter.querySelector("button.active");
    if (initial) apply(initial.getAttribute("data-artiste"));
    filter.addEventListener("click", function (e) {
      var btn = e.target.closest("button");
      if (!btn) return;
      var active = filter.querySelector("button.active");
      if (active) active.classList.remove("active");
      btn.classList.add("active");
      apply(btn.getAttribute("data-artiste"));
    });
  }

  /* Lightbox : afficher les images en grand */
  function initLightbox() {
    var imgs = document.querySelectorAll("img.lightbox");
    if (!imgs.length) return;
    var lb = document.createElement("div");
    lb.className = "lb-overlay";
    lb.innerHTML = '<button class="lb-close" type="button" aria-label="Fermer">&times;</button><img src="" alt=""><p class="lb-caption"></p>';
    document.body.appendChild(lb);
    var lbImg = lb.querySelector("img");
    var lbCap = lb.querySelector(".lb-caption");
    function open(src, alt) {
      lbImg.setAttribute("src", src);
      lbCap.textContent = alt || "";
      lb.classList.add("open");
      document.body.style.overflow = "hidden";
    }
    function close() {
      lb.classList.remove("open");
      document.body.style.overflow = "";
    }
    for (var i = 0; i < imgs.length; i++) {
      imgs[i].addEventListener("click", function () {
        open(this.getAttribute("src"), this.getAttribute("alt"));
      });
    }
    lb.addEventListener("click", close);
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") close();
    });
  }

  /* Lecteur de feuilletage : pages images dans images/livres/<slug>/page-NN.jpg */
  function initFlipbook() {
    var buttons = document.querySelectorAll("[data-flip]");
    if (!buttons.length) return;
    var overlay = document.createElement("div");
    overlay.className = "flip-overlay";
    overlay.innerHTML = '<button class="flip-close" type="button" aria-label="Fermer">&times;</button><div class="flip-shell"><div class="flip-stage" tabindex="0"></div><div class="flip-nav"><button type="button" class="flip-prev" data-t="flip.prev">‹</button><span class="flip-count">0 / 0</span><button type="button" class="flip-full" aria-label="Plein écran" data-t="flip.full">🔍</button><button type="button" class="flip-next" data-t="flip.next">›</button></div></div>';
    document.body.appendChild(overlay);

    var stage = overlay.querySelector(".flip-stage");
    var prev = overlay.querySelector(".flip-prev");
    var next = overlay.querySelector(".flip-next");
    var countEl = overlay.querySelector(".flip-count");
    var fullBtn = overlay.querySelector(".flip-full");
    var state = { pages: [], idx: 0, slug: "", full: false };

    function pageList() {
      var list = [];
      if (state.pages.length === 0) return list;
      list.push([0]);
      for (var p = 1; p < state.pages.length; p += 2) {
        if (p + 1 < state.pages.length) list.push([p, p + 1]);
        else list.push([p]);
      }
      return list;
    }

    function render() {
      stage.innerHTML = "";
      if (!state.pages.length) {
        stage.innerHTML = '<p class="flip-soon" data-t="flip.soon">Aperçu bientôt disponible</p>';
        prev.disabled = true; next.disabled = true;
        countEl.textContent = "0 / 0";
        return;
      }
      var sheets = pageList();
      var sheet = sheets[state.idx];
      if (state.full) {
        var fi = sheet[0];
        var div = document.createElement("div");
        div.className = "flip-page single full";
        var img = document.createElement("img");
        img.src = state.pages[fi];
        img.alt = "Page " + (fi + 1);
        div.appendChild(img);
        stage.appendChild(div);
      } else {
        for (var k = 0; k < sheet.length; k++) {
          var pi = sheet[k];
          var div = document.createElement("div");
          div.className = "flip-page" + (sheet.length === 1 ? " single" : "");
          var img = document.createElement("img");
          img.src = state.pages[pi];
          img.alt = "Page " + (pi + 1);
          div.appendChild(img);
          stage.appendChild(div);
        }
      }
      prev.disabled = state.idx === 0;
      next.disabled = state.idx >= sheets.length - 1;
      fullBtn.setAttribute("aria-pressed", state.full ? "true" : "false");
      countEl.textContent = (state.idx + 1) + " / " + sheets.length;
      stage.scrollTop = 0; stage.scrollLeft = 0;
    }

    function dl(slug, cb) {
      var pages = [];
      var i = 1;
      var LIMITS = { "shistes%20et%20Mica": 41, "time-to-shine-bright": 70, "boukala-heritage-a-fleur-de-peau": 32, "au%20fils%20des%20temps%20chageants": 70, "une%20femme%20d%27affaire": 65 };
      var MAX = LIMITS[slug] || 32;
      function tryNext() {
        if (i > MAX) { cb(pages); return; }
        if (slug === "boukala-heritage-a-fleur-de-peau") { var p = "images/livres/" + slug + "/page-" + (i < 10 ? "0" + i : i) + ".jpg?v=3"; }
        else { var p = "images/livres/" + slug + "/page-" + (i < 10 ? "0" + i : i) + ".jpg"; }
        var img = new Image();
        img.onload = function () { pages.push(p); i++; tryNext(); };
        img.onerror = function () { cb(pages); };
        img.src = p;
      }
      tryNext();
    }

    function open(slug) {
      state.slug = slug; state.idx = 0; state.full = false; state.pages = [];
      overlay.classList.remove("full");
      overlay.classList.add("open");
      document.body.style.overflow = "hidden";
      dl(slug, function (pages) {
        state.pages = pages;
        render();
      });
    }
    function close() {
      overlay.classList.remove("open", "full");
      state.full = false;
      document.body.style.overflow = "";
    }
    function toggleFull() {
      state.full = !state.full;
      overlay.classList.toggle("full", state.full);
      render();
    }

    for (var b = 0; b < buttons.length; b++) {
      buttons[b].addEventListener("click", function () { open(this.getAttribute("data-flip")); });
    }
    overlay.addEventListener("click", function (e) { if (e.target === overlay) close(); });
    overlay.querySelector(".flip-close").addEventListener("click", close);
    prev.addEventListener("click", function () { if (state.idx > 0) { state.idx--; render(); } });
    next.addEventListener("click", function () { if (state.idx < pageList().length - 1) { state.idx++; render(); } });
    fullBtn.addEventListener("click", toggleFull);
    document.addEventListener("keydown", function (e) {
      if (!overlay.classList.contains("open")) return;
      if (e.key === "Escape") close();
      if (e.key === "ArrowLeft") prev.click();
      if (e.key === "ArrowRight") next.click();
      if (e.key === "f" || e.key === "F") toggleFull();
    });
  }

  /* Lecteur audio : extrait MP3 dans un overlay */
  function initAudio() {
    var buttons = document.querySelectorAll("[data-audio]");
    if (!buttons.length) return;
    var overlay = document.createElement("div");
    overlay.className = "audio-overlay";
    overlay.innerHTML = '<button class="audio-close" type="button" aria-label="Fermer">&times;</button><div class="audio-shell"><div class="audio-head" data-t="audio.extract">Extrait audio — 60 minutes</div><audio class="audio-player" controls preload="metadata"></audio></div>';
    document.body.appendChild(overlay);
    var player = overlay.querySelector(".audio-player");

    function open(src) {
      player.src = src;
      overlay.classList.add("open");
      document.body.style.overflow = "hidden";
      var p = player.play();
      if (p && p.catch) p.catch(function () {});
    }
    function close() {
      player.pause();
      overlay.classList.remove("open");
      document.body.style.overflow = "";
    }
    for (var b = 0; b < buttons.length; b++) {
      buttons[b].addEventListener("click", function () { open(this.getAttribute("data-audio")); });
    }
    overlay.addEventListener("click", function (e) { if (e.target === overlay) close(); });
    overlay.querySelector(".audio-close").addEventListener("click", close);
    document.addEventListener("keydown", function (e) {
      if (!overlay.classList.contains("open")) return;
      if (e.key === "Escape") close();
    });
  }

  document.addEventListener("DOMContentLoaded", function () {
    applyLanguage(currentLang, true);
    initLangToggle();
    initMobileNav();
    initGallery();
    initContactForm();
    initLightbox();
    initFlipbook();
    initAudio();
  });
})();