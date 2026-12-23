/* Northspan - Safety / ISO theater */
(function () {
  document.querySelectorAll(".accordion-trigger").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var item = btn.closest(".accordion-item");
      var open = item.classList.contains("is-open");
      item.parentElement.querySelectorAll(".accordion-item").forEach(function (el) {
        el.classList.remove("is-open");
        var t = el.querySelector(".accordion-trigger");
        if (t) t.setAttribute("aria-expanded", "false");
      });
      if (!open) {
        item.classList.add("is-open");
        btn.setAttribute("aria-expanded", "true");
      }
    });
  });

  var form = document.getElementById("safety-ack-form");
  if (!form) return;

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var name = (form.querySelector('[name="name"]').value || "").trim();
    var checks = Array.prototype.slice
      .call(form.querySelectorAll('input[type="checkbox"]'))
      .filter(function (c) {
        return c.checked;
      })
      .map(function (c) {
        return c.value;
      });
    if (!name || checks.length < 4) {
      Northspan.toast("Name and all checklist items are required.");
      return;
    }
    var id = NorthspanStore.ticketId("SAFE");
    NorthspanStore.push("safety_acks", {
      id: id,
      name: name,
      checks: checks,
      createdAt: new Date().toISOString()
    });
    form.reset();
    Northspan.toast("Acknowledgment " + id + " stored locally (demo only).");
  });
})();
