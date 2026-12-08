document.addEventListener("DOMContentLoaded", function () {
  const themeToggle = document.getElementById("themeToggle");
  const menuToggle = document.getElementById("menuToggle");
  const mobileMenu = document.getElementById("mobileMenu");

  if (localStorage.getItem("theme") === "dark")
    document.body.classList.add("dark");
  updateThemeIcon();

  if (themeToggle) {
    themeToggle.addEventListener("click", function () {
      document.body.classList.toggle("dark");
      localStorage.setItem(
        "theme",
        document.body.classList.contains("dark") ? "dark" : "light",
      );
      updateThemeIcon();
    });
  }

  function updateThemeIcon() {
    if (themeToggle)
      themeToggle.textContent = document.body.classList.contains("dark")
        ? "☀️"
        : "🌙";
  }

  if (menuToggle && mobileMenu) {
    menuToggle.addEventListener("click", function () {
      mobileMenu.classList.toggle("show");
    });
  }

  const homeSearch = document.getElementById("homeSearch");
  const searchResults = document.getElementById("searchResults");

  const tutorials = [
    { name: "Python Variables", category: "Python", url: "python.html" },
    {
      name: "Python If Else",
      category: "Python",
      url: "python.html#conditions",
    },
    { name: "HTML Basics", category: "HTML", url: "html.html" },
    {
      name: "HTML Headings & Links",
      category: "HTML",
      url: "html.html#headings",
    },
    { name: "CSS Selectors", category: "CSS", url: "css.html" },
    { name: "CSS Flexbox", category: "CSS", url: "css.html#flexbox" },
    {
      name: "JavaScript Variables",
      category: "JavaScript",
      url: "javascript.html",
    },
    {
      name: "JavaScript Functions",
      category: "JavaScript",
      url: "javascript.html#functions",
    },
  ];

  if (homeSearch && searchResults) {
    homeSearch.addEventListener("input", function () {
      const query = this.value.toLowerCase().trim();
      searchResults.innerHTML = "";
      if (!query) return;

      tutorials
        .filter((t) =>
          (t.name + " " + t.category).toLowerCase().includes(query),
        )
        .slice(0, 6)
        .forEach((t) => {
          const link = document.createElement("a");
          link.href = t.url;
          link.textContent = t.name + " — " + t.category;
          searchResults.appendChild(link);
        });

      if (!searchResults.children.length) {
        searchResults.innerHTML = '<div class="card">No tutorials found.</div>';
      }
    });
  }

  const tutorialSearch = document.getElementById("tutorialSearch");
  const items = document.querySelectorAll(".tutorial-item");
  const filters = document.querySelectorAll(".filter");
  let selectedCategory =
    new URLSearchParams(location.search).get("category") || "All";

  function filterTutorials() {
    const query = tutorialSearch
      ? tutorialSearch.value.toLowerCase().trim()
      : "";
    let visible = 0;

    items.forEach((item) => {
      const matchesCategory =
        selectedCategory === "All" ||
        item.dataset.category === selectedCategory;
      const matchesSearch = item.dataset.search.includes(query);
      item.style.display = matchesCategory && matchesSearch ? "block" : "none";
      if (matchesCategory && matchesSearch) visible++;
    });

    const noResults = document.getElementById("noResults");
    if (noResults) noResults.style.display = visible ? "none" : "block";
  }

  filters.forEach((button) => {
    if (button.dataset.category === selectedCategory)
      button.classList.add("active");
    else button.classList.remove("active");

    button.addEventListener("click", function () {
      selectedCategory = this.dataset.category;
      filters.forEach((b) => b.classList.remove("active"));
      this.classList.add("active");
      filterTutorials();
    });
  });

  if (tutorialSearch) tutorialSearch.addEventListener("input", filterTutorials);
  if (items.length) filterTutorials();
});
