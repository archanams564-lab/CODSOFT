// Basic Calculator Logic
const display = document.getElementById('display');
const buttons = document.querySelectorAll('.btn');
const equals = document.getElementById('equals');
const clear = document.getElementById('clear');

let currentInput = '';
let operator = '';
let firstOperand = null;
let waitingForSecondOperand = false;

function updateDisplay(value) {
    display.value = value;
}

buttons.forEach(btn => {
    btn.addEventListener('click', function() {
        const value = this.getAttribute('data-value');
        if (value === null) return;
        if (waitingForSecondOperand && !isNaN(value)) {
            currentInput = value;
            waitingForSecondOperand = false;
        } else {
            currentInput += value;
        }
        updateDisplay(currentInput);
    });
});

document.querySelectorAll('.operator').forEach(opBtn => {
    opBtn.addEventListener('click', function() {
        if (currentInput === '') return;
        if (firstOperand === null) {
            firstOperand = parseFloat(currentInput);
        } else if (operator) {
            firstOperand = operate(firstOperand, parseFloat(currentInput), operator);
            updateDisplay(firstOperand);
        }
        operator = this.getAttribute('data-value');
        waitingForSecondOperand = true;
        currentInput = '';
    });
});

equals.addEventListener('click', function() {
    if (operator && currentInput !== '') {
        const result = operate(firstOperand, parseFloat(currentInput), operator);
        updateDisplay(result);
        currentInput = result;
        firstOperand = null;
        operator = '';
        waitingForSecondOperand = false;
    }
});

clear.addEventListener('click', function() {
    currentInput = '';
    operator = '';
    firstOperand = null;
    waitingForSecondOperand = false;
    updateDisplay('');
});

function operate(a, b, op) {
    if (op === '+') return a + b;
    if (op === '-') return a - b;
    if (op === '*') return a * b;
    if (op === '/') return b !== 0 ? a / b : 'Error';
    return b;
}
