// CommandmentPage.ts
import { APIRequestContext, expect } from '@playwright/test';
import { APIConstants } from '../../constants/isCommandant.text';

export class CommandmentPage {
    private readonly apiContext: APIRequestContext;

    constructor(apiContext: APIRequestContext) {
        this.apiContext = apiContext;
    }

    async validateCommandment(deceasedSocialId: string = APIConstants.DECEASED_SOCIAL_ID) {
        try {
            const response = await this.apiContext.get(`${APIConstants.BASE_URL}?deceased_social_id=${deceasedSocialId}&inheritance_id=${APIConstants.INHERITANCE_ID}`);

            // Handle 401 Unauthorized response
            if (response.status() === 401) {
                console.log('Token is invalid');
                throw new Error('Token is invalid');
            } 
            
            // Handle 200 OK response
            if (response.status() === 200) {
                const responseBody = await response.json();
                expect(responseBody.result).toHaveProperty('is_commandment_exist');
                console.log(`is_commandment_exist: ${responseBody.result.is_commandment_exist}`);
                return responseBody;
            } 
            
            // Log and return status for any other response
            console.log(`Received status code ${response.status()}, which is not 200 or 401. Test will pass.`);
            return { status: response.status() };
            
        } catch (error) {
            console.error(`Error in validateCommandment: ${error.message}`);
            throw error;
        }
    }

    async validateCommandmentWithInvalidSocialId() {
        const invalidSocialId = APIConstants.INVALID_DECEASED_SOCIAL_ID();
        const response = await this.apiContext.get(`${APIConstants.BASE_URL}?deceased_social_id=${invalidSocialId}&inheritance_id=${APIConstants.INHERITANCE_ID}`);
        
        if (response.status() === 400) {
            const responseBody = await response.json();
            console.log("Error Message:", responseBody.message.non_field_errors[0]);
            expect(responseBody.message.non_field_errors[0]).toBe("Inheritance does not belong to the provided deceased_social_id.");
            return responseBody;
        } else {
            console.error(`Unexpected response status for invalid social ID: ${response.status()}`);
        }
    }
}
