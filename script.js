const calcForm = document.getElementById('calc-form');
const calcResult = document.getElementById('calc-result');
const quadForm = document.getElementById('quad-form');
const quadResult = document.getElementById('quad-result');

calcForm.addEventListener('submit', (event) => {
  event.preventDefault();

  const a = Number(document.getElementById('num-a').value);
  const b = Number(document.getElementById('num-b').value);
  const operator = document.getElementById('operator').value;

  let value;
  if (operator === '+') value = a + b;
  if (operator === '-') value = a - b;
  if (operator === '*') value = a * b;
  if (operator === '^') value = a ** b;
  if (operator === '/') {
    if (b === 0) {
      showError(calcResult, 'Результат: деление на ноль невозможно');
      return;
    }
    value = a / b;
  }

  showOk(calcResult, `Результат: ${formatNumber(value)}`);
});

quadForm.addEventListener('submit', (event) => {
  event.preventDefault();

  const a = Number(document.getElementById('coef-a').value);
  const b = Number(document.getElementById('coef-b').value);
  const c = Number(document.getElementById('coef-c').value);

  if (a === 0) {
    showError(quadResult, 'Корни: коэффициент a не должен быть равен 0');
    return;
  }

  const d = b * b - 4 * a * c;

  if (d < 0) {
    showOk(quadResult, `Корни: действительных корней нет (D = ${formatNumber(d)})`);
    return;
  }

  if (d === 0) {
    const x = -b / (2 * a);
    showOk(quadResult, `Корни: x = ${formatNumber(x)} (D = 0)`);
    return;
  }

  const sqrtD = Math.sqrt(d);
  const x1 = (-b + sqrtD) / (2 * a);
  const x2 = (-b - sqrtD) / (2 * a);
  showOk(
    quadResult,
    `Корни: x₁ = ${formatNumber(x1)}, x₂ = ${formatNumber(x2)} (D = ${formatNumber(d)})`
  );
});

function formatNumber(num) {
  if (!Number.isFinite(num)) return String(num);
  return Number(num.toFixed(8)).toString();
}

function showError(element, message) {
  element.classList.add('error');
  element.textContent = message;
}

function showOk(element, message) {
  element.classList.remove('error');
  element.textContent = message;
}
