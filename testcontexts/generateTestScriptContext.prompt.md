# Test Script Generation Guidelines - Tarekat SQA Automation Framework

## Core Components Required
- Import the Playwright test framework
- Utilize Page Object Model (POM) architecture
- Reference existing page objects and utilities
- Follow TypeScript type safety requirements

## Test Structure Requirements
1. Place test files in appropriate directory under `playwright/specs/`
2. Import required page objects and utilities
3. Use the following base structure:

```typescript
import { test, expect } from '@playwright/test';
import { credentials } from '../constants/credentials';
import { required page objects } from '../pages/';

test.describe('Feature Area', () => {
  test('Test scenario description', async ({ page }) => {
    // Initialize required page objects
    // Execute test steps using existing methods
    // Include appropriate assertions
  });
});
```

## Implementation Guidelines

### Authentication
- Use `NafithLoginPage` for all authentication flows
- Handle OTP verification through `Helppage` methods
- Validate successful login via `HomePage` methods

### Data Management
- Generate test data using `DataGenerator` utilities
- Store sensitive data in `credentials.ts`
- Maintain test isolation using unique identifiers

### Page Interactions
- Utilize `CommonElements` for shared functionality
- Implement proper wait strategies
- Follow error handling patterns

### Assertions
- Use Playwright expect assertions
- Validate Arabic text content correctly
- Verify UI states and transitions

## Quality Requirements

1. Tests must be:
- Independent and isolated
- Deterministic in behavior
- Properly documented
- Following existing naming conventions
- Using appropriate page objects

2. Error handling must:
- Use try-catch blocks
- Log meaningful messages
- Handle timeouts appropriately
- Clean up test data

## Available Workflows
Reference existing page objects for:
- Estate inventory management
- Investment processing
- Heir management
- Document verification
- Django admin operations

## Documentation
Include:
- Test scenario description
- Required test data
- Expected results
- Any special conditions
- Related business rules

For detailed implementation examples, refer to existing tests in the project repository.