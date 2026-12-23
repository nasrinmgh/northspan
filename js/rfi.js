/* Northspan - RFI Document Theater */
(function () {
  var form = document.getElementById("rfi-form");
  if (!form) return;

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function renderList() {
    var host = document.getElementById("rfi-list");
    if (!host) return;
    var list = NorthspanStore.getRfis();
    if (!list.length) {
      host.innerHTML = '<p class="field-hint">No RFIs yet. Submit one to open a demo ticket.</p>';
      return;
    }
    host.innerHTML = list
      .map(function (item) {
        return (
          '<article class="ticket">' +
          '<div class="ticket__id">' +
          escapeHtml(item.id) +
          " · " +
          escapeHtml(item.urgency) +
          "</div>" +
          '<div class="ticket__subj">' +
          escapeHtml(item.subject) +
          "</div>" +
          '<div class="ticket__meta">' +
          escapeHtml(item.discipline) +
          " · " +
          new Date(item.createdAt).toLocaleString() +
          "</div>" +
          "</article>"
        );
      })
      .join("");
  }

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var subject = (form.querySelector('[name="subject"]').value || "").trim();
    var discipline = form.querySelector('[name="discipline"]').value || "";
    var urgency = form.querySelector('[name="urgency"]').value || "";
    var note = (form.querySelector('[name="note"]').value || "").trim();
    if (!subject || !discipline || !urgency || !note) {
      Northspan.toast("Complete all RFI fields.");
      return;
    }
    var id = NorthspanStore.ticketId("RFI");
    NorthspanStore.push("rfis", {
      id: id,
      subject: subject,
      discipline: discipline,
      urgency: urgency,
      note: note,
      status: "Open",
      createdAt: new Date().toISOString()
    });
    form.reset();
    Northspan.toast("Ticket " + id + " logged locally.");
    renderList();
  });

  renderList();
})();
