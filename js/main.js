document.addEventListener("DOMContentLoaded", function () {
  var menuToggle = document.querySelector(".menu-toggle");
  var nav = document.querySelector(".main-nav");

  if (menuToggle && nav) {
    menuToggle.addEventListener("click", function () {
      nav.classList.toggle("is-open");
      menuToggle.setAttribute(
        "aria-expanded",
        nav.classList.contains("is-open") ? "true" : "false",
      );
    });
  }

  document.querySelectorAll("[data-prevent]").forEach(function (link) {
    link.addEventListener("click", function (event) {
      event.preventDefault();
    });
  });

  var filters = document.querySelectorAll("[data-filter]");
  if (filters.length) {
    var rows = document.querySelectorAll("[data-area]");
    var count = document.querySelector(".pub-count");
    filters.forEach(function (filter) {
      filter.addEventListener("click", function () {
        var selected = filter.getAttribute("data-filter");
        filters.forEach(function (item) {
          item.classList.toggle("selected", item === filter);
        });
        var visible = 0;
        rows.forEach(function (row) {
          var show =
            selected === "All" || row.getAttribute("data-area") === selected;
          row.style.display = show ? "grid" : "none";
          if (show) visible += 1;
        });
        if (count)
          count.textContent =
            "Showing " + visible + " of " + rows.length + " publications";
      });
    });
  }
});
