const currentDisplay = document.getElementById("current");
const previousDisplay = document.getElementById("previous");

let currentNumber = "0";
let previousNumber = "";
let operation = null;
let resetScreen = false;

function updateDisplay() {
  currentDisplay.textContent = currentNumber;
}

function appendNumber(number) {
  if (resetScreen) {
    currentNumber = "0";
    resetScreen = false;
  }

  if (number === "." && currentNumber.includes(".")) return;

  if (currentNumber === "0" && number !== ".") {
    currentNumber = number;
  } else {
    currentNumber += number;
  }

  updateDisplay();
}

function chooseOperation(op) {
  if (currentNumber === "خطا") return;

  if (operation !== null && !resetScreen) {
    calculate();
  }

  previousNumber = currentNumber;
  operation = op;
  previousDisplay.textContent = previousNumber + " " + op;
  resetScreen = true;
}

function calculate() {
  if (operation === null || resetScreen) return;

  const a = Number(previousNumber);
  const b = Number(currentNumber);
  let result;

  switch (operation) {
    case "+":
      result = a + b;
      break;
    case "-":
      result = a - b;
      break;
    case "×":
      result = a * b;
      break;
    case "÷":
      if (b === 0) {
        currentNumber = "خطا";
        operation = null;
        previousNumber = "";
        previousDisplay.textContent = "";
        updateDisplay();
        resetScreen = true;
        return;
      }
      result = a / b;
      break;
    default:
      return;
  }

  currentNumber = String(Number(result.toPrecision(12)));
  previousDisplay.textContent = "";
  operation = null;
  previousNumber = "";
  resetScreen = true;
  updateDisplay();
}

function clearCalculator() {
  currentNumber = "0";
  previousNumber = "";
  operation = null;
  resetScreen = false;
  previousDisplay.textContent = "";
  updateDisplay();
}

function deleteNumber() {
  if (resetScreen || currentNumber === "خطا") {
    currentNumber = "0";
    resetScreen = false;
  } else {
    currentNumber = currentNumber.slice(0, -1) || "0";
  }
  updateDisplay();
}

document.querySelectorAll("[data-number]").forEach((button) => {
  button.addEventListener("click", () => {
    appendNumber(button.dataset.number);
  });
});

document.querySelectorAll("[data-operation]").forEach((button) => {
  button.addEventListener("click", () => {
    chooseOperation(button.dataset.operation);
  });
});

document.querySelector('[data-action="calculate"]')
  .addEventListener("click", calculate);

document.querySelector('[data-action="clear"]')
  .addEventListener("click", clearCalculator);

document.querySelector('[data-action="delete"]')
  .addEventListener("click", deleteNumber);
