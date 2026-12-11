"use strict";

document.addEventListener("DOMContentLoaded", function () {
  // 1. FILTER PROJECTS BY CATEGORY

  const projectButtons = document.querySelectorAll(
    "[data-project-filter]"
  );
  const projectCards = document.querySelectorAll(".project-item");
  const projectCount = document.getElementById("projectCount");

  function filterProjects(category) {
    let visibleCount = 0;

    projectCards.forEach(function (card) {
      const matches =
        category === "all" || card.dataset.category === category;

      card.classList.toggle("d-none", !matches);

      if (matches) {
        visibleCount++;
      }
    });

    projectButtons.forEach(function (button) {
      const isSelected = button.dataset.projectFilter === category;

      button.classList.toggle("active", isSelected);
      button.classList.toggle("btn-primary", isSelected);
      button.classList.toggle("btn-outline-light", !isSelected);
      button.setAttribute("aria-pressed", String(isSelected));
    });

    if (projectCount) {
      const noun = visibleCount === 1 ? "project" : "projects";
      projectCount.textContent = `Showing ${visibleCount} ${noun}`;
    }
  }

  projectButtons.forEach(function (button) {
    button.addEventListener("click", function () {
      filterProjects(button.dataset.projectFilter);
    });
  });

  filterProjects("all");


  // 2. SEARCH MODULES AND FILTER BY STAGE

  const gradeSearch = document.getElementById("gradeSearch");
  const gradeStage = document.getElementById("gradeStage");
  const gradeRows = document.querySelectorAll("#gradesTable tbody tr");
  const gradeCount = document.getElementById("gradeCount");
  const gradesEmpty = document.getElementById("gradesEmpty");

  function filterGrades() {
    const query = gradeSearch.value.trim().toLowerCase();
    const selectedStage = gradeStage.value;
    let visibleCount = 0;

    gradeRows.forEach(function (row) {
      const moduleName = row.querySelector("th").textContent.toLowerCase();

      const matchesSearch = moduleName.includes(query);
      const matchesStage =
        selectedStage === "all" || row.dataset.stage === selectedStage;

      const isVisible = matchesSearch && matchesStage;

      row.classList.toggle("d-none", !isVisible);

      if (isVisible) {
        visibleCount++;
      }
    });

    if (gradeCount) {
      const noun = visibleCount === 1 ? "module" : "modules";
      gradeCount.textContent = `Showing ${visibleCount} ${noun}`;
    }

    if (gradesEmpty) {
      gradesEmpty.classList.toggle("d-none", visibleCount !== 0);
    }
  }

  if (gradeSearch && gradeStage) {
    gradeSearch.addEventListener("input", filterGrades);
    gradeStage.addEventListener("change", filterGrades);

    filterGrades();
  }


  const mainMenu = document.getElementById("mainMenu");
  const menuToggle = document.querySelector(
    '[data-bs-target="#mainMenu"]'
  );

  if (mainMenu && menuToggle && window.bootstrap) {
    mainMenu.querySelectorAll('a[href^="#"]').forEach(function (link) {
      link.addEventListener("click", function () {
        const isMobileMenu =
          window.getComputedStyle(menuToggle).display !== "none";

        if (isMobileMenu && mainMenu.classList.contains("show")) {
          bootstrap.Collapse.getOrCreateInstance(mainMenu, {
            toggle: false
          }).hide();
        }
      });
    });
  }
});
