## Why

A simple calculator web app serves as an excellent learning project for building web applications with Python and templating. It demonstrates fundamental concepts like HTML structure, CSS styling, JavaScript interactivity, and server-side logic with Flask and Jinja2 templating—without the complexity of modern frameworks.

## What Changes

- Create a new web application from scratch that provides basic arithmetic calculations
- Build frontend UI with HTML forms and CSS styling for responsive design
- Implement JavaScript for client-side interactivity and input validation
- Create Python/Flask backend with Jinja2 templates for server-side rendering
- Provide core calculator operations: addition, subtraction, multiplication, division
- Include error handling for invalid inputs and edge cases (division by zero)
- Deploy as a simple, self-contained web app with no external dependencies beyond Flask

## Capabilities

### New Capabilities

- `basic-arithmetic`: Core calculator functionality supporting addition, subtraction, multiplication, and division operations with two operands
- `input-validation`: Client and server-side validation of numeric inputs, handling edge cases like division by zero and non-numeric entries
- `responsive-ui`: Clean, responsive HTML/CSS interface that works on desktop and mobile devices with intuitive form layout
- `calculation-history`: Track and display previous calculations for user reference during a session

### Modified Capabilities

<!-- No existing capabilities are being modified -->

## Impact

- **New Code**: Creates `app.py` (Flask server), `templates/` directory with Jinja2 templates, `static/css/` for styling, and `static/js/` for client-side logic
- **Dependencies**: Requires Flask as the only external Python dependency
- **APIs**: Exposes a simple POST endpoint `/calculate` for processing calculations
- **User Experience**: Provides a lightweight, accessible calculator accessible via web browser
