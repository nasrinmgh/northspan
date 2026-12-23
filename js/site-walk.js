/* Northspan - Site Walk Scheduler */
(function () {
  var form = document.getElementById("site-walk-form");
  if (!form) return;

  var photoData = "";
  var preview = document.getElementById("photo-preview");
  var fileInput = form.querySelector('[name="photo"]');

  if (fileInput) {
    fileInput.addEventListener("change", function () {
      var file = fileInput.files && fileInput.files[0];
      if (!file) {
        photoData = "";
        if (preview) {
          preview.hidden = true;
          preview.removeAttribute("src");
        }
        return;
      }
      if (!file.type.match(/^image\//)) {
        Northspan.toast("Choose an image file.");
        fileInput.value = "";
        return;
      }
      if (file.size > 2.5 * 1024 * 1024) {
        Northspan.toast("Keep photos under 2.5MB for local theater.");
        fileInput.value = "";
        return;
      }
      var reader = new FileReader();
      reader.onload = function () {
        photoData = String(reader.result || "");
        if (preview) {
          preview.src = photoData;
          preview.hidden = false;
        }
      };
      reader.readAsDataURL(file);
    });
  }

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var dateWindow = (form.querySelector('[name="dateWindow"]').value || "").trim();
    var address = (form.querySelector('[name="address"]').value || "").trim();
    var projectType = form.querySelector('[name="projectType"]').value || "";
    var note = (form.querySelector('[name="note"]').value || "").trim();
    if (!dateWindow || !address || !projectType) {
      Northspan.toast("Date window, address, and project type are required.");
      return;
    }
    var id = NorthspanStore.ticketId("WALK");
    NorthspanStore.push("site_walks", {
      id: id,
      dateWindow: dateWindow,
      address: address,
      projectType: projectType,
      note: note,
      photoName: fileInput && fileInput.files[0] ? fileInput.files[0].name : "",
      photoData: photoData ? "[local image attached]" : "",
      createdAt: new Date().toISOString()
    });
    form.reset();
    photoData = "";
    if (preview) {
      preview.hidden = true;
      preview.removeAttribute("src");
    }
    Northspan.toast("Site walk " + id + " scheduled locally.");
  });
})();
