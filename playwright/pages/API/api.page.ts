import { APIRequestContext } from '@playwright/test';

/**
 * Central API configuration for security testing
 * Add your APIs here to enable security testing
 */
export class APIPage {
    private readonly apiContext: APIRequestContext;

    constructor(apiContext: APIRequestContext) {
        this.apiContext = apiContext;
    }

    /**
     * API Configuration - Add your APIs here
     * Each API should have: endpoint, method, headers, and optional testData
     */
    getAPIConfig(): Record<string, {
        endpoint: string;
        method: string;
        headers: Record<string, string>;
        testData?: Record<string, any>;
    }> {
        return {
            // Example API - Replace with your actual APIs
            dashboard: {
                endpoint: 'https://merathdcstgadmin.moj.gov.sa/api/v1/dashboard',
                method: 'GET',
                headers: {
                    'Authorization': 'Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ0b2tlbl90eXBlIjoiYWNjZXNzIiwiZXhwIjoxNzU2MTkzNTI2LCJpYXQiOjE3NTYxOTI2MjYsImp0aSI6IjY5MWY5YTI1MmFlZjQ3NGQ5NDg2YWQ0NWQxZjNmM2RlIiwidXNlcl9pZCI6Ijg2In0.38NOQ5miOzTsibS6VkEnZoyfR-0nHutFZ0AtKXkBQAE',
                    'Cookie': 'MOJi=!Vh8WBz6wOPFCRNwFVxo43DYYBjt7y5b3xDAdNWJV7cglB4v44YDmP29UGiY9SJEJ2gVfUUCKQukXPdtamnJB4npnIml+sLVI8xb/LQXhxCdEMwxe9aT9J+aRMSSpp0yVAOuG/GJIqjCM2+VKTUZ5Ldidz7EVd7c=; csrftoken=oIIN1iq0RmIKVjne7uigEPHiCfzi7Dwl; sessionid=mp21dzux8d2z3ir9ypwnzbtxx49jvfqn',
                    'Accept': 'application/json'
                }
            },
            
            commandment: {
                endpoint: 'https://merathdcstgadmin.moj.gov.sa/api/v1/commandment-validation/',
                method: 'GET',
                headers: {
                    'Authorization': 'Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ0b2tlbl90eXBlIjoiYWNjZXNzIiwiZXhwIjoxNzU2MTkzNTI2LCJpYXQiOjE3NTYxOTI2MjYsImp0aSI6IjY5MWY5YTI1MmFlZjQ3NGQ5NDg2YWQ0NWQxZjNmM2RlIiwidXNlcl9pZCI6Ijg2In0.38NOQ5miOzTsibS6VkEnZoyfR-0nHutFZ0AtKXkBQAE',
                    'Cookie': 'MOJi=!Vh8WBz6wOPFCRNwFVxo43DYYBjt7y5b3xDAdNWJV7cglB4v44YDmP29UGiY9SJEJ2gVfUUCKQukXPdtamnJB4npnIml+sLVI8xb/LQXhxCdEMwxe9aT9J+aRMSSpp0yVAOuG/GJIqjCM2+VKTUZ5Ldidz7EVd7c=; csrftoken=oIIN1iq0RmIKVjne7uigEPHiCfzi7Dwl; sessionid=mp21dzux8d2z3ir9ypwnzbtxx49jvfqn'
                },
                testData: {
                    deceased_social_id: '1234567890',
                    inheritance_id: 'test-inheritance-id'
                }
            }

            // Add more APIs here following the same pattern:
            // yourAPI: {
            //     endpoint: 'https://your-api-endpoint.com/api/endpoint',
            //     method: 'GET|POST|PUT|DELETE',
            //     headers: {
            //         'Authorization': 'Bearer your-token',
            //         'Content-Type': 'application/json'
            //     },
            //     testData: { // Optional - for POST/PUT requests
            //         key: 'value'
            //     }
            // }
        };
    }

    /**
     * Get all configured API endpoints for testing
     */
    getAPIEndpoints(): string[] {
        const config = this.getAPIConfig();
        return Object.keys(config);
    }

    /**
     * Get specific API configuration
     */
    getAPI(apiName: string) {
        const config = this.getAPIConfig();
        return config[apiName as keyof typeof config];
    }

    /**
     * Make API request with configuration
     */
    async makeRequest(apiName: string, overrideOptions: any = {}) {
        const apiConfig = this.getAPI(apiName);
        if (!apiConfig) {
            throw new Error(`API configuration not found for: ${apiName}`);
        }

        const requestOptions = {
            headers: { ...apiConfig.headers, ...overrideOptions.headers },
            ...overrideOptions
        };

        // Build URL with query parameters if testData exists and it's a GET request
        let url = apiConfig.endpoint;
        if (apiConfig.method === 'GET' && apiConfig.testData && !overrideOptions.params) {
            const params = new URLSearchParams(apiConfig.testData as Record<string, string>);
            url += `?${params.toString()}`;
        }

        switch (apiConfig.method.toUpperCase()) {
            case 'GET':
                return await this.apiContext.get(url, requestOptions);
            case 'POST':
                return await this.apiContext.post(url, {
                    ...requestOptions,
                    data: overrideOptions.data || apiConfig.testData
                });
            case 'PUT':
                return await this.apiContext.put(url, {
                    ...requestOptions,
                    data: overrideOptions.data || apiConfig.testData
                });
            case 'DELETE':
                return await this.apiContext.delete(url, requestOptions);
            default:
                throw new Error(`Unsupported HTTP method: ${apiConfig.method}`);
        }
    }
}
