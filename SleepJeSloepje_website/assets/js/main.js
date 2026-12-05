/* ==========================================================================
   SleepJeSloepje — interactie
   1. Uitklapmenu op mobiel
   2. Schaduw onder de header bij scrollen
   3. Huidig jaartal in de footer
   4. Contactformulier opent een kant-en-klare e-mail
   ========================================================================== */

(function () {
  "use strict";

  /* ---------- 1. Uitklapmenu ---------- */

  var menuKnop = document.querySelector(".menu-knop");
  var menu = document.getElementById("hoofdmenu");

  function zetMenu(open) {
    if (!menuKnop || !menu) return;
    menuKnop.setAttribute("aria-expanded", String(open));
    menuKnop.querySelector(".menu-knop__tekst").textContent = open ? "Sluiten" : "Menu";
    menu.classList.toggle("is-open", open);
  }

  if (menuKnop && menu) {
    menuKnop.addEventListener("click", function () {
      zetMenu(menuKnop.getAttribute("aria-expanded") !== "true");
    });

    menu.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        zetMenu(false);
      });
    });

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && menu.classList.contains("is-open")) {
        zetMenu(false);
        menuKnop.focus();
      }
    });

    window.matchMedia("(min-width: 961px)").addEventListener("change", function (mq) {
      if (mq.matches) zetMenu(false);
    });
  }

  /* ---------- 2. Header-schaduw ---------- */

  var header = document.querySelector(".header");

  function controleerScroll() {
    if (header) header.classList.toggle("is-gescrold", window.scrollY > 8);
  }

  window.addEventListener("scroll", controleerScroll, { passive: true });
  controleerScroll();

  /* ---------- 3. Jaartal ---------- */

  document.querySelectorAll("[data-jaar]").forEach(function (el) {
    el.textContent = new Date().getFullYear();
  });

  /* ---------- 4. Contactformulier ---------- */
  // De site heeft (nog) geen server die formulieren verstuurt. Daarom zet dit
  // script de ingevulde velden in een e-mail, die opent in het e-mailprogramma
  // van de bezoeker. Wil je later een echte verzendknop, gebruik dan een dienst
  // als Formspree of Netlify Forms en verwijder dit blok.

  var formulier = document.getElementById("contactformulier");

  if (formulier) {
    formulier.addEventListener("submit", function (e) {
      e.preventDefault();
      if (!formulier.reportValidity()) return;

      var data = new FormData(formulier);
      var waarde = function (naam) {
        return (data.get(naam) || "").toString().trim() || "-";
      };

      var onderwerp = "Aanvraag via website: " + waarde("soort");
      var regels = [
        "Naam: " + waarde("naam"),
        "Telefoon: " + waarde("telefoon"),
        "E-mail: " + waarde("email"),
        "Soort klus: " + waarde("soort"),
        "Boot (type en lengte): " + waarde("boot"),
        "Locatie (van en naar): " + waarde("locatie"),
        "",
        waarde("bericht")
      ];

      window.location.href =
        "mailto:info@sleepjesloepje.nl" +
        "?subject=" + encodeURIComponent(onderwerp) +
        "&body=" + encodeURIComponent(regels.join("\n"));
    });
  }
})();
