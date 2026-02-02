// validateCommandment.spec.ts
import { test } from "../../fixtures/API.fixture";
import { CommandmentPage } from "../../pages/APIPages/commandment.page";
import { APIConstants } from "../../constants/isCommandant.text";

test.describe('Commandment Validation API Test', () => {

    test('TRKT-TC-37: Retrieve Active Commandments Successfully', async ({ apiContext }) => {
        const commandmentPage = new CommandmentPage(apiContext);
        const responseBody = await commandmentPage.validateCommandment();
        
        console.log(responseBody);
    });

    test('TAT-TC-38: No Commandments Found', async ({ apiContext }) => {
        const commandmentPage = new CommandmentPage(apiContext);
        const responseBody = await commandmentPage.validateCommandment();
        
        if (responseBody.result.is_commandment_exist === false) {
            console.log("No commandment found");
        } else if (responseBody.result.is_commandment_exist === true) {
            console.log("Commandment found");
        } else {
            console.log("Unexpected response structure");
        }
    });

    test('TAT-TC-40: Verify that the API is secure and only accessible with valid credentials', async ({ apiContext }) => {
        const commandmentPage = new CommandmentPage(apiContext);

        // Test with valid credentials
        const validResponse = await apiContext.get(`${APIConstants.BASE_URL}?deceased_social_id=${APIConstants.DECEASED_SOCIAL_ID}&inheritance_id=${APIConstants.INHERITANCE_ID}`, {
            headers: { 'Authorization': `Bearer ${APIConstants.AUTH_TOKEN}` }
        });
        
        if (validResponse.status() === 200) {
            console.log("User logged in with valid credentials.");
        } else {
            console.error(`Unexpected response for valid credentials: ${validResponse.status()}`);
        }

        // Test with invalid credentials
        const invalidResponse = await apiContext.get(`${APIConstants.BASE_URL}?deceased_social_id=${APIConstants.DECEASED_SOCIAL_ID}&inheritance_id=${APIConstants.INHERITANCE_ID}`, {
            headers: { 'Authorization': 'Bearer invalid_token' }
        });

        if (invalidResponse.status() === 401) {
            console.log("User is correctly denied access with invalid credentials.");
        } else {
            console.error(`Unexpected response for invalid credentials: ${invalidResponse.status()}`);
        }
    });

    test('TAT-TC-41: Verify the system behavior when an invalid identity number is provided', async ({ apiContext }) => {
        const commandmentPage = new CommandmentPage(apiContext);
        const responseBody = await commandmentPage.validateCommandmentWithInvalidSocialId();
        
        // The responseBody will have details if it returns 400
        console.log("Response for invalid identity number:", responseBody);
    });
});
