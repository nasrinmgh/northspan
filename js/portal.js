/* Northspan - Client Portal */
(function () {
  var DEMO_EMAIL = "demo@northspan.example";
  var DEMO_PASS = "buildtrue";
  var root = document.body.getAttribute("data-root") || "";

  var loginForm = document.getElementById("portal-login-form");
  if (loginForm) {
    loginForm.addEventListener("submit", function (e) {
      e.preventDefault();
      var email = (loginForm.querySelector('[name="email"]').value || "").trim().toLowerCase();
      var pass = loginForm.querySelector('[name="password"]').value || "";
      if (email === DEMO_EMAIL && pass === DEMO_PASS) {
        NorthspanStore.setSession({
          email: DEMO_EMAIL,
          loggedInAt: new Date().toISOString()
        });
        Northspan.toast("Signed in to project portal (local theater).");
        window.location.href = root + "pages/portal.html";
        return;
      }
      Northspan.toast("Use demo@northspan.example / buildtrue");
    });
  }

  var dash = document.getElementById("portal-dashboard");
  if (!dash) return;

  var session = NorthspanStore.getSession();
  if (!session) {
    window.location.href = root + "pages/portal-login.html";
    return;
  }

  var timeline = [
    "Inquiry",
    "Bid",
    "Award",
    "Mobilize",
    "Structure",
    "Interiors",
    "Punch",
    "Handover"
  ];
  var currentIndex = 4;

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function render() {
    var tl = document.getElementById("portal-timeline");
    if (tl) {
      tl.innerHTML = timeline
        .map(function (label, i) {
          var cls =
            i < currentIndex ? "is-done" : i === currentIndex ? "is-current" : "";
          return (
            '<li class="' +
            cls +
            '"><span class="timeline__dot"></span><span>' +
            escapeHtml(label) +
            (i === currentIndex ? " (current)" : "") +
            "</span></li>"
          );
        })
        .join("");
    }

    var bidsHost = document.getElementById("portal-bids");
    if (bidsHost) {
      var bids = NorthspanStore.getBids();
      bidsHost.innerHTML = bids.length
        ? bids
            .slice(0, 8)
            .map(function (b) {
              return (
                '<div class="portal-list-item"><strong>' +
                escapeHtml(b.id) +
                "</strong><span>" +
                escapeHtml((b.data && b.data.projectType) || "Bid") +
                " · " +
                escapeHtml(b.status) +
                "</span></div>"
              );
            })
            .join("")
        : '<p class="field-hint">No bids yet. Submit one via Bid Intake.</p>';
    }

    var rfiHost = document.getElementById("portal-rfis");
    if (rfiHost) {
      var rfis = NorthspanStore.getRfis();
      rfiHost.innerHTML = rfis.length
        ? rfis
            .slice(0, 8)
            .map(function (r) {
              return (
                '<div class="portal-list-item"><strong>' +
                escapeHtml(r.id) +
                "</strong><span>" +
                escapeHtml(r.subject) +
                " · " +
                escapeHtml(r.urgency) +
                "</span></div>"
              );
            })
            .join("")
        : '<p class="field-hint">No RFIs logged.</p>';
    }

    var msgHost = document.getElementById("portal-messages");
    if (msgHost) {
      var messages = NorthspanStore.getMessages();
      if (!messages.length) {
        messages = [
          {
            id: "msg_demo",
            from: "Jordan Blake",
            body: "Structure package is tracking. Site walk notes filed under WALK tickets.",
            createdAt: new Date().toISOString()
          }
        ];
        NorthspanStore.write("messages", messages);
      }
      msgHost.innerHTML = messages
        .map(function (m) {
          return (
            '<div class="portal-list-item"><strong>' +
            escapeHtml(m.from) +
            "</strong><span>" +
            escapeHtml(m.body) +
            "</span></div>"
          );
        })
        .join("");
    }

    var sessionEl = document.getElementById("portal-session");
    if (sessionEl) {
      sessionEl.textContent = "Signed in as " + session.email;
    }
  }

  var msgForm = document.getElementById("portal-msg-form");
  if (msgForm) {
    msgForm.addEventListener("submit", function (e) {
      e.preventDefault();
      var body = (msgForm.querySelector('[name="message"]').value || "").trim();
      if (!body) {
        Northspan.toast("Write a short message.");
        return;
      }
      NorthspanStore.push("messages", {
        id: NorthspanStore.ticketId("MSG"),
        from: "You",
        body: body,
        createdAt: new Date().toISOString()
      });
      msgForm.reset();
      Northspan.toast("Message saved locally.");
      render();
    });
  }

  var resetBtn = document.getElementById("reset-demo");
  if (resetBtn) {
    resetBtn.addEventListener("click", function () {
      NorthspanStore.resetDemo();
      Northspan.toast("Demo data cleared.");
      window.location.href = root + "pages/portal-login.html";
    });
  }

  var logoutBtn = document.getElementById("portal-logout");
  if (logoutBtn) {
    logoutBtn.addEventListener("click", function () {
      NorthspanStore.clearSession();
      window.location.href = root + "pages/portal-login.html";
    });
  }

  render();
})();
