# Add Newborn Estate Page Object Model Documentation

## Overview
This Page Object Model (POM) implements the complete workflow for adding a newborn to an estate inheritance document on the Saudi Ministry of Justice's Tarekat platform.

## File Structure

### 1. Locators File
**Path:** `/playwright/constants/locatorData/addNewbornEstate.text.ts`

Contains all locators and text constants used in the Add Newborn workflow:
- `addNewbornEstateLocators`: CSS selectors for UI elements
- `addNewbornEstateTexts`: Arabic text constants for verification

### 2. Page Object Class
**Path:** `/playwright/pages/EstateInventory/addNewbornEstate.page.ts`

Main POM class `AddNewbornEstatePage` with the following features:
- **Composition over Inheritance**: Uses composition with `CommonElements` instead of inheritance
- **Comprehensive Methods**: 12+ methods covering the complete workflow
- **Error Handling**: Includes console logging and proper wait strategies
- **Type Safety**: Full TypeScript support with proper typing

### 3. Test Specification
**Path:** `/tests/addNewbornEstate.spec.ts`

Test suite with multiple test scenarios:
- Complete end-to-end workflow test
- Individual component tests (login, navigation, etc.)
- Verification-focused tests

## Workflow Steps Covered

### Step 1: Login
- Navigate to Tarekat platform
- Perform Nafith (National Single Sign-On) authentication
- Verify successful login

### Step 2: Navigation
- Access Electronic Services tab
- Browse Estate Inventory service details
- Start the service

### Step 3: Service Selection
- Choose "Add Newborn to Estate" option
- Accept consent/agreement terms

### Step 4: Deceased Selection
- Select deceased person from dropdown
- Proceed through auto-populated applicant data

### Step 5: Heir Modification
- Modify heir determination (male children count)
- Recalculate inheritance distribution
- Verify updated calculations

### Step 6: Final Verification
- Complete heir determination step
- Verify heirs data page with detailed information
- Confirm all expected elements are present

## Key Methods

### Core Workflow Methods
```typescript
async completeAddNewbornWorkflow(username, password, deceasedName, newMaleChildrenCount): Promise<void>
async loginWithNafith(username, password): Promise<void>
async navigateToElectronicServices(): Promise<void>
async accessEstateInventoryService(): Promise<void>
async startServiceAndSelectAddNewborn(): Promise<void>
async acceptConsent(): Promise<void>
async selectDeceasedPerson(deceasedName): Promise<void>
async proceedThroughApplicantData(): Promise<void>
async modifyHeirDeterminationAndRecalculate(newMaleChildrenCount): Promise<void>
async completeHeirDetermination(): Promise<void>
```

### Verification Methods
```typescript
async verifyHeirsCalculation(expectedSons, expectedWives, expectedDaughters): Promise<void>
async verifyHeirsDataPage(): Promise<void>
```

## Usage Example

### Basic Usage
```typescript
import AddNewbornEstatePage from '../playwright/pages/EstateInventory/addNewbornEstate.page';

test('Add newborn workflow', async ({ page }) => {
  const addNewbornPage = new AddNewbornEstatePage(page);
  
  await addNewbornPage.completeAddNewbornWorkflow(
    'moj11',
    'Aa123456',
    'ظافر بن عبد الله بن محمد الشهري',
    4
  );
});
```

### Step-by-Step Usage
```typescript
const addNewbornPage = new AddNewbornEstatePage(page);

// Individual steps
await addNewbornPage.loginWithNafith('moj11', 'Aa123456');
await addNewbornPage.navigateToElectronicServices();
await addNewbornPage.accessEstateInventoryService();
// ... continue with other steps
```

## Test Execution Commands

### Run All Tests
```bash
npx playwright test tests/addNewbornEstate.spec.ts
```

### Run Specific Tags
```bash
npx playwright test --grep "@estate"
npx playwright test --grep "@newborn"
npx playwright test --grep "@login"
```

### Run with UI (Headed Mode)
```bash
npx playwright test tests/addNewbornEstate.spec.ts --headed
```

## Key Features

### 1. Robust Error Handling
- Console logging for each step
- Proper wait strategies (networkidle, visibility checks)
- Comprehensive element verification

### 2. Maintainable Architecture
- Separation of concerns (locators, logic, tests)
- Reusable methods
- Clear naming conventions

### 3. Arabic RTL Support
- Arabic text constants properly handled
- RTL UI element interactions
- Cultural context considerations

### 4. Test Data Management
- Configurable test data (deceased names, heir counts)
- Environment-specific credentials
- Realistic test scenarios

## Dependencies

### Required Page Objects
- `CommonElements`: Base functionality (save/continue, agree buttons)
- `NafithLoginPage`: Authentication handling
- `HomePage`: Main platform navigation

### Playwright Configuration
- Browser: Maximized viewport
- Wait strategies: Network idle, visibility
- Arabic text support

## Troubleshooting

### Common Issues
1. **Locator Changes**: Update `addNewbornEstate.text.ts` if UI elements change
2. **Timeout Issues**: Increase wait times for slow network conditions
3. **Arabic Text**: Ensure proper Unicode handling in test environment

### Debugging Tips
1. Use `--headed` mode to see browser interactions
2. Check console logs for step-by-step execution
3. Use Playwright Inspector: `--debug` flag

## Future Enhancements

### Potential Improvements
1. **Data-Driven Tests**: External test data files
2. **Error Recovery**: Automatic retry mechanisms
3. **Reporting**: Enhanced Allure report integration
4. **Parallel Execution**: Multi-browser test support

### Additional Workflows
- Create new estate document
- Delete estate inheritance
- Modify existing heir information
- Generate estate reports

## Contributing

When modifying this POM:
1. Update locators in the constants file first
2. Test individual methods before integration
3. Maintain console logging for debugging
4. Follow existing naming conventions
5. Add appropriate test scenarios

## Contact & Support

For issues or questions about this POM implementation:
- Check existing test execution logs
- Review Playwright documentation for API changes
- Test against staging environment first
