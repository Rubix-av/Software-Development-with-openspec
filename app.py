from flask import Flask, render_template, request, jsonify, session
import os
import logging

app = Flask(__name__)
app.secret_key = os.environ.get('SECRET_KEY', 'dev-key-change-in-production')

# Configure logging
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

# ===== CALCULATION FUNCTIONS (Tasks 2.1-2.4) =====
def add(a, b):
    """Add two numbers"""
    return a + b

def subtract(a, b):
    """Subtract b from a"""
    return a - b

def multiply(a, b):
    """Multiply two numbers"""
    return a * b

def divide(a, b):
    """Divide a by b"""
    if b == 0:
        raise ValueError("Cannot divide by zero")
    return a / b

# ===== UTILITY FUNCTIONS (Tasks 2.5-2.7) =====
def parse_and_validate_input(value):
    """Parse and validate numeric input.
    
    Returns:
        float: Parsed number
        
    Raises:
        ValueError: If input is not a valid number
    """
    if not value or not isinstance(value, str):
        raise ValueError("Input must be a non-empty string")
    
    try:
        return float(value.strip())
    except ValueError:
        raise ValueError("Please enter a valid number")

def round_result(value, decimals=2):
    """Round result to specified decimal places"""
    return round(value, decimals)

# ===== HISTORY MANAGEMENT (Tasks 3.1-3.6) =====
def initialize_history():
    """Initialize session storage for calculation history"""
    if 'calculation_history' not in session:
        session['calculation_history'] = []

def add_to_history(calculation_entry):
    """Add calculation to history with limit enforcement.
    
    Args:
        calculation_entry: Dictionary with operand1, operator, operand2, result
    """
    initialize_history()
    history = session['calculation_history']
    
    # Add new entry
    history.append(calculation_entry)
    
    # Enforce max 50 entries
    if len(history) > 50:
        history.pop(0)  # Remove oldest entry
    
    session['calculation_history'] = history
    session.modified = True

def get_calculation_history():
    """Retrieve calculation history from session"""
    return session.get('calculation_history', [])

def clear_calculation_history():
    """Clear all calculation history"""
    session['calculation_history'] = []
    session.modified = True

# Operator mapping for routing
OPERATORS = {
    '+': add,
    '-': subtract,
    '*': multiply,
    '/': divide
}

# ===== ROUTES (Tasks 4.1-4.6) =====
@app.route('/', methods=['GET'])
def index():
    """Render main calculator page (Task 4.1)"""
    initialize_history()
    history = get_calculation_history()
    return render_template('index.html', history=history)

@app.route('/calculate', methods=['POST'])
def calculate():
    """Handle calculation requests (Tasks 4.2-4.5)"""
    try:
        data = request.get_json()
        operand1_str = data.get('operand1', '').strip()
        operator = data.get('operator', '').strip()
        operand2_str = data.get('operand2', '').strip()
        
        # Validate inputs (Task 4.3)
        if not operand1_str or not operand2_str or not operator:
            return jsonify({'error': 'All fields are required'}), 400
        
        if operator not in OPERATORS:
            return jsonify({'error': 'Invalid operator'}), 400
        
        # Parse and validate numeric inputs
        try:
            operand1 = parse_and_validate_input(operand1_str)
            operand2 = parse_and_validate_input(operand2_str)
        except ValueError as e:
            return jsonify({'error': str(e)}), 400
        
        # Perform calculation
        try:
            result = OPERATORS[operator](operand1, operand2)
            result = round_result(result)
        except ValueError as e:
            return jsonify({'error': str(e)}), 400
        except Exception as e:
            logger.error(f"Calculation error: {str(e)}")
            return jsonify({'error': 'An unexpected error occurred'}), 500
        
        # Add to history
        history_entry = {
            'operand1': operand1,
            'operator': operator,
            'operand2': operand2,
            'result': result
        }
        add_to_history(history_entry)
        
        # Return result and updated history (Task 4.5)
        history = get_calculation_history()
        return jsonify({
            'status': 'success',
            'result': result,
            'history': history,
            'operand1': operand1,
            'operand2': operand2,
            'operator': operator
        }), 200
        
    except Exception as e:
        logger.error(f"Unexpected error in /calculate: {str(e)}")
        return jsonify({'error': 'Server error'}), 500

@app.route('/history', methods=['GET'])
def get_history():
    """Get calculation history (Task 4.6)"""
    initialize_history()
    history = get_calculation_history()
    return jsonify({'history': history})

@app.route('/history/clear', methods=['POST'])
def clear_history():
    """Clear calculation history"""
    clear_calculation_history()
    return jsonify({'status': 'cleared'})

if __name__ == '__main__':
    port = int(os.environ.get('PORT', 5003))
    app.run(debug=True, host='localhost', port=port)
