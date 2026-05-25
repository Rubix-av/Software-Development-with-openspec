// Task 7.1: DOMContentLoaded event handler
document.addEventListener('DOMContentLoaded', function() {
    initializeCalculator();
});

// Initialize calculator
function initializeCalculator() {
    const form = document.getElementById('calculator-form');
    const clearBtn = document.getElementById('clear-btn');
    const calculateBtn = document.getElementById('calculate-btn');
    const toggleHistoryBtn = document.getElementById('toggle-history-btn');
    const clearHistoryBtn = document.getElementById('clear-history-btn');
    const historyPanel = document.getElementById('history-panel');
    
    // Task 7.2: Form submission handler
    form.addEventListener('submit', handleFormSubmit);
    
    // Task 7.6: Clear button functionality
    clearBtn.addEventListener('click', function(e) {
        e.preventDefault();
        clearForm();
    });
    
    // Task 7.7: History panel toggle
    toggleHistoryBtn.addEventListener('click', function() {
        const isHidden = historyPanel.style.display === 'none';
        historyPanel.style.display = isHidden ? 'block' : 'none';
        toggleHistoryBtn.textContent = isHidden ? 'Hide History' : 'Show History';
    });
    
    // Clear history button
    clearHistoryBtn.addEventListener('click', function() {
        clearCalculationHistory();
    });
}

// Task 7.2: Form submission handler (POST request to /calculate)
async function handleFormSubmit(e) {
    e.preventDefault();
    
    const form = document.getElementById('calculator-form');
    const calculateBtn = document.getElementById('calculate-btn');
    const operand1 = document.getElementById('operand1').value.trim();
    const operator = document.getElementById('operator').value.trim();
    const operand2 = document.getElementById('operand2').value.trim();
    
    // Task 7.3 & 7.4: Client-side validation
    const validationError = validateInputs(operand1, operator, operand2);
    if (validationError) {
        displayError(validationError);
        return;
    }
    
    // Clear previous errors
    clearError();
    
    // Task 7.9: Add loading state
    calculateBtn.disabled = true;
    calculateBtn.textContent = 'Calculating...';
    
    try {
        const response = await fetch('/calculate', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                operand1: operand1,
                operator: operator,
                operand2: operand2
            })
        });
        
        const data = await response.json();
        
        if (response.ok) {
            // Task 7.5: Handle calculation response and display result
            displayResult(data);
            updateHistoryDisplay(data.history);
        } else {
            // Task 7.8: Handle and display server errors gracefully
            displayError(data.error || 'An error occurred');
        }
    } catch (error) {
        console.error('Error:', error);
        displayError('Failed to connect to server');
    } finally {
        calculateBtn.disabled = false;
        calculateBtn.textContent = 'Calculate';
    }
}

// Task 7.3 & 7.4: Client-side validation with error display
function validateInputs(operand1, operator, operand2) {
    if (!operand1 || !operand2 || !operator) {
        return 'All fields are required';
    }
    
    // Check if operands are valid numbers
    if (isNaN(parseFloat(operand1))) {
        return 'First number must be a valid number';
    }
    
    if (isNaN(parseFloat(operand2))) {
        return 'Second number must be a valid number';
    }
    
    // Check for valid operator
    const validOperators = ['+', '-', '*', '/'];
    if (!validOperators.includes(operator)) {
        return 'Invalid operator selected';
    }
    
    return null;
}

// Task 7.4: Display validation errors
function displayError(message) {
    const errorDiv = document.getElementById('error-message');
    errorDiv.textContent = message;
    errorDiv.style.display = 'block';
}

// Clear error message
function clearError() {
    const errorDiv = document.getElementById('error-message');
    errorDiv.style.display = 'none';
    errorDiv.textContent = '';
}

// Task 7.5: Handle calculation response and display result
function displayResult(data) {
    const resultSection = document.getElementById('result-section');
    const resultCalculation = document.getElementById('result-calculation');
    const resultValue = document.getElementById('result-value');
    
    // Format the calculation display
    const operatorSymbols = {
        '+': '+',
        '-': '−',
        '*': '×',
        '/': '÷'
    };
    
    const symbol = operatorSymbols[data.operator] || data.operator;
    resultCalculation.textContent = `${data.operand1} ${symbol} ${data.operand2}`;
    resultValue.textContent = data.result;
    resultSection.style.display = 'block';
    
    // Scroll to result
    resultSection.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

// Task 7.6: Clear form button functionality
function clearForm() {
    document.getElementById('calculator-form').reset();
    document.getElementById('result-section').style.display = 'none';
    clearError();
}

// Task 8.1-8.4: Update history display
function updateHistoryDisplay(history) {
    const historyList = document.getElementById('history-list');
    
    if (!history || history.length === 0) {
        historyList.innerHTML = '<p class="empty-message">No calculations yet</p>';
        return;
    }
    
    historyList.innerHTML = '';
    
    // Task 8.2: Display in reverse chronological order (most recent first)
    for (let i = history.length - 1; i >= 0; i--) {
        const entry = history[i];
        const entryDiv = document.createElement('div');
        entryDiv.className = 'history-entry';
        
        // Task 8.1: Format history entries
        const operatorSymbols = {
            '+': '+',
            '-': '−',
            '*': '×',
            '/': '÷'
        };
        
        const symbol = operatorSymbols[entry.operator] || entry.operator;
        entryDiv.textContent = `${entry.operand1} ${symbol} ${entry.operand2} = ${entry.result}`;
        historyList.appendChild(entryDiv);
    }
    
    // Task 8.5: Show truncation message if history was limited
    if (history.length >= 50) {
        const truncationDiv = document.createElement('div');
        truncationDiv.className = 'history-entry';
        truncationDiv.style.fontStyle = 'italic';
        truncationDiv.style.color = '#999';
        truncationDiv.textContent = '... (older entries removed)';
        historyList.insertBefore(truncationDiv, historyList.firstChild);
    }
}

// Task 8.3: Clear history button functionality
async function clearCalculationHistory() {
    try {
        const response = await fetch('/history/clear', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            }
        });
        
        if (response.ok) {
            updateHistoryDisplay([]);
        } else {
            displayError('Failed to clear history');
        }
    } catch (error) {
        console.error('Error clearing history:', error);
        displayError('Failed to clear history');
    }
}
