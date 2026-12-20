/*
  GRAND STAGE ENTERTAINMENT — THEME STYLESHEET LOADER
  Add this JavaScript to DJ Event Planner's Custom Scripting Code field.

  It loads the hosted main-theme CSS only when that stylesheet is not
  already present. It does not alter buttons, music links, or Music Database
  behavior. Keep the same CSS URL in the Custom CSS field when possible.
*/
(function () {
  "use strict";

  var stylesheetUrl = "https://cdn.jsdelivr.net/gh/jmar0822/grand-stage-client-portal@da5de5bfbaa15ffc999f236c078d5d0bbe8d9c52/grand_stage_chrome_white_background.css";
  var fileName = "grand_stage_chrome_white_background.css";

  function loadGrandStageTheme() {
    if (!document.head) {
      return;
    }

    var existingLinks = document.querySelectorAll('link[rel="stylesheet"]');

    for (var i = 0; i < existingLinks.length; i += 1) {
      var href = existingLinks[i].href || "";
      if (href.indexOf(fileName) !== -1) {
        return;
      }
    }

    var link = document.createElement("link");
    link.id = "grand-stage-main-theme";
    link.rel = "stylesheet";
    link.type = "text/css";
    link.href = stylesheetUrl;
    document.head.appendChild(link);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", loadGrandStageTheme, { once: true });
  } else {
    loadGrandStageTheme();
  }
}());
