## 1. Code Changes

- [ ] 1.1 Update app.py to read PORT environment variable with default 5003
- [ ] 1.2 Verify Flask app.run() uses the configured port
- [ ] 1.3 Test application starts on port 5003 without environment variable
- [ ] 1.4 Test application starts on custom port when PORT environment variable is set

## 2. Documentation Updates

- [ ] 2.1 Update README.md to document new default port (5003)
- [ ] 2.2 Add environment variable configuration section to README
- [ ] 2.3 Update installation instructions with new port information
- [ ] 2.4 Add migration note for users previously using port 5000
- [ ] 2.5 Update any code comments referencing old port

## 3. Testing & Verification

- [ ] 3.1 Verify application runs on port 5003 by default
- [ ] 3.2 Verify PORT=5000 environment variable works
- [ ] 3.3 Verify PORT=8080 environment variable works
- [ ] 3.4 Verify browser can access application on new port
- [ ] 3.5 Verify history and calculations work on new port
- [ ] 3.6 Test with invalid port values
