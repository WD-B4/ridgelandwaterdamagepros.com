(function () {
  "use strict";
  var burger = document.getElementById("burger");
  var menu = document.getElementById("menu");
  if (!burger || !menu) return;
  var BREAK = 900;
  function closeAll() {
    menu.classList.remove("show");
    burger.setAttribute("aria-expanded", "false");
    burger.setAttribute("aria-label", "Open menu");
    var open = menu.querySelectorAll("li.open");
    for (var i = 0; i < open.length; i++) {
      open[i].classList.remove("open");
      var b = open[i].querySelector("button");
      if (b) b.setAttribute("aria-expanded", "false");
    }
  }
  burger.addEventListener("click", function () {
    var show = !menu.classList.contains("show");
    if (!show) { closeAll(); return; }
    menu.classList.add("show");
    burger.setAttribute("aria-expanded", "true");
    burger.setAttribute("aria-label", "Close menu");
  });
  var drops = menu.querySelectorAll("li.has-drop > button");
  for (var i = 0; i < drops.length; i++) {
    drops[i].addEventListener("click", function (e) {
      var li = e.currentTarget.parentNode;
      var willOpen = !li.classList.contains("open");
      var all = menu.querySelectorAll("li.open");
      for (var j = 0; j < all.length; j++) { all[j].classList.remove("open"); all[j].querySelector("button").setAttribute("aria-expanded", "false"); }
      if (willOpen) { li.classList.add("open"); e.currentTarget.setAttribute("aria-expanded", "true"); }
    });
  }
  window.addEventListener("resize", function () { if (window.innerWidth > BREAK) closeAll(); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") closeAll(); });
})();
