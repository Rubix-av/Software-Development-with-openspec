## Context

This calculator web app is a learning project demonstrating core web development concepts without modern JavaScript frameworks. It will use:
- **Backend**: Python with Flask microframework and Jinja2 templating engine for server-side rendering
- **Frontend**: Vanilla HTML/CSS/JavaScript (no React, Vue, or similar frameworks)
- **Approach**: Traditional server-rendered web application with minimal client-side logic

The application serves as an educational tool for understanding request/response cycles, form handling, templating, and basic web architecture.

## Goals / Non-Goals

**Goals:**
- Build a fully functional calculator web app with clean separation of concerns
- Demonstrate Python/Flask backend with Jinja2 templating
- Create responsive, accessible HTML/CSS interface
- Implement core arithmetic operations with client and server-side validation
- Track calculation history during user sessions
- Provide error handling for invalid inputs and edge cases
- Serve as educational example for traditional web app patterns

**Non-Goals:**
- Persist data beyond session (no database required)
- Advanced features like scientific notation, unit conversion, or matrix operations
- Authentication or multi-user support
- Production-grade performance optimization
- API versioning or REST compliance beyond basic needs
- Browser compatibility with ancient versions (IE8, etc.)

## Decisions

### Decision 1: Architecture - Server-Rendered over API-Based
**Choice**: Implement as traditional server-rendered app (form submissions and page returns) rather than JSON API with client-side rendering.

**Rationale**: 
- Simpler to understand and implement for learners
- Reduces complexity by avoiding state management on client
- Natural pairing with Jinja2 templating for full HTML generation
- Minimal JavaScript required

**Alternatives Considered**:
- REST API + client-side rendering: More complex, better for single-page applications but overkill for calculator
- Static HTML with raw JavaScript: No backend processing capability, limited learning value

### Decision 2: Templating - Jinja2 Server-Side
**Choice**: Use Jinja2 templates for HTML generation on server, not client-side templates or virtual DOM.

**Rationale**:
- Clean separation of logic and presentation
- Server handles all calculation logic, templates receive data
- Easy to understand flow: request → process → render → response
- No template parsing overhead on client

**Alternatives Considered**:
- Client-side templating (Handlebars, etc.): Adds unnecessary complexity for this use case
- JSP/ERB: Not applicable to Python stack

### Decision 3: Validation - Dual-Layer
**Choice**: Implement both client-side (HTML5 + JavaScript) and server-side (Python) validation.

**Rationale**:
- Server-side validation is essential for security and correctness
- Client-side validation provides immediate feedback and better UX
- Ensures data integrity even if client validation is bypassed
- Educational: demonstrates importance of defense-in-depth

**Alternatives Considered**:
- Client-side only: Insufficient, vulnerable to manipulation
- Server-side only: Poor user experience with no feedback before round trip

### Decision 4: Styling - Plain CSS, No Framework
**Choice**: Use plain CSS with responsive design patterns, no Bootstrap or Tailwind.

**Rationale**:
- Teaches CSS fundamentals (flexbox, media queries, semantic structure)
- Smaller file size and faster load
- Educational value in understanding layout techniques

**Alternatives Considered**:
- CSS Framework (Bootstrap, Tailwind): Adds complexity and dependencies, reduces learning value
- Inline styles: Poor maintainability and scalability

### Decision 5: History Storage - Session Memory
**Choice**: Store calculation history in server session (Python list/dictionary), not browser localStorage or database.

**Rationale**:
- Simple to implement and understand
- Session scoped (lost on page reload or session end) is appropriate for a learning app
- No database infrastructure needed
- Demonstrates session state management

**Alternatives Considered**:
- Browser localStorage: Would persist cross-session, adds complexity for what should be session-scoped data
- Database (SQLite, PostgreSQL): Unnecessary for learning app without persistence requirement
- Cookies: Limited size, not ideal for structured data

### Decision 6: Project Structure - Simple Flat Layout
**Choice**: Organize as: app.py (main), templates/ (Jinja files), static/ (CSS, JS).

**Rationale**:
- Easy to navigate for beginners
- Clear separation of concerns (logic, presentation, assets)
- Minimal configuration overhead
- Scales to slightly larger projects if needed

## Risks / Trade-offs

**Risk: Limited interactivity** → **Mitigation**: Client-side JavaScript handles form clearing and history toggling for responsiveness. Server still processes all calculations.

**Risk: Session loss on reload** → **Mitigation**: This is acceptable for a learning app. Document that history is session-specific. Could add localStorage as future enhancement.

**Risk: No persistent storage** → **Mitigation**: Documented limitation. Can expand to SQLite in future version if needed. Current scope appropriate for learning project.

**Risk: Scalability concerns if many concurrent users** → **Mitigation**: Not a goal for this project. If scaling needed, move to async framework or add caching layer later.

**Risk: Floating-point precision in division** → **Mitigation**: Round results to 2 decimal places consistently. Document rounding behavior to users.

**Risk: No CSRF protection on forms** → **Mitigation**: Add Flask-WTF or CSRF tokens if deployed to production. For learning environment, acceptable risk.

## Migration Plan

Not applicable - this is a new application with no legacy system to migrate from.

## Open Questions

1. **History storage limit**: Should we persist more than 50 entries? 50 seems reasonable, may revisit based on usage.
2. **Keyboard shortcuts**: Should we support keyboard shortcuts (e.g., Enter to calculate)? Could add as enhancement.
3. **Negative number handling**: Display negative numbers with parentheses in history (accounting style) or with minus sign? Minus sign is clearer.
4. **Mobile testing**: Will test on typical mobile devices (iPhone, Android). No support required for older phones.
