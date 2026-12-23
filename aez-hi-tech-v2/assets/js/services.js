import { getMessage } from "./i18n.js";

const serviceCategories = [
  { id: "formation", icon: "⌂" },
  { id: "visas", icon: "◎" },
  { id: "pro", icon: "↗" },
  { id: "finance", icon: "◈" },
  { id: "compliance", icon: "◇" },
  { id: "digital", icon: "✳" }
];

export function initializeServiceDirectory(onServiceSelect) {
  const serviceGrid = document.getElementById("serviceGrid");
  const searchInput = document.getElementById("serviceSearch");
  const resultsStatus = document.getElementById("serviceResults");
  const filterButtons = document.querySelectorAll(".filter-button");

  if (!serviceGrid || !searchInput || !resultsStatus || filterButtons.length === 0) {
    throw new Error("The service directory is missing a required element.");
  }

  if (typeof onServiceSelect !== "function") {
    throw new TypeError("The service directory requires a service-selection handler.");
  }

  let groups = [];
  let activeCategory = "all";

  function applyFilters() {
    const query = searchInput.value.trim().toLocaleLowerCase();
    let visibleServices = 0;

    groups.forEach(group => {
      const categoryMatches =
        activeCategory === "all" || group.dataset.category === activeCategory;
      const options = group.querySelectorAll(".service-option");
      let visibleInGroup = 0;

      options.forEach(option => {
        const searchMatches = option.dataset.serviceName
          .toLocaleLowerCase()
          .includes(query);
        const visible = categoryMatches && searchMatches;

        option.hidden = !visible;
        if (visible) visibleInGroup += 1;
      });

      group.hidden = visibleInGroup === 0;
      visibleServices += visibleInGroup;
    });

    if (visibleServices === 0) {
      resultsStatus.textContent = getMessage("services.noResults");
    } else if (visibleServices === 1) {
      resultsStatus.textContent = getMessage("services.resultCountOne");
    } else {
      resultsStatus.textContent = getMessage("services.resultCount", {
        count: visibleServices
      });
    }
  }

  function renderGroups() {
    groups = serviceCategories.map((category, categoryIndex) => {
      const categoryTitle = getMessage(`catalog.${category.id}.title`);
      const categoryDescription = getMessage(`catalog.${category.id}.description`);
      const serviceNames = getMessage(`catalog.items.${category.id}`);

      if (!Array.isArray(serviceNames)) {
        throw new TypeError(`The service list for ${category.id} is missing.`);
      }

      const group = document.createElement("article");
      group.className = "service-group";
      group.dataset.category = category.id;

      const heading = document.createElement("div");
      heading.className = "service-group-heading";

      const icon = document.createElement("span");
      icon.className = "service-group-icon";
      icon.setAttribute("aria-hidden", "true");
      icon.textContent = category.icon;

      const titleWrap = document.createElement("div");
      const number = document.createElement("span");
      number.className = "service-group-number";
      number.textContent = String(categoryIndex + 1).padStart(2, "0");

      const title = document.createElement("h3");
      title.textContent = categoryTitle;

      const description = document.createElement("p");
      description.textContent = categoryDescription;

      titleWrap.append(number, title);
      heading.append(icon, titleWrap);

      const serviceList = document.createElement("div");
      serviceList.className = "service-options";
      serviceList.setAttribute("role", "group");
      serviceList.setAttribute("aria-label", categoryTitle);

      serviceNames.forEach(serviceName => {
        const option = document.createElement("button");
        option.className = "service-option";
        option.type = "button";
        option.dataset.serviceName = serviceName;
        option.textContent = serviceName;

        option.addEventListener("click", () => {
          onServiceSelect({
            name: serviceName,
            categoryId: category.id,
            categoryName: categoryTitle
          });
        });

        serviceList.append(option);
      });

      group.append(heading, description, serviceList);
      return group;
    });

    serviceGrid.replaceChildren(...groups);
    applyFilters();
  }

  filterButtons.forEach(button => {
    button.addEventListener("click", () => {
      activeCategory = button.dataset.filter;

      filterButtons.forEach(filterButton => {
        const isActive = filterButton === button;
        filterButton.classList.toggle("active", isActive);
        filterButton.setAttribute("aria-pressed", String(isActive));
      });

      applyFilters();
    });
  });

  searchInput.addEventListener("input", applyFilters);
  document.addEventListener("aez:languagechange", () => {
    searchInput.value = "";
    renderGroups();
  });
  renderGroups();
}
