# Simple Calculator Web App

A lightweight, educational calculator web application built with Python Flask, Jinja2 templating, vanilla HTML/CSS, and JavaScript. Perfect for learning web development fundamentals without the complexity of modern frameworks.

## Features

- ✨ **Core Arithmetic Operations**: Addition, subtraction, multiplication, and division
- 🔢 **Decimal Support**: Full support for decimal numbers with 2-decimal precision
- ✅ **Dual-Layer Validation**: Client-side for UX, server-side for security
- 📊 **Calculation History**: Track up to 50 calculations per session
- 📱 **Responsive Design**: Works seamlessly on desktop, tablet, and mobile (320px+)
- ♿ **Accessible**: Semantic HTML, ARIA labels, keyboard-friendly interface
- ⚡ **Lightweight**: No heavy frameworks or dependencies (Flask only)

## Technology Stack

- **Backend**: Python 3 with Flask
- **Templating**: Jinja2
- **Frontend**: HTML5, vanilla CSS3, vanilla JavaScript (ES6+)
- **Architecture**: Server-rendered with client-side progressive enhancement

## Project Structure

```
calculator-web-app/
├── app.py                 # Flask application entry point
├── requirements.txt       # Python dependencies
├── templates/
│   ├── base.html         # Base template with layout
│   └── index.html        # Calculator page
└── static/
    ├── css/
    │   └── style.css     # Responsive styling
    └── js/
        └── main.js       # Client-side interactivity
```

## Installation

### Prerequisites
- Python 3.7 or higher
- pip (Python package manager)

### Setup Instructions

1. **Clone or navigate to the project directory**
   ```bash
   cd calculator-web-app
   ```

2. **Create a virtual environment (recommended)**
   ```bash
   # Windows
   python -m venv venv
   venv\Scripts\activate
   
   # Linux/Mac
   python3 -m venv venv
   source venv/bin/activate
   ```

3. **Install dependencies**
   ```bash
   pip install -r requirements.txt
   ```

## Usage

### Running the Application

```bash
python app.py
```

The application will start on `http://localhost:5000`

- Open your web browser
- Navigate to `http://localhost:5000`
- Enter two numbers, select an operation, and click "Calculate"

### Features Guide

**Basic Calculation**:
1. Enter first number
2. Select operation (+, −, ×, ÷)
3. Enter second number
4. Click "Calculate"
5. Result displays with calculation summary

**Calculation History**:
- Click "Show History" to view previous calculations
- Click "Clear History" to reset the history
- Up to 50 recent calculations are retained per session
- History is cleared when you refresh or close the browser

**Form Control**:
- Click "Clear" to reset all fields and result
- Use Tab key to navigate between fields
- Press Enter in the form to calculate

## Features in Detail

### Arithmetic Operations

| Operation | Symbol | Example |
|-----------|--------|---------|
| Addition | + | 5 + 3 = 8 |
| Subtraction | − | 10 − 3 = 7 |
| Multiplication | × | 4 × 5 = 20 |
| Division | ÷ | 20 ÷ 4 = 5 |

### Validation

- **Empty Fields**: Prevents calculation with missing inputs
- **Invalid Numbers**: Rejects non-numeric entries
- **Division by Zero**: Displays user-friendly error message
- **Decimal Support**: Handles both integers and decimals
- **Negative Numbers**: Fully supported in all operations

### Responsive Design

- **Desktop (1024px+)**: Side-by-side calculator and history panel
- **Tablet (768px−1023px)**: Stacked layout with accessible history toggle
- **Mobile (320px−767px)**: Optimized single-column layout with touch-friendly buttons
- **All Screens**: Readable text sizes, adequate touch targets

## Browser Compatibility

- ✅ Chrome/Chromium 90+
- ✅ Firefox 88+
- ✅ Safari 14+
- ✅ Edge 90+
- ⚠️ IE11: Not supported (uses modern JavaScript features)

## Technical Highlights

### Backend Architecture
- **Server-Rendered**: Full HTML rendered on server, not API-based
- **Session Management**: Calculation history stored in Flask sessions
- **Error Handling**: Comprehensive error messages for all edge cases
- **Logging**: Server errors logged for debugging

### Frontend Design
- **Progressive Enhancement**: Core functionality works without JavaScript
- **Client-Side Validation**: Immediate user feedback before server call
- **Async/Await**: Modern JavaScript for clean async operations
- **No Dependencies**: Pure vanilla JS, no jQuery or frameworks

### Security Considerations
- Server-side validation prevents client-side bypass
- Session secret key (configure in production)
- XSS protection through proper escaping in Jinja2
- CSRF note: Add Flask-WTF for production deployment

## Development Notes

### Code Comments
Key logic areas are documented with inline comments explaining:
- Calculation functions
- Validation routines
- History management
- API routes
- JavaScript interactivity

### Calculation Precision
- Results rounded to 2 decimal places
- Floating-point operations use Python's standard float
- Division results: 10 ÷ 3 = 3.33

### History Limits
- Maximum 50 calculations per session
- Oldest entries removed when limit exceeded
- History persists during session but is lost on refresh/logout

## Future Enhancements

Possible improvements for expanding this project:
- Browser localStorage for persistent history
- SQLite database integration for data persistence
- Scientific calculator functions (square, square root, etc.)
- Keyboard shortcuts (Enter to calculate, Escape to clear)
- Calculation export (CSV, PDF)
- Dark mode toggle
- Internationalization (multiple languages)
- Unit testing with pytest

## Troubleshooting

### "Module not found" error
```bash
# Ensure Flask is installed
pip install -r requirements.txt
```

### Port 5000 already in use
```bash
# Use a different port
python app.py  # then modify app.py to use different port
```

### Templates not found
```bash
# Ensure you're in the project root directory
# and that templates/ and static/ folders exist
```

### History not persisting
```bash
# History is session-scoped by design
# Reloading the page clears history
# For persistent history, add database storage
```

## Learning Value

This project demonstrates:
- ✅ Server-client request/response cycle
- ✅ Form handling and validation
- ✅ Jinja2 templating engine
- ✅ RESTful API design (basic)
- ✅ Session management
- ✅ Responsive CSS with flexbox and media queries
- ✅ Async JavaScript with Fetch API
- ✅ Error handling and edge cases
- ✅ Web accessibility basics
- ✅ Clean code organization

## License

This is an educational project. Use freely for learning purposes.

---

**Happy calculating!** 🧮
