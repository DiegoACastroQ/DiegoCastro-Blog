const STORAGE_KEY = "nightMode";
const header = document.querySelector("#mainHeader");
const body = document.querySelector("body");
const nightButtonIcon = document.querySelector("#mode-icon");
const monoColor = document.querySelector("#mainColor");
const hero = document.querySelector("#mainHero");
const update = document.querySelector("#update");

let nightMode = localStorage.getItem(STORAGE_KEY) === "true";

function setNightMode(enabled, save = true) {
    nightMode = enabled;
    body.classList.toggle("nightMode", nightMode);

    if (!nightMode) {
        document.documentElement.classList.remove("nightMode-preload");
    }

    if (nightButtonIcon) {
        nightButtonIcon.setAttribute("href", nightMode ? "#night" : "#day");
    }

    if (save) {
        localStorage.setItem(STORAGE_KEY, String(nightMode));
    }
}

// Aplicar el estado guardado al cargar la página
setNightMode(nightMode, false);

// Quitar el bloqueo de transiciones tras el primer pintado
requestAnimationFrame(() => {
    requestAnimationFrame(() => {
        delete document.documentElement.dataset.themeInit;
    });
});

update?.addEventListener("click", () => {
    setNightMode(!nightMode, true);
})

// languaje

const LANG_STORAGE_KEY = "siteLang";
const langToggle = document.querySelector("#langToggle");

function setLanguage(lang, save = true) {
  const normalizedLang = lang === "es" ? "es" : "en";

  document.documentElement.classList.remove("lang-es-preload", "lang-en-preload");
  document.body.classList.remove("lang-en", "lang-es");
  document.body.classList.add(`lang-${normalizedLang}`);
  document.documentElement.lang = normalizedLang;


  if (save) {
    localStorage.setItem(LANG_STORAGE_KEY, normalizedLang);
  }
}

const savedLang = localStorage.getItem(LANG_STORAGE_KEY);
setLanguage(savedLang || "en", false);

langToggle?.addEventListener("click", () => {
  const isCurrentlyEs = document.body.classList.contains("lang-es");
  setLanguage(isCurrentlyEs ? "en" : "es", true);
});