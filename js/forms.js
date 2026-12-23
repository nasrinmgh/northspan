/* Northspan - shared contact / newsletter forms */
(function () {
  var contact = document.getElementById("contact-form");
  if (contact) {
    contact.addEventListener("submit", function (e) {
      e.preventDefault();
      var name = (contact.querySelector('[name="name"]').value || "").trim();
      var email = (contact.querySelector('[name="email"]').value || "").trim();
      var message = (contact.querySelector('[name="message"]').value || "").trim();
      if (!name || !email || !message) {
        Northspan.toast("Name, email, and message are required.");
        return;
      }
      NorthspanStore.push("messages", {
        id: NorthspanStore.ticketId("MSG"),
        from: name,
        email: email,
        body: message,
        createdAt: new Date().toISOString()
      });
      contact.reset();
      Northspan.toast("Message saved locally. No email was sent.");
    });
  }

  var news = document.getElementById("newsletter-form");
  if (news) {
    news.addEventListener("submit", function (e) {
      e.preventDefault();
      var email = (news.querySelector('[name="email"]').value || "").trim();
      if (!email) {
        Northspan.toast("Enter an email.");
        return;
      }
      var list = NorthspanStore.read("newsletter", []);
      list.unshift({ email: email, createdAt: new Date().toISOString() });
      NorthspanStore.write("newsletter", list);
      news.reset();
      Northspan.toast("Newsletter signup stored locally.");
    });
  }

  /* FAQ accordion reuse */
  document.querySelectorAll(".faq-list .accordion-trigger").forEach(function (btn) {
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
})();
