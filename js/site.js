/* Northspan Commercial - shared chrome */
(function () {
  var root = document.body.getAttribute("data-root") || "";
  var page = document.body.getAttribute("data-page") || "home";
  var homeReveal = document.body.getAttribute("data-home-reveal") === "true";

  if (!document.getElementById("northspan-sprite")) {
    document.body.insertAdjacentHTML(
      "afterbegin",
      '<svg id="northspan-sprite" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false" style="position:absolute;width:0;height:0;overflow:hidden">' +
        '<symbol id="icon-buildings" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M10 12h4"/><path d="M10 8h4"/><path d="M14 21v-3a2 2 0 0 0-4 0v3"/><path d="M6 10H4a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-2"/><path d="M6 21V5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v16"/></symbol>' +
        '<symbol id="icon-shield" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/></symbol>' +
        '<symbol id="icon-leaf" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z"/><path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12"/></symbol>' +
        '<symbol id="icon-check" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></symbol>' +
        '<symbol id="icon-hammer" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="m15 12-8.373 8.373a1 1 0 1 1-3-3L12 9"/><path d="m18 15 4-4"/><path d="m21.5 11.5-1.914-1.914A2 2 0 0 1 19 8.172V7l-2.26-2.26a6 6 0 0 0-4.202-1.756L9 2.96l.92.82A6.18 6.18 0 0 1 12 8.4V10l2 2h1.172a2 2 0 0 1 1.414.586L18.5 14.5"/></symbol>' +
        '<symbol id="icon-map" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></symbol>' +
        '<symbol id="icon-menu" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M4 5h16"/><path d="M4 12h16"/><path d="M4 19h16"/></symbol>' +
        '<symbol id="icon-close" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></symbol>' +
        '<symbol id="icon-phone" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/></symbol>' +
        '<symbol id="icon-mail" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></symbol>' +
        '<symbol id="icon-home" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></symbol>' +
        '<symbol id="icon-work" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><rect width="20" height="14" x="2" y="7" rx="2"/><path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2"/></symbol>' +
        '<symbol id="icon-services" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/></symbol>' +
        '<symbol id="icon-bid" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z"/><polyline points="14 2 14 8 20 8"/><line x1="16" x2="8" y1="13" y2="13"/><line x1="16" x2="8" y1="17" y2="17"/><line x1="10" x2="8" y1="9" y2="9"/></symbol>' +
        '<symbol id="icon-arrow-down" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M12 5v14"/><path d="m19 12-7 7-7-7"/></symbol>' +
        '<symbol id="icon-users" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></symbol>' +
        '<symbol id="icon-verified" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10z"/><path d="m9 12 2 2 4-4"/></symbol>' +
        "</svg>"
    );
  }

  function href(path) {
    return root + path;
  }

  function icon(id, cls) {
    var symbol = id.indexOf("icon-") === 0 ? id : "icon-" + id;
    return (
      '<svg class="icon' +
      (cls ? " " + cls : "") +
      '" aria-hidden="true" width="20" height="20" viewBox="0 0 24 24"><use href="#' +
      symbol +
      '"></use></svg>'
    );
  }

  function isActive(keys) {
    return keys.indexOf(page) !== -1 ? " is-active" : "";
  }

  window.Northspan = window.Northspan || {};
  Northspan.root = root;
  Northspan.page = page;
  Northspan.href = href;
  Northspan.icon = icon;

  Northspan.toast = function (message) {
    var host = document.querySelector(".toast-host");
    if (!host) {
      host = document.createElement("div");
      host.className = "toast-host";
      host.setAttribute("aria-live", "polite");
      document.body.appendChild(host);
    }
    var el = document.createElement("div");
    el.className = "toast";
    el.textContent = message;
    host.appendChild(el);
    setTimeout(function () {
      el.remove();
    }, 3400);
  };

  var footerHtml =
    '<div class="footer-inner">' +
    '<div class="footer-grid">' +
    '<div class="footer-left">' +
    '<div><h4 class="footer-label">Get in Touch</h4>' +
    '<a class="footer-phone" href="tel:+13035550142">(303) 555-0142</a>' +
    '<p class="footer-note">Mon-Fri 7:30am-5pm · Bids &amp; site walks by appointment</p></div>' +
    '<div class="footer-office-grid">' +
    '<div><div class="footer-office-title">' +
    icon("map") +
    "<span>Head Office</span></div>" +
    '<p class="footer-office-body">1840 Blake Street, Suite 400<br>Denver, CO 80202, USA</p></div>' +
    '<div><div class="footer-office-title">' +
    icon("mail") +
    "<span>Email</span></div>" +
    '<p class="footer-office-body">demo@northspan.example</p></div>' +
    "</div></div>" +
    '<div class="footer-right">' +
    '<div><h4 class="footer-label">Explore</h4>' +
    '<div class="footer-socials" style="flex-wrap:wrap">' +
    '<a class="btn btn--outline-light" href="' +
    href("pages/bid.html") +
    '" style="border-radius:999px;padding:0.65rem 1rem">Bid Intake</a>' +
    '<a class="btn btn--outline-light" href="' +
    href("pages/site-walk.html") +
    '" style="border-radius:999px;padding:0.65rem 1rem">Site Walk</a>' +
    '<a class="btn btn--outline-light" href="' +
    href("pages/portal-login.html") +
    '" style="border-radius:999px;padding:0.65rem 1rem">Portal</a>' +
    "</div></div>" +
    '<div class="footer-legal"><span style="display:block;margin-bottom:0.25rem">NORTHSPAN COMMERCIAL LLC</span>' +
    '<span style="display:block;font-size:0.6rem;color:#525252;text-transform:none;letter-spacing:0">Fiction catalog firm · Denver, Colorado</span>' +
    '<div class="footer-legal-mono">CO GC Theater Lic. DEMO-CO-GC-2006<br>ISO 9001 · 14001 · 45001 (demo marks only)</div>' +
    "</div></div></div>" +
    '<div class="footer-bottom"><div>&copy; 2026 Northspan Commercial</div><div>Commercial General Contractor</div></div>' +
    '<p class="footer-disclaimer">Fiction catalog website. Forms and portal are local theater. No live payments. Not construction or safety advice. ' +
    '<a href="' +
    href("pages/privacy.html") +
    '" style="color:#737373;text-decoration:underline">Privacy</a> · ' +
    '<a href="' +
    href("pages/terms.html") +
    '" style="color:#737373;text-decoration:underline">Terms</a></p>' +
    "</div>";

  var headerMount = document.getElementById("site-header");
  if (headerMount) {
    headerMount.outerHTML =
      '<a class="skip-link" href="#main">Skip to content</a>' +
      '<header class="site-header" id="site-header">' +
      '<a class="site-header__brand" href="' +
      href("index.html") +
      '">' +
      icon("buildings") +
      " NORTHSPAN</a>" +
      '<nav class="site-header__nav" aria-label="Primary">' +
      '<a class="' +
      isActive(["about"]).trim() +
      '" href="' +
      href("pages/about.html") +
      '">About</a>' +
      '<a class="' +
      isActive(["services", "service-commercial", "service-interiors", "service-pm", "service-industrial"]).trim() +
      '" href="' +
      href("pages/services.html") +
      '">Services</a>' +
      '<a class="' +
      isActive(["projects", "project-detail"]).trim() +
      '" href="' +
      href("pages/projects.html") +
      '">Projects</a>' +
      '<a class="' +
      isActive(["contact"]).trim() +
      '" href="' +
      href("pages/contact.html") +
      '">Contact</a>' +
      "</nav>" +
      '<a class="site-header__cta" href="' +
      (homeReveal ? "#contact" : href("pages/site-walk.html")) +
      '">Get in touch</a>' +
      '<button type="button" class="site-header__menu-btn" id="menu-open" aria-label="Open menu" aria-expanded="false" aria-controls="site-drawer">' +
      icon("menu") +
      "</button>" +
      "</header>";
  }

  var drawerHost = document.getElementById("site-drawer-host");
  if (drawerHost) {
    drawerHost.innerHTML =
      '<div class="drawer" id="site-drawer" hidden>' +
      '<div class="drawer__backdrop" data-drawer-close></div>' +
      '<div class="drawer__panel" role="dialog" aria-modal="true" aria-label="Menu">' +
      '<button type="button" class="drawer__close" data-drawer-close aria-label="Close menu">' +
      icon("close") +
      "</button>" +
      '<nav class="drawer__links">' +
      '<a href="' +
      href("index.html") +
      '">Home</a>' +
      '<a class="' +
      isActive(["about"]).trim() +
      '" href="' +
      href("pages/about.html") +
      '">About</a>' +
      '<a class="' +
      isActive(["services", "service-commercial", "service-interiors", "service-pm", "service-industrial"]).trim() +
      '" href="' +
      href("pages/services.html") +
      '">Services</a>' +
      '<a class="' +
      isActive(["projects", "project-detail"]).trim() +
      '" href="' +
      href("pages/projects.html") +
      '">Projects</a>' +
      '<a class="' +
      isActive(["process"]).trim() +
      '" href="' +
      href("pages/process.html") +
      '">Process</a>' +
      '<a class="' +
      isActive(["safety"]).trim() +
      '" href="' +
      href("pages/safety.html") +
      '">Safety / ISO</a>' +
      '<a class="' +
      isActive(["bid"]).trim() +
      '" href="' +
      href("pages/bid.html") +
      '">Bid Intake</a>' +
      '<a class="' +
      isActive(["rfi"]).trim() +
      '" href="' +
      href("pages/rfi.html") +
      '">RFI Desk</a>' +
      '<a class="' +
      isActive(["site-walk"]).trim() +
      '" href="' +
      href("pages/site-walk.html") +
      '">Site Walk</a>' +
      '<a class="' +
      isActive(["portal", "portal-login"]).trim() +
      '" href="' +
      href("pages/portal-login.html") +
      '">Portal</a>' +
      '<a class="' +
      isActive(["faq"]).trim() +
      '" href="' +
      href("pages/faq.html") +
      '">FAQ</a>' +
      '<a class="' +
      isActive(["contact"]).trim() +
      '" href="' +
      href("pages/contact.html") +
      '">Contact</a>' +
      "</nav>" +
      '<div class="drawer__meta">(303) 555-0142<br>1840 Blake Street, Denver<br>Promo: SPAN10</div>' +
      "</div></div>";
  }

  var footerMount = document.getElementById("site-footer");
  if (footerMount) {
    if (homeReveal) {
      footerMount.outerHTML =
        '<footer id="contact" class="footer-sticky">' + footerHtml + "</footer>";
    } else {
      footerMount.outerHTML = '<footer class="site-footer" id="site-footer">' + footerHtml + "</footer>";
    }
  }

  var bottomMount = document.getElementById("bottom-nav");
  if (bottomMount) {
    bottomMount.innerHTML =
      '<nav class="bottom-nav" aria-label="Mobile">' +
      '<a class="' +
      isActive(["home"]).trim() +
      '" href="' +
      href("index.html") +
      '">' +
      icon("home") +
      "<span>Home</span></a>" +
      '<a class="' +
      isActive(["projects", "project-detail"]).trim() +
      '" href="' +
      href("pages/projects.html") +
      '">' +
      icon("work") +
      "<span>Work</span></a>" +
      '<a class="' +
      isActive(["services", "service-commercial", "service-interiors", "service-pm", "service-industrial"]).trim() +
      '" href="' +
      href("pages/services.html") +
      '">' +
      icon("services") +
      "<span>Services</span></a>" +
      '<a class="' +
      isActive(["bid"]).trim() +
      '" href="' +
      href("pages/bid.html") +
      '">' +
      icon("bid") +
      "<span>Bid</span></a>" +
      '<a class="' +
      isActive(["contact"]).trim() +
      '" href="' +
      href("pages/contact.html") +
      '">' +
      icon("phone") +
      "<span>Contact</span></a>" +
      "</nav>";
  }

  var drawer = document.getElementById("site-drawer");
  var openBtn = document.getElementById("menu-open");

  function openDrawer() {
    if (!drawer) return;
    drawer.hidden = false;
    requestAnimationFrame(function () {
      drawer.classList.add("is-open");
    });
    document.body.classList.add("has-drawer-open");
    if (openBtn) openBtn.setAttribute("aria-expanded", "true");
  }

  function closeDrawer() {
    if (!drawer) return;
    drawer.classList.remove("is-open");
    document.body.classList.remove("has-drawer-open");
    if (openBtn) openBtn.setAttribute("aria-expanded", "false");
    setTimeout(function () {
      if (!drawer.classList.contains("is-open")) drawer.hidden = true;
    }, 350);
  }

  if (openBtn) openBtn.addEventListener("click", openDrawer);
  document.addEventListener("click", function (e) {
    if (e.target.closest("[data-drawer-close]")) closeDrawer();
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") {
      closeDrawer();
      var lb = document.querySelector(".lightbox.is-open");
      if (lb) {
        lb.classList.remove("is-open");
        document.body.classList.remove("has-lightbox-open");
      }
    }
  });
})();
