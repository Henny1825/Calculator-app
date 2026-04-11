const displayElement = document.getElementById('display-value');
const keypad = document.querySelector('.keypad');

let currentInput = '0';
let previousInput = '';
let operator = null;
let shouldResetScreen = false;

keypad.addEventListener('click', (e) => {
    const btn = e.target;
    if (!btn.classList.contains('btn')) return;

    const { type, value } = btn.dataset;

    switch (type) {
        case 'number':
            handleNumber(value);
            break;
        case 'operator':
            handleOperator(value);
            break;
        case 'clear':
            clearAll();
            break;
        case 'backspace':
            handleBackspace();
            break;
        case 'equals':
            handleEquals();
            break;
    }

    updateDisplay();
});

function handleNumber(num) {
    if (currentInput === '0' || shouldResetScreen) {
        currentInput = num;
        shouldResetScreen = false;
    } else {
        if (num === '.' && currentInput.includes('.')) return;
        currentInput += num;
    }
}

function handleOperator(nextOperator) {
    if (operator !== null) handleEquals(); 
    
    previousInput = currentInput;
    operator = nextOperator;
    shouldResetScreen = true;
}

function handleEquals() {
    if (operator === null || shouldResetScreen) return;
    
    currentInput = operate(operator, previousInput, currentInput);
    operator = null;
    previousInput = '';
}

function operate(op, a, b) {
    a = parseFloat(a);
    b = parseFloat(b);
    
    switch (op) {
        case '+': return (a + b).toString();
        case '-': return (a - b).toString();
        case '*': return (a * b).toString();
        case '/': return b === 0 ? "Error" : (a / b).toString();
        case '%': return (a % b).toString();
        default: return b;
    }
}

function handleBackspace() {
    if (currentInput.length > 1) {
        currentInput = currentInput.slice(0, -1);
    } else {
        currentInput = '0';
    }
}

function clearAll() {
    currentInput = '0';
    previousInput = '';
    operator = null;
    shouldResetScreen = false;
}

function updateDisplay() {
    
    displayElement.innerText = currentInput.substring(0, 10);
}
