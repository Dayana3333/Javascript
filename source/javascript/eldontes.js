"use strict";

const root = document.documentElement;
const themeButton = document.querySelector("#themeToggle");
const themeMeta = document.querySelector('meta[name="theme-color"]');

function setTheme(theme, save = false) {
  const isDark = theme === "dark";
  root.dataset.theme = isDark ? "dark" : "light";

  const nextTheme = isDark ? "világos" : "sötét";
  themeButton.setAttribute(
    "aria-label",
    `${nextTheme[0].toUpperCase()}${nextTheme.slice(1)} mód bekapcsolása`,
  );
  themeButton.title = `${nextTheme[0].toUpperCase()}${nextTheme.slice(1)} mód`;

  if (themeMeta) {
    themeMeta.content = isDark ? "#080c09" : "#f7f8fc";
  }

  if (save) {
    localStorage.setItem("eldontes-theme", isDark ? "dark" : "light");
  }
}

setTheme(localStorage.getItem("eldontes-theme") === "dark" ? "dark" : "light");

themeButton.addEventListener("click", () => {
  setTheme(root.dataset.theme === "dark" ? "light" : "dark", true);
});

function eldontes(tomb, keresett) {
  let talalat = false;
  let i = 0;

  while (i < tomb.length && !talalat) {
    if (tomb[i] === keresett) {
      talalat = true;
    }
    i = i + 1;
  }

  return talalat;
}

function parseIntegerList(value) {
  const trimmed = value.trim();
  if (trimmed === "") return [];

  const parts = trimmed.split(",");
  if (parts.length > 1000) {
    throw new Error("Legfeljebb 1000 szám adható meg egy futtatásban.");
  }

  return parts.map((part) => {
    const text = part.trim();
    if (!/^[+-]?\d+$/.test(text)) {
      throw new Error("A sorozatban csak vesszővel elválasztott egész számok lehetnek.");
    }

    const number = Number(text);
    if (!Number.isSafeInteger(number)) {
      throw new Error("Csak biztonságosan ábrázolható egész szám használható.");
    }
    return number;
  });
}

function parseSafeInteger(value, fieldName) {
  const text = String(value).trim();
  if (!/^[+-]?\d+$/.test(text)) {
    throw new Error(`${fieldName}: egész számot adj meg.`);
  }

  const number = Number(text);
  if (!Number.isSafeInteger(number)) {
    throw new Error(`${fieldName}: az érték túl nagy vagy túl kicsi.`);
  }
  return number;
}

const form = document.querySelector("#decisionForm");
const listInput = document.querySelector("#numberList");
const searchInput = document.querySelector("#searchNumber");
const listError = document.querySelector("#numberError");
const searchError = document.querySelector("#searchError");
const resultList = document.querySelector("#resultList");
const resultSearch = document.querySelector("#resultSearch");
const resultAnswer = document.querySelector("#resultAnswer");
const generatorError = document.querySelector("#generatorError");

function showResult(numbers, target) {
  const found = eldontes(numbers, target);
  resultList.textContent = `[${numbers.join(", ")}]`;
  resultSearch.textContent = String(target);
  resultAnswer.textContent = found ? "IGAZ — van egyező elem." : "HAMIS — nincs egyező elem.";
  resultAnswer.classList.toggle("success", found);
  resultAnswer.classList.toggle("failure", !found);
}

function clearErrors() {
  listError.textContent = "";
  searchError.textContent = "";
  generatorError.textContent = "";
  listInput.removeAttribute("aria-invalid");
  searchInput.removeAttribute("aria-invalid");
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  clearErrors();

  let numbers;
  let target;
  try {
    numbers = parseIntegerList(listInput.value);
  } catch (error) {
    listError.textContent = error.message;
    listInput.setAttribute("aria-invalid", "true");
    listInput.focus();
    return;
  }

  try {
    target = parseSafeInteger(searchInput.value, "A keresett érték");
  } catch (error) {
    searchError.textContent = error.message;
    searchInput.setAttribute("aria-invalid", "true");
    searchInput.focus();
    return;
  }

  showResult(numbers, target);
});

document.querySelector("#generateButton").addEventListener("click", () => {
  clearErrors();

  try {
    const count = parseSafeInteger(document.querySelector("#itemCount").value, "Az elemszám");
    const minimum = parseSafeInteger(document.querySelector("#rangeMin").value, "A legkisebb érték");
    const maximum = parseSafeInteger(document.querySelector("#rangeMax").value, "A legnagyobb érték");

    if (count < 1 || count > 50) {
      throw new Error("Az elemszám 1 és 50 közé essen.");
    }
    if (minimum < -100000 || minimum > 100000 || maximum < -100000 || maximum > 100000) {
      throw new Error("Az értéktartomány −100 000 és 100 000 közé essen.");
    }
    if (minimum > maximum) {
      throw new Error("A legkisebb érték nem lehet nagyobb a legnagyobbnál.");
    }

    const rangeSize = maximum - minimum + 1;
    const numbers = Array.from(
      { length: count },
      () => Math.floor(Math.random() * rangeSize) + minimum,
    );
    const target = Math.floor(Math.random() * rangeSize) + minimum;

    listInput.value = numbers.join(", ");
    searchInput.value = String(target);
    showResult(numbers, target);
  } catch (error) {
    generatorError.textContent = error.message;
  }
});

showResult(parseIntegerList(listInput.value), parseSafeInteger(searchInput.value, "A keresett érték"));
