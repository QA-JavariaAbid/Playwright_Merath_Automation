# Security Testing Framework Usage Guide

## ✅ Setup Complete!

Your security testing framework has been successfully configured. Here's how to use it:

## 🚀 Quick Start

### 1. Add Your APIs
Edit the file: `playwright/pages/API/api.page.ts`

```typescript
// In the getAPIConfig() method, add your APIs:
yourNewAPI: {
    endpoint: 'https://your-domain.com/api/your-endpoint',
    method: 'GET', // or POST, PUT, DELETE
    headers: {
        'Authorization': 'Bearer your-token-here',
        'Content-Type': 'application/json'
    },
    testData: { // Optional - for parameters
        param1: 'value1',
        param2: 'value2'
    }
}
```

### 2. Run Security Tests
```bash
cd /home/umair/Desktop/Tarekat-SQA-Automation
npx playwright test dashboardSecurity.spec.ts
```

## 📁 File Structure (Updated)

```
playwright/
├── pages/
│   ├── API/
│   │   └── api.page.ts          ← 🎯 ADD YOUR APIS HERE
│   └── SecurityPages/
│       └── securityTest.page.ts  ← Security testing logic
├── specs/
│   └── SecurityTesting/
│       ├── dashboardSecurity.spec.ts ← Main security tests
│       └── README.md             ← This file
└── constants/
    └── securityPayloads.ts       ← Security test payloads
```

## 🔒 What Gets Tested Automatically

For each API you add, the framework tests:

1. **Authentication Bypass** - Tests if API can be accessed without proper auth
2. **SQL Injection** - Tests common SQL injection patterns
3. **XSS Vulnerabilities** - Tests cross-site scripting attacks
4. **Security Headers** - Validates security headers are present
5. **Rate Limiting** - Tests if rate limiting is implemented

## 📊 Test Results Guide

- ✅ **Protected/Secure** - No vulnerabilities found
- 🚨 **Vulnerable** - Security issue detected (needs attention)
- ⚠️ **Warning** - Potential issue or missing security feature

## 🎯 Example: Adding Your Own API

1. Open `playwright/pages/API/api.page.ts`
2. In the `getAPIConfig()` method, add:

```typescript
myLoginAPI: {
    endpoint: 'https://myapp.com/api/auth/login',
    method: 'POST',
    headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json'
    },
    testData: {
        username: 'testuser',
        password: 'testpass'
    }
},
myUserAPI: {
    endpoint: 'https://myapp.com/api/users',
    method: 'GET',
    headers: {
        'Authorization': 'Bearer your-token-here',
        'Accept': 'application/json'
    }
}
```

3. Run tests: `npx playwright test dashboardSecurity.spec.ts`

## 🚀 Running Tests

```bash
# Run all security tests
npx playwright test dashboardSecurity.spec.ts

# Run with browser visible
npx playwright test dashboardSecurity.spec.ts --headed

# Run only authentication tests
npx playwright test dashboardSecurity.spec.ts --grep "Authentication"

# Run with detailed output
npx playwright test dashboardSecurity.spec.ts --reporter=list
```

## 📈 Customizing Security Tests

To add new security test types:

1. Edit `playwright/pages/SecurityPages/securityTest.page.ts`
2. Add new test method
3. Update the `runSecuritySuite()` method
4. Add corresponding test in `dashboardSecurity.spec.ts`

## 🛠️ Current APIs Configured

The framework currently has these example APIs:
- `dashboard` - Dashboard API endpoint
- `commandment` - Commandment validation API

**Replace these with your actual APIs in `api.page.ts`**

## 🎯 Next Steps

1. **Update API configurations** in `api.page.ts` with your real APIs
2. **Run the tests** to see current security status
3. **Fix any vulnerabilities** found
4. **Add more APIs** as needed
5. **Integrate into CI/CD** pipeline

## 📞 Support

If you need to add more complex security tests or customize the framework, refer to:
- `SecurityTestBase` class in `securityTest.page.ts`
- Playwright documentation: https://playwright.dev
- Security testing best practices
