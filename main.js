let display = document.getElementById('display');
let currentInput = '1';

function updateDisplay() {
    display.textContent = currentInput;
}
updateDisplay();

function appendNumber(number) {
    currentInput += number;
    updateDisplay();
}
function setOperation(operator) {
    currentInput += operator;
    updateDisplay();
}

function deleteLastCharacter() {
    currentInput = currentInput.slice(0, -1);
    updateDisplay();
}
function calculateResult() {
    try {
        currentInput = eval(currentInput).toString();
        updateDisplay();
    } catch (error) {
        display.textContent = 'Error';
    }
}
function clearDisplay() {
    currentInput = '';
    updateDisplay();
}