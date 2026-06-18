let currentInput = '0';
let previousInput = "";
let operator = null;
let resetNext = false;

const resultEl=
document.getElementById('result');
const expressionEl = document.getElementById('expression');

function updateDisplay() {
    resultEl.textContent = currentInput;
    expressionEl.textContent = previousInput && operator ? ` ${previousInput} ${operator}` : '';
}

function appendNumber(number) {
    if(currentInput === '0' || resetNext) {
        currentInput = number;
        resetNext = false;
    } else {
        currentInput += number;
    }
    updateDisplay();
}
 
function appendDecimal() {
    if (resetNext) {
        currentInput = '0.';
        resetNext = false;
    } else if (!currentInput.includes('.')) {
        currentInput += '.';
    }
    updateDisplay();
}   

function clearAll() {
    currentInput = '0';
    previousInput = '';
    operator = null;
    resetNext = false;
    updateDisplay();
}   

function toggleSign() {
    if (currentInput !== '0') {
        currentInput = currentInput.startsWith('-') ? currentInput.slice(1) : '-' + currentInput;
    } 
    updateDisplay();
}   

function percent() {    
    currentInput = (parseFloat(currentInput) / 100).toString();
    updateDisplay();
}   

function chooseOperator(op) {
    if (operator && !resetNext) {
        calculate();
    }   
    previousInput = currentInput;
    operator = op;
    resetNext = true;
    updateDisplay();
}

function calculate() {
    let result;
    const prev = parseFloat(previousInput);
    const current = parseFloat(currentInput);   
    switch (operator) { 
        case '+':   
            result = prev + current;
            break;
        case '−':
            result = prev - current;
            break;
        case '×':
            result = prev * current;
            break;
        case '÷':
            if (current === 0) {
                result = NaN;
            } else {
                result = prev / current;
            }
            break;
        default:
            return;
    }
    currentInput = result.toString();
    previousInput = '';
    operator = null;
    resetNext = true;
    updateDisplay();
}   


function highlightOperator(op) {
  clearActiveOperator();
  document.querySelectorAll(".operator").forEach(btn => {
    if (btn.textContent === op) btn.classList.add("active");
  });
}

function clearActiveOperator() {
  document.querySelectorAll(".operator").forEach(btn => btn.classList.remove("active"));
}

// ---- KEYBOARD SUPPORT ----
document.addEventListener("keydown", (e) => {
  if (e.key >= "0" && e.key <= "9") appendNumber(e.key);
  if (e.key === ".") appendDecimal();
  if (e.key === "+") chooseOperator("+");
  if (e.key === "-") chooseOperator("−");
  if (e.key === "*") chooseOperator("×");
  if (e.key === "/") chooseOperator("÷");
  if (e.key === "Enter" || e.key === "=") calculate();
  if (e.key === "Escape") clearAll();
  if (e.key === "Backspace") {
    currentInput = currentInput.slice(0, -1) || "0";
    updateDisplay();
  }
});

updateDisplay();

