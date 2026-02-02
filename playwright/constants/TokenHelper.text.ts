// TokenHelper.ts
import { APIRequestContext } from '@playwright/test';

export class TokenHelper {
    private readonly apiContext: APIRequestContext;
    private readonly tokenUrl = 'https://merathdcstgadmin.moj.gov.sa/api/v1/user/account/iam-callback?code=mIVDZXbW';
    private token: string | null = null; // Store the token here
    private tokenExpiry: number | null = null; // Store token expiry timestamp here if available

    // Default token to use if retrieval fails
    private readonly defaultToken = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ0b2tlbl90eXBlIjoiYWNjZXNzIiwiZXhwIjoxNzMxNDA5OTE0LCJpYXQiOjE3MzE0MDkwMTQsImp0aSI6IjAxNjczMTRlZTUwMjQ2YzJhYjJjNzZkYzY4YzhmZjk4IiwidXNlcl9pZCI6NDN9.EfPeFaoWhTXpzzbKm7Pxylmkf22RtxrEhmQ1Ztm21T0';
    private readonly initialToken = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ0b2tlbl90eXBlIjoiYWNjZXNzIiwiZXhwIjoxNzMxNDA5OTE0LCJpYXQiOjE3MzE0MDkwMTQsImp0aSI6IjAxNjczMTRlZTUwMjQ2YzJhYjJjNzZkYzY4YzhmZjk4IiwidXNlcl9pZCI6NDN9.EfPeFaoWhTXpzzbKm7Pxylmkf22RtxrEhmQ1Ztm21T0';

    constructor(apiContext: APIRequestContext) {
        this.apiContext = apiContext;
    }

    async getBearerToken(): Promise<string> {
        // Check if we already have a valid token
        if (this.token && this.tokenExpiry && Date.now() < this.tokenExpiry) {
            return this.token;
        }

        try {
            // Retrieve a new token if no valid token is available
            const response = await this.apiContext.get(this.tokenUrl, {
                headers: {
                    'Accept': 'application/json, text/plain, */*',
                    'Accept-Language': 'ar',
                    'Authorization': `Bearer ${this.initialToken}`, // Initial token if necessary
                    'Connection': 'keep-alive',
                    'Cookie': 'MOJi=1124246026.6007.0000; csrftoken=5fBu0TOayVP2hBbHwNFvH1N7eSfzciPJ; sessionid=218vsd54q6moaauq3c6968yvkdvq4qt0',
                    'Origin': 'https://merathdcstg.moj.gov.sa',
                    'Referer': 'https://merathdcstg.moj.gov.sa/',
                    'Sec-Fetch-Dest': 'empty',
                    'Sec-Fetch-Mode': 'cors',
                    'Sec-Fetch-Site': 'same-site',
                    'User-Agent': 'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/129.0.0.0 Safari/537.36',
                    'sec-ch-ua': '"Google Chrome";v="129", "Not=A?Brand";v="8", "Chromium";v="129"',
                    'sec-ch-ua-mobile': '?0',
                    'sec-ch-ua-platform': '"Linux"',
                }
            });

            if (response.status() !== 200) {
                throw new Error('Failed to retrieve token');
            }

            const responseBody = await response.json();

            // Ensure `token` and `expires_in` exist in the response
            if (responseBody.result && responseBody.result.token) {
                this.token = responseBody.result.token;
                this.tokenExpiry = responseBody.result.expires_in
                    ? Date.now() + responseBody.result.expires_in * 1000 // Set expiry if available
                    : Date.now() + 3600 * 1000; // Fallback to 1-hour expiry if `expires_in` is missing
            } else {
                throw new Error('Token not found in response');
            }
        } catch (error) {
            console.warn('Failed to retrieve token, using default token:', error.message);
            this.token = this.defaultToken; // Fallback to default token
        }

        // Return `this.token` as a string (either the retrieved token or default token)
        return this.token || this.defaultToken;
    }
}
