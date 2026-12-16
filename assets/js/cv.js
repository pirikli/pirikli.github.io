(function () {
  "use strict";

  function initialisePirikliCV() {
    var cv = document.getElementById("pirikli-cv");

    if (!cv) return;

    var printButton = cv.querySelector("#pirikli-cv-print");

    if (printButton) {
      printButton.addEventListener("click", function () {
        window.print();
      });
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener(
      "DOMContentLoaded",
      initialisePirikliCV,
      { once: true }
    );
  } else {
    initialisePirikliCV();
  }
})();