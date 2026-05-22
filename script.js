"use strict";

document.addEventListener("DOMContentLoaded", function () {
  console.log("Glow Studio website loaded successfully.");

  const links = document.querySelectorAll("nav a");

  links.forEach(function (link) {
    link.addEventListener("click", function (event) {
      const targetId = link.getAttribute("href");

      if (targetId && targetId.startsWith("#")) {
        event.preventDefault();

        const section = document.querySelector(targetId);

        if (section) {
          section.scrollIntoView({
            behavior: "smooth"
          });
        }
      }
    });
  });
});