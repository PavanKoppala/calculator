let current = '0';
let expression = '';
let operator = null;
let operand = null;
let justCalculated = false;

const resultEl = document.getElementById('result');
const expressionEl = document.getElementById('expression');

function updateDisplay() {
  resultEl.textContent = current;
  resultEl.style.fontSize = current.length > 10 ? '28px' : current.length > 7 ? '36px' : '48px';
  expressionEl.textContent = expression;
}

function inputDigit(digit) {
  if (justCalculated) {
    current = digit;
    expression = '';
    justCalculated = false;
  } else {
    current = current === '0' ? digit : current + digit;
  }
  updateDisplay();
}

function inputDecimal() {
  if (justCalculated) {
    current = '0.';
    expression = '';
    justCalculated = false;
  } else if (!current.includes('.')) {
    current += '.';
  }
  updateDisplay();
}

function inputOperator(op) {
  if (operator && !justCalculated) {
    computeIntermediate();
  }
  operand = parseFloat(current);
  operator = op;
  expression = current + ' ' + op;
  justCalculated = false;
  current = '0';
  updateDisplay();
}

function computeIntermediate() {
  const a = operand;
  const b = parseFloat(current);
  let result;
  switch (operator) {
    case '+': result = a + b; break;
    case '−': result = a - b; break;
    case '×': result = a * b; break;
    case '÷': result = b !== 0 ? a / b : 'Error'; break;
    case '%': result = a % b; break;
    default: return;
  }
  current = result === 'Error' ? 'Error' : String(parseFloat(result.toFixed(10)));
}

function calculate() {
  if (!operator || operand === null) return;
  const b = parseFloat(current);
  expression = expression + ' ' + current + ' =';
  computeIntermediate();
  operator = null;
  operand = null;
  justCalculated = true;
  updateDisplay();
}

function clearAll() {
  current = '0';
  expression = '';
  operator = null;
  operand = null;
  justCalculated = false;
  updateDisplay();
}

function toggleSign() {
  if (current !== '0' && current !== 'Error') {
    current = current.startsWith('-') ? current.slice(1) : '-' + current;
    updateDisplay();
  }
}

document.addEventListener('keydown', (e) => {
  if (e.key >= '0' && e.key <= '9') inputDigit(e.key);
  else if (e.key === '.') inputDecimal();
  else if (e.key === '+') inputOperator('+');
  else if (e.key === '-') inputOperator('−');
  else if (e.key === '*') inputOperator('×');
  else if (e.key === '/') { e.preventDefault(); inputOperator('÷'); }
  else if (e.key === '%') inputOperator('%');
  else if (e.key === 'Enter' || e.key === '=') calculate();
  else if (e.key === 'Escape') clearAll();
  else if (e.key === 'Backspace') {
    if (current.length > 1 && !justCalculated) {
      current = current.slice(0, -1) || '0';
      updateDisplay();
    } else {
      clearAll();
    }
  }
});
