## Context

The calculator web application currently runs on hardcoded port 5000. This limitation can cause conflicts in environments where port 5000 is already in use or restricted. The change makes the port configurable to support flexible deployments across different development, testing, and production environments.

## Goals / Non-Goals

**Goals:**
- Make Flask application port configurable via environment variable
- Change default port from 5000 to 5003
- Maintain backward compatibility (users can still use port 5000 if needed)
- Simplify deployment to systems with port restrictions
- Document new port configuration clearly

**Non-Goals:**
- Complete port configuration UI in application
- Support dynamic port changes without restart
- Add port registry or auto-discovery mechanisms
- Change application functionality or features

## Decisions

### Decision 1: Port Configuration Approach
**Choice**: Use environment variable `PORT` with default fallback to 5003.

**Rationale**:
- Environment variables are standard practice in containerized/cloud deployments
- Simple to implement and override
- Works with Docker, Kubernetes, and traditional servers
- No code changes needed to deploy on different ports

**Alternatives Considered**:
- Config file approach: More complex, requires file management
- Command-line argument: Less standard for long-running apps
- Hard-coded 5003: Less flexible for legacy systems using 5000

### Decision 2: Default Port Selection
**Choice**: Change default from 5000 to 5003.

**Rationale**:
- Port 5000 is commonly used (Flask default, Apple AirPlay, others)
- 5003 is less commonly used, reducing conflicts
- Aligns with IANA registered port recommendations
- Users who need 5000 can set `PORT=5000` environment variable

**Alternatives Considered**:
- Keep 5000: Doesn't solve the original problem
- Random port selection: Complicates documentation and reproducibility

### Decision 3: Implementation Approach
**Choice**: Modify `app.py` to read PORT environment variable with 5003 fallback.

**Rationale**:
- Minimal code change (1 line modification)
- No external configuration files needed
- Clear and maintainable
- Easily understood by developers

**Alternatives Considered**:
- Flask configuration class: Overkill for single parameter
- config.py file: Unnecessary complexity

## Risks / Trade-offs

**Risk: Users unaware of port change** → **Mitigation**: Update README prominently with "Application runs on port 5003 by default". Add installation instructions noting the change.

**Risk: Existing documentation references port 5000** → **Mitigation**: Search and update all documentation, comments, and examples. Add migration note in CHANGELOG.

**Risk: Port already in use on 5003** → **Mitigation**: Document in README how to use `PORT` environment variable to specify custom port.

**Risk: Confusion about breaking change** → **Mitigation**: Make it clear this is a DEFAULT change, not a breaking change. Backward compatibility maintained via `PORT` variable.

## Migration Plan

1. **Code Change**: Update `app.py` to use environment variable (minimal 1-line change)
2. **Documentation Update**: 
   - Update README with new default port
   - Update all port references (5000 → 5003)
   - Add environment variable configuration section
3. **Testing**: Verify app runs on 5003 and custom PORT variable works
4. **Deployment**: No backward compatibility break; existing deployments can override with `PORT=5000` if needed

## Open Questions

1. **Should we add configuration file support later?** Currently not required, but could be useful for complex deployments with many settings.
2. **Should we document Docker/container-specific port exposure?** Could add Dockerfile examples showing port exposure.
3. **Should we add logging to show which port was selected?** Would help with troubleshooting deployment issues.
