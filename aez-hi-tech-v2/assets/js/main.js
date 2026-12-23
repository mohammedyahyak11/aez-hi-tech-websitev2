import { initializeNavigation } from "./navigation.js";
import { initializeServiceDirectory } from "./services.js";
import { initializeEnquiryForm } from "./enquiry.js";
import { getMessage, initializeLocalization } from "./i18n.js";

function initializeSite() {
  initializeLocalization();
  initializeNavigation();
  initializeEnquiryForm();

  document.addEventListener("aez:languagechange", () => {
    const selectionStatus = document.getElementById("selectionStatus");
    selectionStatus.textContent = "";
  });

  initializeServiceDirectory(service => {
    const serviceSelect = document.getElementById("enquiryService");
    const detailsField = document.getElementById("enquiryDetails");
    const selectionStatus = document.getElementById("selectionStatus");

    if (!serviceSelect || !detailsField || !selectionStatus) {
      throw new Error("Selecting a service requires the enquiry form fields.");
    }

    serviceSelect.value = service.categoryId;

    const serviceLine = getMessage("service.note", {
      service: service.name
    });
    const currentDetails = detailsField.value.trim();
    const existingLines = currentDetails.split(/\r?\n/);

    if (!existingLines.includes(serviceLine)) {
      detailsField.value = currentDetails
        ? `${currentDetails}\n${serviceLine}`
        : serviceLine;
    }

    selectionStatus.textContent = getMessage("service.selected", {
      service: service.name
    });

    const contactSection = document.getElementById("contact");
    contactSection.scrollIntoView({ behavior: "smooth" });
    detailsField.focus({ preventScroll: true });
  });

  const year = document.getElementById("year");

  if (year) {
    year.textContent = new Date().getFullYear();
  }

  const revealElements = document.querySelectorAll(
    ".about-panel, .highlight-card, .service-group, .approach-visual, " +
    ".steps-list li, .faq-list details, .leadership, .contact-copy, .enquiry-form"
  );

  revealElements.forEach(element => {
    element.classList.add("reveal");
  });

  if ("IntersectionObserver" in window) {
    const revealObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          revealObserver.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.12
    });

    revealElements.forEach(element => {
      revealObserver.observe(element);
    });
  } else {
    revealElements.forEach(element => {
      element.classList.add("visible");
    });
  }

  document.body.classList.add("page-ready");
}

document.addEventListener("DOMContentLoaded", initializeSite);
