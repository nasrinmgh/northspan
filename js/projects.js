/* Northspan - Projects Lab */
(function () {
  var grid = document.getElementById("project-grid");
  if (!grid) return;

  var root = document.body.getAttribute("data-root") || "";
  var projects = [
    { id: "01", title: "Blake Lobby Renovation", cat: "Interiors", img: "project-lobby.jpg", sf: "18,400 SF", delivery: "Interiors only", duration: "7 mo", blurb: "Stone reception, linear lighting, and millwork package for a downtown office lobby." },
    { id: "02", title: "Ridgeview Medical Shell", cat: "Commercial", img: "project-medical.jpg", sf: "42,000 SF", delivery: "CM", duration: "14 mo", blurb: "Outpatient shell with corridor MEP racks and future clinic TI readiness." },
    { id: "03", title: "Platte Warehouse", cat: "Industrial", img: "project-warehouse.jpg", sf: "96,000 SF", delivery: "Design-Build", duration: "11 mo", blurb: "High-bay warehouse with polished slab and clear height for distribution." },
    { id: "04", title: "North Academy Wing", cat: "Education", img: "project-school.jpg", sf: "28,500 SF", delivery: "Bid-Build", duration: "12 mo", blurb: "Classroom wing with curtain wall and shared commons adjacency." },
    { id: "05", title: "Union Hospitality Fit-Out", cat: "Interiors", img: "project-hospitality.jpg", sf: "9,200 SF", delivery: "Interiors only", duration: "5 mo", blurb: "Restaurant interiors with millwork bar and warm lighting package." },
    { id: "06", title: "Civic Parking Deck Detail", cat: "Commercial", img: "project-parking.jpg", sf: "Structure", delivery: "Bid-Build", duration: "9 mo", blurb: "Concrete ramp and column package with clean edge detailing." },
    { id: "07", title: "Larimer Office Floor", cat: "Commercial", img: "project-office.jpg", sf: "22,000 SF", delivery: "CM", duration: "6 mo", blurb: "Multi-tenant office floor plate with glass fronts and open workstations." },
    { id: "08", title: "Market Street Retail", cat: "Interiors", img: "project-retail.jpg", sf: "6,800 SF", delivery: "Interiors only", duration: "4 mo", blurb: "Retail shopfitting with display millwork and recessed lighting." },
    { id: "09", title: "Spear Curtain Wall", cat: "Commercial", img: "project-facade.jpg", sf: "Envelope", delivery: "Design-Build", duration: "8 mo", blurb: "Glass and metal panel facade package for a mid-rise commercial shell." },
    { id: "10", title: "Tech Lab TI", cat: "Industrial", img: "project-lab.jpg", sf: "14,200 SF", delivery: "CM", duration: "7 mo", blurb: "Laboratory TI with overhead racks and clean corridor sequencing." },
    { id: "11", title: "Tenant Improvement Suite", cat: "Interiors", img: "project-ti.jpg", sf: "11,500 SF", delivery: "Interiors only", duration: "5 mo", blurb: "Raised access floor TI for a professional services tenant." },
    { id: "12", title: "Campus Commons", cat: "Education", img: "project-commons.jpg", sf: "16,000 SF", delivery: "Bid-Build", duration: "10 mo", blurb: "Daylit atrium commons with terrazzo and clerestory windows." },
    { id: "13", title: "Dock & Yard Package", cat: "Industrial", img: "project-dock.jpg", sf: "Loading", delivery: "Design-Build", duration: "6 mo", blurb: "Loading dock and concrete apron for light industrial operations." },
    { id: "14", title: "Conference Core", cat: "Interiors", img: "project-conference.jpg", sf: "3,400 SF", delivery: "Interiors only", duration: "3 mo", blurb: "Glass conference suite with acoustic ceiling and AV-ready walls." }
  ];

  var filter = "All";
  var lightbox = document.getElementById("project-lightbox");
  var lbImg = document.getElementById("lb-img");
  var lbTitle = document.getElementById("lb-title");
  var lbMeta = document.getElementById("lb-meta");
  var lbBody = document.getElementById("lb-body");

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function render() {
    var list = projects.filter(function (p) {
      return filter === "All" || p.cat === filter;
    });
    grid.innerHTML = list
      .map(function (p) {
        return (
          '<article class="project-card" tabindex="0" role="button" data-id="' +
          p.id +
          '">' +
          '<div class="project-card__img"><img src="' +
          root +
          "assets/img/" +
          p.img +
          '" alt="' +
          escapeHtml(p.title) +
          '" loading="lazy"></div>' +
          '<div class="project-card__body">' +
          '<div class="project-card__index">' +
          p.id +
          " · " +
          escapeHtml(p.cat) +
          "</div>" +
          '<h3 class="project-card__title">' +
          escapeHtml(p.title) +
          "</h3>" +
          '<p class="project-card__meta">' +
          escapeHtml(p.sf) +
          " · " +
          escapeHtml(p.delivery) +
          "</p>" +
          "</div></article>"
        );
      })
      .join("");
  }

  function openProject(id) {
    var p = projects.find(function (x) {
      return x.id === id;
    });
    if (!p || !lightbox) return;
    if (lbImg) lbImg.src = root + "assets/img/" + p.img;
    if (lbTitle) lbTitle.textContent = p.title;
    if (lbMeta) lbMeta.textContent = p.sf + " · " + p.delivery + " · " + p.duration;
    if (lbBody) lbBody.textContent = p.blurb;
    lightbox.classList.add("is-open");
    document.body.classList.add("has-lightbox-open");
  }

  function closeLb() {
    if (!lightbox) return;
    lightbox.classList.remove("is-open");
    document.body.classList.remove("has-lightbox-open");
  }

  document.querySelectorAll("[data-filter]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      filter = btn.getAttribute("data-filter");
      document.querySelectorAll("[data-filter]").forEach(function (b) {
        b.classList.toggle("is-active", b === btn);
      });
      render();
    });
  });

  grid.addEventListener("click", function (e) {
    var card = e.target.closest(".project-card");
    if (card) openProject(card.getAttribute("data-id"));
  });
  grid.addEventListener("keydown", function (e) {
    if (e.key !== "Enter" && e.key !== " ") return;
    var card = e.target.closest(".project-card");
    if (card) {
      e.preventDefault();
      openProject(card.getAttribute("data-id"));
    }
  });

  document.querySelectorAll("[data-lb-close]").forEach(function (el) {
    el.addEventListener("click", closeLb);
  });
  if (lightbox) {
    lightbox.addEventListener("click", function (e) {
      if (e.target === lightbox) closeLb();
    });
  }

  render();
})();
