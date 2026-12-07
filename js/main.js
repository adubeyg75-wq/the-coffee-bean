/* The Coffee Bean — main.js
   Navigation, menu rendering/filtering, lightbox, open-now status and WhatsApp booking. */

(function () {
  "use strict";

  var C = window.COFFEE;

  function $(sel, ctx) {
    return (ctx || document).querySelector(sel);
  }

  function $$(sel, ctx) {
    return Array.prototype.slice.call((ctx || document).querySelectorAll(sel));
  }

  function esc(s) {
    return String(s == null ? "" : s)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function fmtINR(n) {
    return "\u20B9" + Number(n).toLocaleString("en-IN", { maximumFractionDigits: 0 });
  }

  function pad(n) {
    return n < 10 ? "0" + n : String(n);
  }

  /* ---------- Inline drink illustrations ---------- */
  var ART = {
    hot:
      '<svg class="menu-art" viewBox="0 0 320 210" fill="none" aria-hidden="true">' +
      '<ellipse cx="158" cy="184" rx="90" ry="9" fill="#4A2C1D" opacity=".14"/>' +
      '<path d="M98 98h104v32a44 44 0 0 1-44 44h-16a44 44 0 0 1-44-44Z" fill="#FFF4DC" stroke="#4A2C1D" stroke-width="5"/>' +
      '<path d="M98 106h104v12H98z" fill="#D4952F"/>' +
      '<ellipse cx="150" cy="106" rx="52" ry="9" fill="#7A4E0E"/>' +
      '<path d="M202 112h13a23 23 0 0 1 0 46h-13" stroke="#4A2C1D" stroke-width="6" stroke-linecap="round"/>' +
      '<path d="M94 188h122" stroke="#4A2C1D" stroke-width="6" stroke-linecap="round"/>' +
      '<path d="M136 78c-8-12 8-18 0-30M160 78c-8-12 8-18 0-30M184 78c-8-12 8-18 0-30" stroke="#7A4E0E" stroke-width="5" stroke-linecap="round" opacity=".65"/>' +
      '<circle cx="84" cy="70" r="4" fill="#D4952F" opacity=".65"/>' +
      '<circle cx="244" cy="150" r="3" fill="#4A2C1D" opacity=".35"/>' +
      "</svg>",
    chilled:
      '<svg class="menu-art" viewBox="0 0 320 210" fill="none" aria-hidden="true">' +
      '<ellipse cx="158" cy="186" rx="72" ry="8" fill="#4A2C1D" opacity=".14"/>' +
      '<path d="M116 56h86l-10 116a14 14 0 0 1-14 13h-38a14 14 0 0 1-14-13Z" fill="#FFF4DC" fill-opacity=".94" stroke="#4A2C1D" stroke-width="5"/>' +
      '<path d="M122 96h74l-7 72a10 10 0 0 1-10 9h-40a10 10 0 0 1-10-9Z" fill="#D4952F" fill-opacity=".86"/>' +
      '<path d="M128 112h62" stroke="#FFF4DC" stroke-width="4" stroke-linecap="round" opacity=".65"/>' +
      '<rect x="132" y="124" width="22" height="22" rx="4" fill="#FFF4DC" fill-opacity=".55" stroke="#FFF4DC" stroke-width="2" transform="rotate(-12 143 135)"/>' +
      '<rect x="168" y="104" width="20" height="20" rx="4" fill="#FFF4DC" fill-opacity=".45" stroke="#FFF4DC" stroke-width="2" transform="rotate(14 178 114)"/>' +
      '<path d="M186 30 168 132" stroke="#7A4E0E" stroke-width="7" stroke-linecap="round"/>' +
      '<path d="M186 30 168 132" stroke="#D4952F" stroke-width="3" stroke-linecap="round" stroke-dasharray="7 8"/>' +
      '<path d="M108 62h100" stroke="#4A2C1D" stroke-width="5" stroke-linecap="round"/>' +
      '<circle cx="88" cy="120" r="3.5" fill="#7A4E0E" opacity=".5"/>' +
      '<circle cx="238" cy="86" r="3" fill="#4A2C1D" opacity=".35"/>' +
      "</svg>",
    frappe:
      '<svg class="menu-art" viewBox="0 0 320 210" fill="none" aria-hidden="true">' +
      '<ellipse cx="158" cy="188" rx="74" ry="8" fill="#4A2C1D" opacity=".14"/>' +
      '<path d="M118 84h80l-9 88a14 14 0 0 1-14 13h-34a14 14 0 0 1-14-13Z" fill="#FFF4DC" fill-opacity=".94" stroke="#4A2C1D" stroke-width="5"/>' +
      '<path d="M123 116h70l-6 52a10 10 0 0 1-10 9h-38a10 10 0 0 1-10-9Z" fill="#7A4E0E" fill-opacity=".82"/>' +
      '<path d="M120 88c-2-14 12-22 38-22s40 8 38 22c-8 8-20 12-38 12s-30-4-38-12Z" fill="#FFF4DC" stroke="#4A2C1D" stroke-width="5"/>' +
      '<path d="M128 82c8-8 20-12 32-12s24 4 32 12" stroke="#D4952F" stroke-width="4" stroke-linecap="round"/>' +
      '<path d="M180 30 166 100" stroke="#D4952F" stroke-width="7" stroke-linecap="round"/>' +
      '<path d="M180 30 166 100" stroke="#FFF4DC" stroke-width="3" stroke-linecap="round" stroke-dasharray="7 9"/>' +
      '<path d="M126 150h64M132 164h52" stroke="#D4952F" stroke-width="4" stroke-linecap="round" opacity=".8"/>' +
      '<circle cx="100" cy="150" r="3" fill="#4A2C1D" opacity=".35"/>' +
      '<circle cx="226" cy="72" r="4" fill="#D4952F" opacity=".6"/>' +
      "</svg>",
    shakes:
      '<svg class="menu-art" viewBox="0 0 320 210" fill="none" aria-hidden="true">' +
      '<ellipse cx="158" cy="188" rx="72" ry="8" fill="#4A2C1D" opacity=".14"/>' +
      '<path d="M120 62h78l-9 110a14 14 0 0 1-14 13h-34a14 14 0 0 1-14-13Z" fill="#FFF4DC" fill-opacity=".94" stroke="#4A2C1D" stroke-width="5"/>' +
      '<path d="M125 102h68l-6 66a10 10 0 0 1-10 9h-36a10 10 0 0 1-10-9Z" fill="#D4952F" fill-opacity=".8"/>' +
      '<path d="M123 68h72" stroke="#4A2C1D" stroke-width="5" stroke-linecap="round"/>' +
      '<path d="M178 26 162 114" stroke="#7A4E0E" stroke-width="7" stroke-linecap="round"/>' +
      '<path d="M178 26 162 114" stroke="#FFF4DC" stroke-width="3" stroke-linecap="round" stroke-dasharray="7 9"/>' +
      '<circle cx="146" cy="58" r="9" fill="#A6392B"/>' +
      '<path d="M146 49c1-7 6-10 12-9" stroke="#3F6B36" stroke-width="4" stroke-linecap="round"/>' +
      '<circle cx="138" cy="128" r="4" fill="#FFF4DC" opacity=".55"/>' +
      '<circle cx="166" cy="146" r="3" fill="#FFF4DC" opacity=".48"/>' +
      '<circle cx="148" cy="158" r="3.5" fill="#FFF4DC" opacity=".42"/>' +
      '<circle cx="226" cy="130" r="3" fill="#7A4E0E" opacity=".4"/>' +
      "</svg>",
  };

  var UI = {
    arrow:
      '<svg class="arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
    check:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" aria-hidden="true"><path d="M20 6L9 17l-5-5"/></svg>',
    search:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/></svg>',
    star:
      '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2.6l2.9 5.9 6.5.9-4.7 4.6 1.1 6.5L12 17.4 6.2 20.5l1.1-6.5L2.6 9.4l6.5-.9z"/></svg>',
    close:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>',
  };

  var CAT_BY_KEY = {};
  var CAT_LABEL = {};
  C.CATEGORIES.forEach(function (cat) {
    CAT_BY_KEY[cat.key] = cat;
    CAT_LABEL[cat.key] = cat.label;
  });

  /* ---------- Toast ---------- */
  function toast(message) {
    var old = $(".toast");
    if (old) old.remove();
    var t = document.createElement("div");
    t.className = "toast";
    t.setAttribute("role", "status");
    t.innerHTML = UI.check + "<span>" + esc(message) + "</span>";
    document.body.appendChild(t);
    requestAnimationFrame(function () {
      t.classList.add("show");
    });
    setTimeout(function () {
      t.classList.remove("show");
      setTimeout(function () {
        t.remove();
      }, 380);
    }, 3200);
  }

  /* ---------- Header / mobile nav ---------- */
  function initNav() {
    var toggle = $(".nav-toggle");
    var nav = $(".main-nav");
    if (!toggle || !nav) return;

    function closeNav() {
      nav.classList.remove("open");
      toggle.classList.remove("open");
      toggle.setAttribute("aria-expanded", "false");
      toggle.setAttribute("aria-label", "Open menu");
    }

    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("open");
      toggle.classList.toggle("open", open);
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
      toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    });

    $$(".main-nav a").forEach(function (a) {
      a.addEventListener("click", function () {
        if (window.innerWidth <= 900) closeNav();
      });
    });

    document.addEventListener("click", function (e) {
      if (window.innerWidth > 900) return;
      if (!nav.contains(e.target) && !toggle.contains(e.target)) closeNav();
    });

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") closeNav();
    });

    window.addEventListener("resize", function () {
      if (window.innerWidth > 900) closeNav();
    });
  }

  function initHeader() {
    var header = $(".site-header");
    if (!header) return;
    var onScroll = function () {
      header.classList.toggle("scrolled", window.scrollY > 8);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }

  /* ---------- Reveal + marquee + year ---------- */
  function initReveal() {
    var items = $$(".reveal");
    if (!items.length) return;
    if (!("IntersectionObserver" in window)) {
      items.forEach(function (el) {
        el.classList.add("in");
      });
      return;
    }
    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("in");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    items.forEach(function (el) {
      io.observe(el);
    });
  }

  function initMarquee() {
    $$(".marquee-track").forEach(function (track) {
      if (track.dataset.duplicated) return;
      track.innerHTML = track.innerHTML + track.innerHTML;
      track.dataset.duplicated = "1";
    });
  }

  function initYear() {
    $$("[data-year]").forEach(function (el) {
      el.textContent = new Date().getFullYear();
    });
  }

  /* ---------- Open now (IST) ---------- */
  var IST_TIME = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Asia/Kolkata",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  });

  function istMinutes() {
    var parts = IST_TIME.formatToParts(new Date());
    var hour = 0;
    var minute = 0;
    parts.forEach(function (p) {
      if (p.type === "hour") hour = parseInt(p.value, 10);
      if (p.type === "minute") minute = parseInt(p.value, 10);
    });
    return hour * 60 + minute;
  }

  function initOpenStatus() {
    var els = $$("[data-open-status]");
    if (!els.length) return;

    var opens = 10 * 60; // 10:00
    var closes = 23 * 60 + 30; // 23:30

    function paint() {
      var now = istMinutes();
      var isOpen = now >= opens && now < closes;
      els.forEach(function (el) {
        el.classList.toggle("is-open", isOpen);
        el.classList.toggle("is-closed", !isOpen);
        el.textContent = isOpen ? "Open now · closes 11:30 pm" : "Closed · opens 10:00 am";
      });
    }

    paint();
    setInterval(paint, 60000);
  }

  /* ---------- Menu ---------- */
  function menuCardHTML(item) {
    var cat = CAT_BY_KEY[item.category] || C.CATEGORIES[0];
    var bestseller = item.bestseller
      ? '<span class="badge badge-bestseller menu-flag">' + UI.star + "Bestseller</span>"
      : "";
    var price =
      item.price == null
        ? '<span class="menu-price tbc">Price TBC</span>'
        : '<span class="menu-price">' + fmtINR(item.price) + "</span>";
    var size = item.volume ? esc(item.volume) : item.todo ? "Size TBC" : "";
    var todo = item.todo
      ? '<span class="badge badge-todo">TODO</span><p class="fine-print">' + esc(item.todo) + "</p>"
      : "";

    return (
      '<article class="menu-card' + (item.todo ? " is-todo" : "") + '" data-item="' + esc(item.id) + '">' +
      '<div class="menu-media menu-media--' + cat.key + '">' +
      '<span class="menu-cat">' + esc(cat.label) + "</span>" +
      bestseller +
      (ART[cat.art] || ART.hot) +
      "</div>" +
      '<div class="menu-body">' +
      "<h3>" + esc(item.name) + "</h3>" +
      (todo ? '<div class="menu-tags">' + todo + "</div>" : "") +
      '<div class="menu-foot">' +
      '<span class="menu-size">' + size + "</span>" +
      price +
      "</div>" +
      "</div></article>"
    );
  }

  function initMenu() {
    var grid = $("[data-menu-grid]");
    if (!grid) return;

    // Home-page preview: a handful of named drinks, no tabs or search.
    var previewIds = grid.getAttribute("data-menu-preview");
    if (previewIds) {
      var picks = previewIds.split(",").map(function (id) {
        var wanted = id.trim();
        return C.MENU.filter(function (item) {
          return item.id === wanted;
        })[0];
      }).filter(Boolean);
      if (!picks.length) picks = C.MENU.slice(0, 3);
      grid.innerHTML = picks.map(menuCardHTML).join("");
      return;
    }

    var search = $("[data-menu-search]");
    var countEl = $("[data-menu-count]");
    var tabs = $$("[data-filter]");
    var state = { cat: "hot", q: "" };

    function paintTabs() {
      tabs.forEach(function (tab) {
        var active = tab.getAttribute("data-filter") === state.cat;
        tab.classList.toggle("active", active);
        tab.setAttribute("aria-pressed", active ? "true" : "false");
      });
    }

    function paint() {
      var q = state.q.toLowerCase().trim();
      var list = C.MENU.filter(function (item) {
        if (!q && item.category !== state.cat) return false;
        if (!q) return true;
        var hay = (item.name + " " + CAT_LABEL[item.category] + " " + item.volume + " " + (item.price == null ? "" : item.price)).toLowerCase();
        return hay.indexOf(q) !== -1;
      });

      paintTabs();

      if (countEl) {
        if (q) {
          countEl.textContent =
            list.length + (list.length === 1 ? " drink" : " drinks") + ' matching "' + state.q.trim() + '"';
        } else {
          countEl.textContent =
            list.length + (list.length === 1 ? " drink" : " drinks") + " in " + CAT_LABEL[state.cat];
        }
      }

      if (!list.length) {
        grid.innerHTML =
          '<div class="empty-state" style="grid-column:1/-1">' +
          UI.search +
          "<h3>No drinks match that search.</h3>" +
          "<p>Try a different word, or go back to the full menu.</p>" +
          '<button class="btn btn-espresso" type="button" data-reset-menu>Show the menu</button>' +
          "</div>";
        return;
      }

      grid.innerHTML = list.map(menuCardHTML).join("");
    }

    tabs.forEach(function (tab) {
      tab.addEventListener("click", function () {
        state.cat = tab.getAttribute("data-filter") || "hot";
        state.q = "";
        if (search) search.value = "";
        paint();
      });
    });

    if (search) {
      search.addEventListener("input", function () {
        state.q = search.value || "";
        paint();
      });
    }

    grid.addEventListener("click", function (e) {
      if (e.target.closest("[data-reset-menu]")) {
        state.cat = "hot";
        state.q = "";
        if (search) search.value = "";
        paint();
      }
    });

    paint();
  }

  /* ---------- Lightbox (gallery) ---------- */
  function initLightbox() {
    var dialog = $("#lightbox");
    if (!dialog) return;

    var img = $("[data-lightbox-img]", dialog);
    var caption = $("[data-lightbox-caption]", dialog);
    var closeBtn = $("[data-lightbox-close]", dialog);
    var supported = typeof dialog.showModal === "function";

    function open(trigger) {
      var src = trigger.getAttribute("data-src");
      if (!src) return;
      if (!supported) {
        window.open(src, "_blank", "noopener");
        return;
      }
      img.setAttribute("src", src);
      img.setAttribute("alt", trigger.getAttribute("data-alt") || "");
      var srcset = trigger.getAttribute("data-srcset");
      if (srcset) img.setAttribute("srcset", srcset);
      else img.removeAttribute("srcset");
      img.setAttribute("sizes", trigger.getAttribute("data-sizes") || "92vw");
      if (caption) caption.textContent = trigger.getAttribute("data-caption") || "";
      dialog.showModal();
      if (closeBtn) closeBtn.focus();
    }

    document.addEventListener("click", function (e) {
      var trigger = e.target.closest("[data-lightbox]");
      if (trigger) {
        e.preventDefault();
        open(trigger);
        return;
      }
      if (e.target.closest("[data-lightbox-close]")) {
        dialog.close();
      }
    });

    dialog.addEventListener("click", function (e) {
      if (e.target === dialog) dialog.close();
    });

    dialog.addEventListener("close", function () {
      img.removeAttribute("src");
      img.removeAttribute("srcset");
      img.setAttribute("alt", "");
      if (caption) caption.textContent = "";
    });
  }

  /* ---------- Booking form ---------- */
  var IST_DATE = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Kolkata",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  });

  function todayISO() {
    return IST_DATE.format(new Date());
  }

  function prettyDate(iso) {
    var parts = iso.split("-");
    if (parts.length !== 3) return iso;
    var d = new Date(Number(parts[0]), Number(parts[1]) - 1, Number(parts[2]));
    return d.toLocaleDateString("en-IN", { weekday: "short", day: "numeric", month: "short", year: "numeric" });
  }

  function prettyTime(value) {
    var parts = String(value || "").split(":");
    if (parts.length !== 2) return value;
    var h = Number(parts[0]);
    var m = Number(parts[1]);
    var suffix = h >= 12 ? "pm" : "am";
    var h12 = h % 12 || 12;
    return h12 + ":" + pad(m) + " " + suffix;
  }

  function validPhone(v) {
    var digits = String(v || "").replace(/\D/g, "");
    return digits.length >= 10 && digits.length <= 13;
  }

  function markField(el, ok) {
    var wrap = el.closest(".field");
    if (wrap) wrap.classList.toggle("invalid", !ok);
    el.classList.toggle("error", !ok);
  }

  function clearFieldOnInput(el) {
    var evt = el.tagName === "SELECT" ? "change" : "input";
    el.addEventListener(evt, function () {
      markField(el, true);
    });
  }

  function waUrl(message) {
    return "https://wa.me/" + C.CONTACT.whatsapp + "?text=" + encodeURIComponent(message);
  }

  function initBooking() {
    var form = $("[data-booking-form]");
    if (!form) return;

    var success = $("[data-booking-success]");
    var dateEl = $("#bk-date");
    var timeEl = $("#bk-time");
    var fallback = $("[data-booking-wa]");
    var today = todayISO();

    if (dateEl) {
      dateEl.min = today;
      dateEl.value = today;
    }

    $$("input, select, textarea", form).forEach(clearFieldOnInput);

    form.addEventListener("submit", function (e) {
      e.preventDefault();

      var name = $("#bk-name");
      var phone = $("#bk-phone");
      var people = $("#bk-people");
      var occasion = $("#bk-occasion");
      var date = dateEl ? dateEl.value : "";
      var time = timeEl ? timeEl.value : "";

      var timeOk = !!time && time >= "10:00" && time <= "23:30";
      var dateOk = !!date && date >= today;

      var checks = [
        [name, name.value.trim().length >= 2],
        [phone, validPhone(phone.value)],
        [dateEl, dateOk],
        [timeEl, timeOk],
        [people, !!people.value],
        [occasion, !!occasion.value],
      ];

      var firstBad = null;
      checks.forEach(function (pair) {
        if (!pair[0]) return;
        markField(pair[0], pair[1]);
        if (!pair[1] && !firstBad) firstBad = pair[0];
      });

      if (firstBad) {
        firstBad.focus();
        toast("Please check the highlighted details.");
        return;
      }

      var message =
        C.CONTACT.whatsappText + ".\n\n" +
        "Name: " + name.value.trim() + "\n" +
        "Phone: " + phone.value.trim() + "\n" +
        "Date: " + prettyDate(date) + "\n" +
        "Time: " + prettyTime(time) + "\n" +
        "People: " + people.value + "\n" +
        "Occasion: " + occasion.value;

      var url = waUrl(message);
      if (fallback) fallback.href = url;
      window.open(url, "_blank", "noopener");

      if (success) {
        var nameSlot = $("[data-booking-name]", success);
        if (nameSlot) nameSlot.textContent = name.value.trim().split(" ")[0] || "friend";
        form.hidden = true;
        success.classList.add("show");
        success.scrollIntoView({ behavior: "smooth", block: "center" });
      }
      toast("Opening WhatsApp to confirm your table.");
    });

    var again = $("[data-book-again]");
    if (again) {
      again.addEventListener("click", function () {
        form.hidden = false;
        if (success) success.classList.remove("show");
        form.reset();
        if (dateEl) dateEl.value = today;
        var firstName = $("#bk-name");
        if (firstName) firstName.focus();
      });
    }
  }

  /* ---------- Boot ---------- */
  function boot() {
    initNav();
    initHeader();
    initReveal();
    initMarquee();
    initYear();
    initOpenStatus();
    initMenu();
    initLightbox();
    initBooking();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }

  window.CoffeeBean = {
    toast: toast,
    fmtINR: fmtINR,
    contact: C.CONTACT,
    menu: C.MENU,
  };
})();
