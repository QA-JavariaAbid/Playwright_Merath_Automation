import { test, expect } from '@playwright/test';

// Configuration for base URLs
const BASE_URLS = {
    stg: 'https://merathdcstgadmin.moj.gov.sa/api/v1/callback/bank-account',
    preprod: 'https://merathdcpreprodadmin.moj.gov.sa/api/v1/callback/bank-account',
};

// Function to get the base URL dynamically
function getBaseUrl(env: 'stg' | 'preprod'): string {
    return BASE_URLS[env];
}

// Function to make API requests
async function makePostRequest(request, url: string, headers: object, body: object) {
    return await request.post(url, {
        headers,
        data: body,
    });
}

test('POST request to bank account callback API', async ({ request }) => {
    // Environment selection
    const environment: 'stg' | 'preprod' = 'stg'; // Change to 'preprod' for pre-production
    const baseUrl = getBaseUrl(environment);

    // API endpoint
    const endpoint = '/api/v1/callback/bank-account';
    const url = `${baseUrl}${endpoint}`;

    // Request headers
    const headers = {
        'Content-Type': 'application/json',
        'Cookie': 'MOJi=1124246026.6007.0000',
    };

    // Request body
    const body = {
        Envelope: {
            Header: {
                MsgHdrRq: {
                    MsgUID: '24000226544656-S20240729091810',
                    Cnfd: '0',
                    PID: '10100',
                    CRN: '106-1-0f62f61f-a4d1-90-afd0-990c118389b6',
                    Status: 'S0000000',
                    SRN: '23123123',
                    MsgDtTm: '2024-07-29T09:18:10',
                    ChID: 'B2B',
                },
            },
            Body: {
                RPGetBalsInfoCallBackRq: {
                    FIRsGetBalsInfo: [
                        {
                            AcctsList: {
                                AccInfo: [
                                    {
                                        AccStatus: '01',
                                        PrdUsrsList: {
                                            UsrInfo: [
                                                {
                                                    Name: 'منور حسين حبينى المسعودى',
                                                    Id: '1000272821',
                                                    UsrType: '01',
                                                    IdType: '1',
                                                },
                                            ],
                                        },
                                        AvailBal: '50',
                                        AccNum: '00613736000109',
                                        TotBal: '50',
                                        JntAcc: 'n',
                                        IBAN: 'SA2610000000613736000109',
                                        AccType: 'حساب جاري',
                                        AccCur: '1',
                                        BalDt: '2024-07-29',
                                    },
                                ],
                            },
                            FIRsStatus: 'S0000000',
                            FICode: '6',
                        },
                        {
                            AcctsList: {
                                AccInfo: [
                                    {
                                        AccStatus: '01',
                                        PrdUsrsList: {
                                            UsrInfo: [
                                                {
                                                    Name: 'منور حسين حبيني المسعودى',
                                                    Id: '1000272821',
                                                    UsrType: '01',
                                                    IdType: '1',
                                                },
                                            ],
                                        },
                                        AvailBal: '100',
                                        AccNum: '1212254589940',
                                        TotBal: '100',
                                        JntAcc: 'n',
                                        IBAN: 'SA3320000001212254589940',
                                        AccType: 'CA',
                                        AccCur: '1',
                                        BalDt: '2024-07-29',
                                    },
                                ],
                            },
                            FIRsStatus: 'S0000000',
                            FICode: '1',
                        },
                    ],
                },
            },
        },
    };

    // Make the POST request
    const response = await makePostRequest(request, url, headers, body);

    // Check the response status
    expect(response.status()).toBe(200);

    // Log the response (optional)
    console.log(await response.json());
});
