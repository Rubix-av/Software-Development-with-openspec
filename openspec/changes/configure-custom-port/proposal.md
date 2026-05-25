## Why

The calculator application currently runs on port 5000, which may conflict with other services or not be available in restricted environments. Making the port configurable allows flexible deployment across different systems and development environments without code changes.

## What Changes

- Update Flask application to run on port 5003 instead of hardcoded 5000
- Add support for configurable port via environment variable
- Update documentation to reflect new default port
- Ensure no breaking changes to application functionality

## Capabilities

### New Capabilities

- `configurable-port`: Application supports flexible port configuration via environment variable or config file, enabling deployment on any available port without code modification

### Modified Capabilities

<!-- No existing spec-level capabilities are being modified -->

## Impact

- **Code Changes**: `app.py` main block updated to use configurable port (5003 default)
- **Documentation**: README.md and setup instructions updated with new port information
- **Deployment**: Simplifies multi-environment deployments where port 5000 may be unavailable
- **No Breaking Changes**: Backward compatible through environment variable support
