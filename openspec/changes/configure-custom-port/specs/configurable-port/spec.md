## ADDED Requirements

### Requirement: Application runs on configurable port
The application SHALL support running on a configurable port instead of a hardcoded default, allowing flexible deployment.

#### Scenario: Default port 5003
- **WHEN** application starts without port configuration
- **THEN** application listens on port 5003

#### Scenario: Custom port via environment variable
- **WHEN** application starts with PORT environment variable set to 8080
- **THEN** application listens on port 8080

#### Scenario: Port configuration from Flask config
- **WHEN** port is specified in Flask configuration or startup arguments
- **THEN** application uses the specified port

### Requirement: Port configuration flexibility
The system SHALL accept port configuration from multiple sources with proper precedence.

#### Scenario: Environment variable override
- **WHEN** PORT environment variable is set to 5555
- **THEN** application starts on port 5555 regardless of default

#### Scenario: Fallback to default
- **WHEN** no port configuration is provided
- **THEN** application uses port 5003 as default

### Requirement: Backward compatibility
The system SHALL maintain backward compatibility with deployments expecting port 5000.

#### Scenario: Legacy port support
- **WHEN** user explicitly sets PORT environment variable to 5000
- **THEN** application starts on port 5000 without error
