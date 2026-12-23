/* Northspan - Bid Intake Wizard */
(function () {
  var form = document.getElementById("bid-wizard");
  if (!form) return;

  var step = 1;
  var total = 7;
  var state = {
    projectType: "",
    delivery: "",
    sizeBand: "",
    timeline: "",
    budgetBand: "",
    city: "",
    state: "CO",
    scope: [],
    name: "",
    email: "",
    phone: "",
    company: "",
    promo: "",
    notes: ""
  };

  var types = [
    "Office",
    "Retail",
    "Healthcare",
    "Education",
    "Hospitality",
    "Industrial / Warehouse",
    "Tenant Improvement"
  ];
  var deliveries = ["Design-Build", "CM", "Bid-Build", "Interiors only"];
  var sizes = ["Under 5,000 SF", "5,000-15,000 SF", "15,000-40,000 SF", "40,000-100,000 SF", "100,000+ SF"];
  var timelines = ["0-3 months", "3-6 months", "6-12 months", "12-18 months", "18+ months"];
  var budgets = ["Under $1M", "$1M-$3M", "$3M-$8M", "$8M-$20M", "$20M+"];
  var scopes = ["Structure", "Envelope", "MEP coordination", "Millwork", "FF&E install support"];

  function $(sel) {
    return form.querySelector(sel);
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function renderChips(host, items, key, multi) {
    if (!host) return;
    host.innerHTML = items
      .map(function (label) {
        var active = multi
          ? state[key].indexOf(label) !== -1
          : state[key] === label;
        return (
          '<button type="button" class="chip' +
          (active ? " is-active" : "") +
          '" data-key="' +
          key +
          '" data-value="' +
          escapeHtml(label) +
          '" data-multi="' +
          (multi ? "1" : "0") +
          '">' +
          escapeHtml(label) +
          "</button>"
        );
      })
      .join("");
  }

  function renderDots() {
    var host = $("#wizard-dots");
    if (!host) return;
    var labels = ["Type", "Delivery", "Size", "Budget", "Scope", "Contact", "Review"];
    host.innerHTML = labels
      .map(function (label, i) {
        var n = i + 1;
        var cls = n === step ? " is-active" : n < step ? " is-done" : "";
        return '<span class="wizard-step-dot' + cls + '">' + n + ". " + label + "</span>";
      })
      .join("");
  }

  function renderReview() {
    var host = $("#review-summary");
    if (!host) return;
    var promoNote =
      state.promo.toUpperCase() === "SPAN10"
        ? "SPAN10 applied (theater courtesy note)."
        : state.promo
          ? "Promo entered: " + state.promo + " (unrecognized in demo)."
          : "No promo code.";
    function row(k, v) {
      return (
        '<div class="review-row"><dt>' +
        escapeHtml(k) +
        "</dt><dd>" +
        escapeHtml(v || "-") +
        "</dd></div>"
      );
    }
    host.innerHTML =
      '<dl class="review-box">' +
      row("Project type", state.projectType) +
      row("Delivery", state.delivery) +
      row("Size", state.sizeBand) +
      row("Timeline", state.timeline) +
      row("Budget", state.budgetBand) +
      row("Location", (state.city || "") + (state.city ? ", " : "") + state.state) +
      row("Scope", state.scope.join(", ") || "-") +
      row("Contact", state.name + " · " + state.email + " · " + state.phone) +
      row("Company", state.company) +
      row("Promo", promoNote) +
      row("Notes", state.notes) +
      "</dl>";
  }

  function showStep() {
    form.querySelectorAll(".wizard-pane").forEach(function (pane) {
      pane.classList.toggle("is-active", Number(pane.getAttribute("data-step")) === step);
    });
    renderDots();
    if (step === 7) renderReview();
    var back = $("#btn-back");
    var next = $("#btn-next");
    var submit = $("#btn-submit");
    if (back) back.style.display = step === 1 ? "none" : "";
    if (next) next.style.display = step === total ? "none" : "";
    if (submit) submit.style.display = step === total ? "" : "none";
  }

  function validate() {
    if (step === 1 && !state.projectType) return "Select a project type.";
    if (step === 2 && !state.delivery) return "Select a delivery method.";
    if (step === 3 && (!state.sizeBand || !state.timeline)) return "Select size and timeline.";
    if (step === 4 && (!state.budgetBand || !state.city.trim())) return "Add budget band and city.";
    if (step === 5 && !state.scope.length) return "Select at least one scope chip.";
    if (step === 6) {
      if (!state.name.trim() || !state.email.trim() || !state.phone.trim()) {
        return "Name, email, and phone are required.";
      }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(state.email.trim())) return "Enter a valid email.";
    }
    return "";
  }

  form.addEventListener("click", function (e) {
    var chip = e.target.closest(".chip[data-key]");
    if (!chip) return;
    var key = chip.getAttribute("data-key");
    var value = chip.getAttribute("data-value");
    var multi = chip.getAttribute("data-multi") === "1";
    if (multi) {
      var idx = state[key].indexOf(value);
      if (idx === -1) state[key].push(value);
      else state[key].splice(idx, 1);
      renderChips(chip.parentElement, scopes, "scope", true);
    } else {
      state[key] = value;
      var host = chip.parentElement;
      var map = {
        projectType: types,
        delivery: deliveries,
        sizeBand: sizes,
        timeline: timelines,
        budgetBand: budgets
      };
      if (map[key]) renderChips(host, map[key], key, false);
    }
  });

  form.addEventListener("input", function (e) {
    var t = e.target;
    if (!t.name) return;
    if (t.name in state) state[t.name] = t.value;
  });

  var btnNext = $("#btn-next");
  var btnBack = $("#btn-back");
  var btnSubmit = $("#btn-submit");
  var btnPrint = $("#btn-print");

  if (btnNext) {
    btnNext.addEventListener("click", function () {
      var err = validate();
      if (err) {
        Northspan.toast(err);
        return;
      }
      step = Math.min(total, step + 1);
      showStep();
    });
  }
  if (btnBack) {
    btnBack.addEventListener("click", function () {
      step = Math.max(1, step - 1);
      showStep();
    });
  }
  if (btnSubmit) {
    btnSubmit.addEventListener("click", function () {
      var err = validate();
      if (err) {
        Northspan.toast(err);
        return;
      }
      var id = NorthspanStore.ticketId("BID");
      var record = {
        id: id,
        createdAt: new Date().toISOString(),
        status: "Received",
        data: JSON.parse(JSON.stringify(state))
      };
      NorthspanStore.push("bids", record);
      Northspan.toast("Bid " + id + " saved locally.");
      step = 1;
      state.scope = [];
      state.promo = "";
      state.notes = "";
      form.reset();
      state.projectType = "";
      state.delivery = "";
      state.sizeBand = "";
      state.timeline = "";
      state.budgetBand = "";
      state.city = "";
      state.state = "CO";
      state.name = "";
      state.email = "";
      state.phone = "";
      state.company = "";
      initChips();
      showStep();
    });
  }
  if (btnPrint) {
    btnPrint.addEventListener("click", function () {
      window.print();
    });
  }

  function initChips() {
    renderChips($("#type-chips"), types, "projectType", false);
    renderChips($("#delivery-chips"), deliveries, "delivery", false);
    renderChips($("#size-chips"), sizes, "sizeBand", false);
    renderChips($("#timeline-chips"), timelines, "timeline", false);
    renderChips($("#budget-chips"), budgets, "budgetBand", false);
    renderChips($("#scope-chips"), scopes, "scope", true);
  }

  initChips();
  showStep();
})();
