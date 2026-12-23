import { translations } from "./translations.js";

let currentLanguage = "en";

function readPreference(key) {
  try {
    return window.localStorage.getItem(key);
  } catch (error) {
    if (error instanceof DOMException && error.name === "SecurityError") {
      console.warn("AEZ preferences cannot be saved in this browsing context.");
      return null;
    }

    throw error;
  }
}

function savePreference(key, value) {
  try {
    window.localStorage.setItem(key, value);
  } catch (error) {
    if (error instanceof DOMException && error.name === "SecurityError") {
      console.warn("AEZ preferences cannot be saved in this browsing context.");
      return;
    }

    throw error;
  }
}

export function getMessage(key, values = {}) {
  const message = translations[currentLanguage][key] ?? translations.en[key] ?? key;

  if (typeof message !== "string") {
    return message;
  }

  return message.replace(/\{(\w+)\}/g, (placeholder, name) => {
    return Object.prototype.hasOwnProperty.call(values, name)
      ? String(values[name])
      : placeholder;
  });
}

function translatePage() {
  document.querySelectorAll("[data-i18n]").forEach(element => {
    element.textContent = getMessage(element.dataset.i18n);
  });

  document.querySelectorAll("[data-i18n-aria-label]").forEach(element => {
    element.setAttribute(
      "aria-label",
      getMessage(element.dataset.i18nAriaLabel)
    );
  });

  document.querySelectorAll("[data-i18n-placeholder]").forEach(element => {
    element.setAttribute(
      "placeholder",
      getMessage(element.dataset.i18nPlaceholder)
    );
  });

  document.querySelectorAll("[data-i18n-alt]").forEach(element => {
    element.setAttribute("alt", getMessage(element.dataset.i18nAlt));
  });

  const themeToggle = document.getElementById("themeToggle");
  if (themeToggle) {
    const isLight = document.documentElement.dataset.theme === "light";
    themeToggle.setAttribute(
      "aria-label",
      getMessage(isLight ? "theme.dark" : "theme.light")
    );
  }

  document.title = getMessage("page.title");
  document.querySelector('meta[name="description"]')?.setAttribute(
    "content",
    getMessage("page.description")
  );
}

function setLanguage(language, persist = true) {
  if (!Object.prototype.hasOwnProperty.call(translations, language)) {
    throw new RangeError(`Unsupported language: ${language}`);
  }

  currentLanguage = language;
  document.documentElement.lang = language;
  document.documentElement.dir = language === "ar" ? "rtl" : "ltr";
  translatePage();

  const languageSelect = document.getElementById("languageSelect");
  languageSelect.value = language;

  if (persist) {
    savePreference("aez-language", language);
  }

  document.dispatchEvent(new CustomEvent("aez:languagechange"));
}

function setTheme(theme, persist = true) {
  if (theme !== "dark" && theme !== "light") {
    throw new RangeError(`Unsupported theme: ${theme}`);
  }

  const themeToggle = document.getElementById("themeToggle");
  const themeColor = document.getElementById("themeColor");
  const isLight = theme === "light";

  document.documentElement.dataset.theme = theme;
  themeToggle.setAttribute("aria-pressed", String(isLight));
  themeToggle.setAttribute(
    "aria-label",
    getMessage(isLight ? "theme.dark" : "theme.light")
  );
  themeColor.setAttribute("content", isLight ? "#f5f6f7" : "#071321");

  if (persist) {
    savePreference("aez-theme", theme);
  }
}

export function getCurrentLanguage() {
  return currentLanguage;
}

export function initializeLocalization() {
  const languageSelect = document.getElementById("languageSelect");
  const themeToggle = document.getElementById("themeToggle");

  if (!languageSelect || !themeToggle) {
    throw new Error("The language selector and theme control are required.");
  }

  const savedLanguage = readPreference("aez-language");
  const initialLanguage = Object.prototype.hasOwnProperty.call(
    translations,
    savedLanguage
  ) ? savedLanguage : "en";

  setLanguage(initialLanguage, false);
  setTheme(readPreference("aez-theme") === "light" ? "light" : "dark", false);

  languageSelect.addEventListener("change", () => {
    setLanguage(languageSelect.value);
  });

  themeToggle.addEventListener("click", () => {
    const nextTheme = document.documentElement.dataset.theme === "light"
      ? "dark"
      : "light";
    setTheme(nextTheme);
  });
}
