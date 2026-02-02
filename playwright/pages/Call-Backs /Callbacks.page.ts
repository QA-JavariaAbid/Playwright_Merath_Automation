import { expect, request } from '@playwright/test';
import { updateJson as update, generateRandomAccNum as AccNum, generateRandomIBAN as IBAN, credentials } from '../../constants/credentails'
import { deceasedInfo } from '../../constants/testData/deceasedInfo.text'

export class Callback {
    heirPortfolioMap: Map<any, any> = credentials.heirPortfolioMap;
    // Bank Account Call Back
    async BankAccountCallBack(): Promise<void> {
        // Create an API context using Playwright's request module
        const apiContext = await request.newContext();
        // Deceased Person Bank Account - generate mock data
        const accBankNumFirst = AccNum();  // Ensure AccNum() is defined elsewhere in your code
        const ibanBankNumFirst = IBAN(accBankNumFirst);  // Ensure IBAN() is defined elsewhere in your code
        const accBankNumSecond = AccNum(); // Ensure AccNum() is defined elsewhere in your code
        const ibanBankNumSecond = IBAN(accBankNumSecond); // Ensure IBAN() is defined elsewhere in your code
        // Store in credentials.ts
        credentials.DeceasedBankAccount = {
            accFirst: accBankNumFirst,
            ibanFirst: ibanBankNumFirst,
            accSecond: accBankNumSecond,
            ibanSecond: ibanBankNumSecond
        };
        // Store in data.json using the update function
        update("DeceasedBankAccount", {
            accFirst: accBankNumFirst,
            ibanFirst: ibanBankNumFirst,
            accSecond: accBankNumSecond,
            ibanSecond: ibanBankNumSecond
        });
        console.log("DeceasedBankAccount data stored successfully in credentials.ts and data.json");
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
                        CRN: credentials.BankMessageDetails.msgUID,  // Ensure credentials is defined
                        Status: 'S0000000',
                        SRN: credentials.NafithDetails.nafithNumBank, // Ensure credentials is defined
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
                                                        Name: deceasedInfo.name,
                                                        Id: deceasedInfo.id,
                                                        UsrType: '01',
                                                        IdType: '1',
                                                    },
                                                ],
                                            },
                                            AvailBal: '500.50980',
                                            AccNum: accBankNumFirst,
                                            TotBal: '1000.09878',
                                            JntAcc: 'n',
                                            IBAN: ibanBankNumFirst,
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
                                                        Name: deceasedInfo.name,
                                                        Id: deceasedInfo.id,
                                                        UsrType: '01',
                                                        IdType: '1',
                                                    },
                                                ],
                                            },
                                            AvailBal: '1000.90878',
                                            AccNum: accBankNumSecond,
                                            TotBal: '1500.09876',
                                            JntAcc: 'n',
                                            IBAN: ibanBankNumSecond,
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
        // Make the POST request using the API request context
        const response = await apiContext.post('https://merathdcstgadmin.moj.gov.sa/api/v1/callback/bank-account', {
            headers: headers,
            data: body,
        });
        // Validate the response
        expect(response.status()).toBe(200);
        // Log the response JSON (optional)
        console.log(await response.json());
    }

    // Investment Account
    async InvestmentAccountCallBack(): Promise<void> {
        // Create an API context using Playwright's request module
        const apiContext = await request.newContext();
        // Investment Account mock data
        const accInvsNumFirst = AccNum();
        const accNumInvsSecond = AccNum();
        // Storing Investmenet Account in Crdentials
        credentials.DeceasedInvestmentAccount = {
            accFirst: accInvsNumFirst,
            accSecond: accNumInvsSecond,
        };
        // Storing Investmenet Account in Data JSON
        update("DeceasedInvestmentAccount", {
            accFirst: accInvsNumFirst,
            accSecond: accNumInvsSecond,
        });
        // Request headers
        const headers = {
            'Content-Type': 'application/json',
            'Cookie': 'MOJi=1124246026.6007.0000',
        };
        // Helper to generate a random 10-digit portfolio number
        const generateRandomNumber = () => Math.floor(1000000000 + Math.random() * 9000000000).toString();
        const generateRandomAlphaName = (length = 8) => {
            const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz';
            let result = '';
            for (let i = 0; i < length; i++) {
                result += chars.charAt(Math.floor(Math.random() * chars.length));
            }
            return result;
        };
        // Request body
        const body = {
            Envelope: {
                Header: {
                    SOAPHeader: {
                        ServiceKey: 'NULL',
                        SourceName: 'CMA',
                        SourceID: '9000',
                        Parameters: [
                            {
                                Value: '8645e550-500d-4c9e-b4c1-2faffbf8378c',
                                Name: 'MsgId',
                            },
                        ],
                        AuthenticationKey: 'test',
                    },
                },
                Body: {
                    Result: {
                        ReplyDate: '2024-08-07',
                        NafithNumber: credentials.NafithDetailsInvestmenet.nafithNumInvestment,
                        ReplyStatus: '2',
                        InquiryReplies: [
                            {
                                ReplyDate: '2024-08-07',
                                HasRestrictions: 'false',
                                APNumber: '1',
                            },
                            {
                                ReplyDate: '2024-08-07',
                                HasRestrictions: 'false',
                                InvestmentAccounts: [
                                    {
                                        AccountBalance: '1000',
                                        AccountNumber: accInvsNumFirst,
                                    },
                                    {
                                        AccountBalance: '2000',
                                        AccountNumber: accNumInvsSecond,
                                    },
                                ],
                                InvestmentPortfolios: [
                                    {
                                        IsLocal: 'true',
                                        PortfolioNumber: generateRandomNumber(),
                                        SharesQuantity: '8',
                                        CompanyName: 'شركة أسمنت ام القرى',
                                        CompanyCode: '3005',
                                        MarketPrice: '15.78',
                                    },
                                ],
                                Certificates: [
                                    {
                                        IsLocal: 'true',
                                        CertificateNumber: generateRandomNumber(),
                                        SharesQuantity: '5',
                                        CompanyName: 'شركة أسمنت ام القرى',
                                        CompanyCode: '3005',
                                        MarketPrice: '16.50',
                                    },
                                ],
                                MurualFunds: [
                                    {
                                        IsLocal: 'true',
                                        MutualFundName: generateRandomAlphaName(),
                                        UnitsQuantity: '10',
                                        UnitPrice: '7000',
                                        BlockedUnit: '5',
                                        HasSellingImpediments: 'true',
                                    },
                                ],
                                Derivatives: [
                                    {
                                        ContractName: generateRandomAlphaName(),
                                        ContractQuantity: '10',
                                        ContractPrice: '7000',
                                        BlockedQuantity: '5',
                                    },
                                ],
                                APNumber: '56',
                            },
                        ],
                    },
                },
            },
        };
        // Make the POST request using the API request context
        const response = await apiContext.post('https://merathdcstgadmin.moj.gov.sa/api/v1/callback/cma-inquiry', {
            headers: headers,
            data: body,
        });
        // Validate the response
        expect(response.status()).toBe(200);
        // Log the response JSON (optional)
        console.log(await response.json());
    }

    // Update Auditor Status Call Back
    async UpdateAuditorStatusCallBack(): Promise<void> {
        const apiContext = await request.newContext();
        const headers = {
            //------source key for different sources------
            //55cec0b1-92b5-416a-b74b-54f489692eb0  auditor
            //e5eadbe6-225b-4237-8cac-cc3f8d8c5c10  Merath
            //9223d30d-41a9-4d15-a02b-5506441e8d03  Taghadi
            'source-key': 'e5eadbe6-225b-4237-8cac-cc3f8d8c5c10',
            'Content-Type': 'application/json',
            'Cookie': 'MOJi=!VzLmXIU4RG5j7IlMIybQlNXbENDlhKQnK1cbP2PCbT3FEeRIGOMf4Cf0AR6sO+n7GTCsPKuUvxj6x+nbxjnGdLCsGXXmKpRpJiKp2jP3U4RJwPd3PjYvaovAep2jdg8RgdFlTMxrn8yMnNtupPJD0oFgoFQe0U8=',
        };
        const body = {
            status: "approved",
            rejection_reason: null,
            inheritance_id: credentials.InheritanceDetails.inheritanceId,
            auditor_id: "485c5d5b-e747-0e01-7234-3a1836309323"
        };
        // Make the POST request using the API request context
        const response = await apiContext.post('https://merathdcstgadmin.moj.gov.sa/api/v1/inheritance/update_auditor_status/', {
            headers: headers,
            data: body,
        });
        // Validate the response
        expect(response.status()).toBe(200);
        // Log the response JSON (optional)
        console.log(await response.json());
    }

    // CMA Heir Transfer Callback
    async CmaHeirTransferCallBack(): Promise<void> {
        const apiContext = await request.newContext();
        const heirs = Array.from(this.heirPortfolioMap.entries()).map(([heirName, portfolio]) => {
            // Find the heir object from credentials.Heirs by matching name
            const heirObj = credentials.Heirs.find((heir: { name: string }) => heir.name === heirName);
            return {
            HeirName: heirName,
            InvestmentPortfolios: [
                {
                CompanyName: "الشركة السعودية لأنابيب الصلب",
                IsTransfered: "true",
                PortfolioNumber: credentials.DeceasedPortfolio.number,
                APComment: "22",
                ShareQuantity: "500000",
                CompanyCode: "1320"
                }
            ],
            HeirPortfolioNumber: portfolio,
            HeirId: heirObj ? heirObj.id : "Not Found" // Use id if found, else fallback
            };
        });

        const headers = {
            'Content-Type': 'application/json',
            'Authorization': 'Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ0b2tlbl90eXBlIjoiYWNjZXNzIiwiZXhwIjoxNzQyOTY5MTc3LCJpYXQiOjE3NDI5NjcxODQsImp0aSI6IjM1MWVhMGYzN2I3ZjQ3ZTA5ZWNiMjg3NTkyY2E4YTU1IiwidXNlcl9pZCI6Mzl9.oLZumpoaX9r8HvE_naQXVqtWdt0lN1RJcK09sf7VXQo',
            'Cookie': 'MOJi=1124246026.6007.0000; MOJi=!HH0PD975reZ1jU9MIybQlNXbENDlhPtXMOqFdi5IGEAsJP/y07sMSVW3UT44jB6kqDVAFKGOmb6f6pf4hFcRJOR0apaRAIxdqZ+cqoAGlANjSCw13I0xouS1E+Xt34f+utmqwS7AaZoF9ZCRSJRM40ioNI+RsbU='
        };
        const body = {
            "Envelope": {
                "Header": {
                    "SOAPHeader": {
                        "ServiceKey": "NULL",
                        "SourceName": "CMA",
                        "Parameters": [
                            {
                                "Value": "106-2-c3cd2202-90ef-4242-af9b-db2e74694115",
                                "Name": "MsgId"
                            }
                        ],
                        "AuthenticationKey": "test",
                        "SourceID": "9000"
                    }
                },
                "Body": {
                    "InheritanceDistributionResult": {
                        "APsReplies": [
                            {
                                "Comment": "NULL",
                                "ReplyDate": "2022-12-14",
                                "Heirs": heirs,
                                "APNumber": "4"
                            }
                        ],
                        "Comment": "NULL",
                        "InqueryResults": {
                            "APReply": [
                                {
                                    "Certificates": [
                                        {
                                            "CompanyName": "Testing Company",
                                            "CertificateNumber": "40",
                                            "SharesQuantity": "1000.0",
                                            "CompanyCode": "1080"
                                        }
                                    ],
                                    "Comment": "Testing Comment",
                                    "ReplyDate": "2022-12-09",
                                    "APNumber": "1"
                                },
                                {
                                    "InvestmentPortfolios": [
                                        {
                                            "CompanyName": "Testing Company",
                                            "MarketPrice": "500.00",
                                            "IsLocal": "true",
                                            "PortfolioNumber": "95959787",
                                            "SharesQuantity": "600",
                                            "CompanyCode": "0"
                                        }
                                    ],
                                    "InvistmentAccounts": [
                                        {
                                            "AccountBalance": "850.00",
                                            "AccountNumber": "22"
                                        }
                                    ],
                                    "APNumber": "2",
                                    "MutualFunds": [
                                        {
                                            "HasSellingImpediments": "false",
                                            "UnitsQuantity": "500.00",
                                            "MutualFundName": "Testing Funds",
                                            "UnitPrice": "9.00",
                                            "Islocal": "true"
                                        },
                                        {
                                            "HasSellingImpediments": "true",
                                            "UnitsQuantity": "80.00",
                                            "MutualFundName": "Testing Funds",
                                            "UnitPrice": "66.00",
                                            "Islocal": "false"
                                        }
                                    ],
                                    "ReplyDate": "2022-12-14",
                                    "Derivatives": [
                                        {
                                            "ContractPrice": "99.00",
                                            "ContractQuantity": "1000",
                                            "ContractName": "Testing Contract",
                                            "IsTransfered": "true",
                                            "APComment": "22"
                                        }
                                    ]
                                },
                                {
                                    "ReplyDate": "2022-12-14",
                                    "InvistmentAccounts": [
                                        {
                                            "AccountBalance": "8000.00",
                                            "AccountNumber": "66"
                                        }
                                    ],
                                    "APNumber": "49"
                                },
                                {
                                    "ReplyDate": "2022-12-14",
                                    "InvistmentAccounts": [
                                        {
                                            "AccountBalance": "960.00",
                                            "AccountNumber": "36"
                                        }
                                    ],
                                    "APNumber": "4"
                                }
                            ]
                        },
                        "ReplyStatus": "2",
                        "EdaaReply": {
                            "Comment": "Testing Comments",
                            "ReplyDate": "2022-12-14"
                        },
                        "NafithNumber": credentials.DistributionInquiry.nafithNum,
                        "ReplyDate": "2022-12-14"
                    }
                }
            }
        };
        const response = await apiContext.post('https://merathdcstgadmin.moj.gov.sa/api/v1/callback/cma-heir-transfer/', {
            headers,
            data: body,
        });
        expect(response.status()).toBe(200);
        console.log(await response.json());
    }
}