import { getMessage } from "./i18n.js";

export function initializeEnquiryForm() {
  const form = document.getElementById("enquiryForm");
  const formStatus = document.getElementById("formStatus");
  const previewSubmit = document.getElementById("previewSubmit");

  if (!form || !formStatus || !previewSubmit) {
    throw new Error("The enquiry preview or its status message is missing.");
  }

  function validateForm() {
    form.querySelectorAll("[required]").forEach(field => {
      field.setCustomValidity("");

      if (field.validity.valueMissing) {
        field.setCustomValidity(getMessage("form.required"));
      } else if (field.type === "email" && field.validity.typeMismatch) {
        field.setCustomValidity(getMessage("form.invalidEmail"));
      }
    });

    return form.reportValidity();
  }

  function showNotSent() {
    if (!validateForm()) {
      return;
    }

    formStatus.classList.add("is-not-sent");
    formStatus.textContent = getMessage("form.notSent");
  }

  previewSubmit.addEventListener("click", showNotSent);

  form.addEventListener("submit", event => {
    event.preventDefault();
    showNotSent();
  });

  form.addEventListener("input", () => {
    form.querySelectorAll("[required]").forEach(field => {
      field.setCustomValidity("");
    });
    formStatus.textContent = "";
    formStatus.classList.remove("is-not-sent");
  });

  document.addEventListener("aez:languagechange", () => {
    form.querySelectorAll("[required]").forEach(field => {
      field.setCustomValidity("");
    });
    formStatus.textContent = "";
    formStatus.classList.remove("is-not-sent");
  });
}
