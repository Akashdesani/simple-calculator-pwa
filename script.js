const display = document.getElementById("display");
const historyBox = document.getElementById("history");

let isResultShown = false;

/* Append value with correct behaviour */
function appendValue(val) {
  const isNumber = /[0-9.]/.test(val);
  const isOperator = /[+\-*/%]/.test(val);

  // Result shown પછી:
  // number → clear
  // operator → continue
  if (isResultShown) {
    if (isNumber) {
      display.value = "";
    }
    isResultShown = false;
  }

  display.value += val;
}

/* Clear */
function clearDisplay() {
  display.value = "";
  isResultShown = false;
}

/* Backspace */
function deleteLast() {
  display.value = display.value.slice(0, -1);
}

/* Calculate */
function calculate() {
  try {
    const exp = display.value;
    const result = eval(exp);

    historyBox.innerHTML += `<div>${exp} = <b>${result}</b></div>`;
    display.value = result;
    isResultShown = true;
  } catch {
    display.value = "Error";
    isResultShown = true;
  }
}

/* Keyboard support */
document.addEventListener("keydown", (e) => {
  if ("0123456789+-*/.%".includes(e.key)) appendValue(e.key);
  if (e.key === "Enter") calculate();
  if (e.key === "Backspace") deleteLast();
});

/* Theme toggle */
function toggleTheme() {
  document.body.classList.toggle("light");
}

/* History toggle */
function toggleHistory() {
  document.body.classList.toggle("show-history");
}
