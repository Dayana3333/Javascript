"use strict";

const root = document.documentElement;
const themeButton = document.querySelector("#themeToggle");
const themeMeta = document.querySelector('meta[name="theme-color"]');

function setTheme(theme, save = false) {
  const isDark = theme === "dark";
  root.dataset.theme = isDark ? "dark" : "light";

  if (themeButton) {
    const nextTheme = isDark ? "világos" : "sötét";
    themeButton.setAttribute("aria-label", `${nextTheme[0].toUpperCase()}${nextTheme.slice(1)} mód bekapcsolása`);
    themeButton.title = `${nextTheme[0].toUpperCase()}${nextTheme.slice(1)} mód`;
  }

  if (themeMeta) {
    themeMeta.content = isDark ? "#080c09" : "#f7f8fc";
  }

  if (save) {
    localStorage.setItem("eldontes-theme", isDark ? "dark" : "light");
  }
}

const savedTheme = localStorage.getItem("eldontes-theme");
setTheme(savedTheme === "dark" ? "dark" : "light");

themeButton?.addEventListener("click", () => {
  setTheme(root.dataset.theme === "dark" ? "light" : "dark", true);
});

const menuButton = document.querySelector("#menuButton");
const mainNav = document.querySelector("#mainNav");

menuButton?.addEventListener("click", () => {
  const isOpen = menuButton.getAttribute("aria-expanded") === "true";
  menuButton.setAttribute("aria-expanded", String(!isOpen));
  mainNav.classList.toggle("open", !isOpen);
});

mainNav?.addEventListener("click", (event) => {
  if (event.target.closest("a") && menuButton) {
    mainNav.classList.remove("open");
    menuButton.setAttribute("aria-expanded", "false");
  }
});

const languageTabs = [...document.querySelectorAll(".language-tab")];

function showLanguage(language) {
  languageTabs.forEach((tab) => {
    const isActive = tab.dataset.language === language;
    tab.classList.toggle("active", isActive);
    tab.setAttribute("aria-selected", String(isActive));
  });

  document.querySelectorAll(".code-block").forEach((block) => {
    const isActive = block.id === `code-${language}`;
    block.hidden = !isActive;
    block.classList.toggle("active", isActive);
  });

}

languageTabs.forEach((tab) => {
  tab.addEventListener("click", () => showLanguage(tab.dataset.language));
});

document.querySelector("#copyCode")?.addEventListener("click", async (event) => {
  const button = event.currentTarget;
  const activeCode = document.querySelector(".code-block.active code");
  if (!activeCode) return;

  try {
    await navigator.clipboard.writeText(activeCode.textContent);
    button.textContent = "Másolva";
  } catch {
    button.textContent = "A másolás nem érhető el";
  }

  window.setTimeout(() => {
    button.textContent = "Kód másolása";
  }, 1800);
});

function eldontes(tomb, keresett) {
  let talalat = false;
  let i = 0;

  while (i < tomb.length && !talalat) {
    if (tomb[i] === keresett) {
      talalat = true;
    }
    i += 1;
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

function setOutput(output, state, result, detail) {
  output.classList.remove("success", "failure");
  if (state) output.classList.add(state);
  output.querySelector("span").textContent = state === "error" ? "Hiba" : "Eredmény";
  output.querySelector("strong").textContent = result;
  output.querySelector("small").textContent = detail;
}

function initializeDecisionForm() {
  const form = document.querySelector("#decisionForm");
  if (!form) return;

  const listInput = document.querySelector("#numberList");
  const searchInput = document.querySelector("#searchNumber");
  const listError = document.querySelector("#numberError");
  const searchError = document.querySelector("#searchError");
  const output = document.querySelector("#demoOutput");

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    listError.textContent = "";
    searchError.textContent = "";
    listInput.removeAttribute("aria-invalid");
    searchInput.removeAttribute("aria-invalid");

    let numbers;
    let target;
    try {
      numbers = parseIntegerList(listInput.value);
    } catch (error) {
      listError.textContent = error.message;
      listInput.setAttribute("aria-invalid", "true");
      listInput.focus();
      setOutput(output, "error", "—", "Javítsd a megjelölt bemenetet.");
      return;
    }

    try {
      target = parseSafeInteger(searchInput.value, "A keresett érték");
    } catch (error) {
      searchError.textContent = error.message;
      searchInput.setAttribute("aria-invalid", "true");
      searchInput.focus();
      setOutput(output, "error", "—", "Javítsd a megjelölt bemenetet.");
      return;
    }

    const found = eldontes(numbers, target);
    const detail = found
      ? `A(z) ${target} érték legalább egyszer szerepel a sorozatban.`
      : "Nincs a keresett értékkel egyező elem a sorozatban.";
    setOutput(output, found ? "success" : "failure", found ? "IGAZ" : "HAMIS", detail);
  });
}

function initializeGenerator() {
  const form = document.querySelector("#generatorForm");
  if (!form) return;

  const errorOutput = document.querySelector("#generatorError");
  const listOutput = document.querySelector("#generatedList");
  const searchOutput = document.querySelector("#generatedSearch");
  const resultOutput = document.querySelector("#generatedResult");

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    errorOutput.textContent = "";

    try {
      const count = parseSafeInteger(form.elements.itemCount.value, "Az elemszám");
      const minimum = parseSafeInteger(form.elements.rangeMin.value, "A legkisebb érték");
      const maximum = parseSafeInteger(form.elements.rangeMax.value, "A legnagyobb érték");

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
      const found = eldontes(numbers, target);

      listOutput.textContent = `[${numbers.join(", ")}]`;
      searchOutput.textContent = String(target);
      resultOutput.textContent = found
        ? `IGAZ — a(z) ${target} érték szerepel a generált sorozatban.`
        : `HAMIS — a(z) ${target} érték nem szerepel a generált sorozatban.`;
      resultOutput.classList.toggle("success", found);
      resultOutput.classList.toggle("failure", !found);
    } catch (error) {
      errorOutput.textContent = error.message;
    }
  });
}

function initializeQuiz() {
  const form = document.querySelector("#quizForm");
  if (!form) return;

  const scoreOutput = document.querySelector("#quizScore");

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    let score = 0;

    form.querySelectorAll(".quiz-question").forEach((question) => {
      const correctAnswer = question.dataset.answer;
      const selectedAnswer = question.querySelector("input:checked")?.value;
      const isCorrect = selectedAnswer === correctAnswer;
      const feedback = question.querySelector(".quiz-feedback");
      const answerLabel = question.querySelector(`input[value="${correctAnswer}"]`).closest("label").textContent.trim();

      if (isCorrect) score += 1;
      question.classList.toggle("correct", isCorrect);
      question.classList.toggle("incorrect", !isCorrect);
      feedback.hidden = false;
      feedback.textContent = isCorrect
        ? `Helyes. ${question.dataset.explanation}`
        : `Helyes válasz: ${answerLabel}. ${question.dataset.explanation}`;
    });

    scoreOutput.textContent = `Eredmény: ${score} / 5 pont`;
  });

  form.addEventListener("reset", () => {
    window.setTimeout(() => {
      form.querySelectorAll(".quiz-question").forEach((question) => {
        question.classList.remove("correct", "incorrect");
        const feedback = question.querySelector(".quiz-feedback");
        feedback.hidden = true;
        feedback.textContent = "";
      });
      scoreOutput.textContent = "";
    }, 0);
  });
}

initializeDecisionForm();
initializeGenerator();
initializeQuiz();
