(function () {
  var MSG_EN = "This is a preview copy, so the form is not connected yet.";
  var MSG_AR = "هذه نسخة معاينة، لذا النموذج غير متصل بعد.";
  function line() {
    var lang = (document.documentElement.lang || "").toLowerCase();
    var dir = document.documentElement.dir;
    return lang.indexOf("ar") === 0 || dir === "rtl" ? MSG_AR : MSG_EN;
  }
  function show(form) {
    var box = form.querySelector(".form-error");
    if (!box) {
      box = document.createElement("div");
      box.className = "form-error";
      box.setAttribute("role", "alert");
      var icon = form.querySelector(".form-privacy svg");
      if (icon) {
        var svg = icon.cloneNode(true);
        svg.setAttribute("width", "18");
        svg.setAttribute("height", "18");
        box.appendChild(svg);
      }
      box.appendChild(document.createTextNode(line()));
      var btn = form.querySelector('button[type="submit"]');
      if (btn && btn.parentNode) btn.parentNode.insertBefore(box, btn);
      else form.appendChild(box);
    }
  }
  document.addEventListener("submit", function (e) {
    var form = e.target;
    if (!form || !form.classList || !form.classList.contains("contact-form")) return;
    e.preventDefault();
    e.stopPropagation();
    show(form);
  }, true);
})();
