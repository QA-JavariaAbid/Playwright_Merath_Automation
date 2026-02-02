// Constants.ts
export const APIConstants = {
    BASE_URL: 'https://merathdcstgadmin.moj.gov.sa/api/v1/inheritance/request/validate/commandments',
    DECEASED_SOCIAL_ID: '1010140760',
    INHERITANCE_ID: '24c3ae4d-f506-4674-bdf7-b10104b69f79',
    AUTH_TOKEN: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ0b2tlbl90eXBlIjoiYWNjZXNzIiwiZXhwIjoxNzMxNDA5OTE0LCJpYXQiOjE3MzE0MDkwMTQsImp0aSI6IjAxNjczMTRlZTUwMjQ2YzJhYjJjNzZkYzY4YzhmZjk4IiwidXNlcl9pZCI6NDN9.EfPeFaoWhTXpzzbKm7Pxylmkf22RtxrEhmQ1Ztm21T0',
    COOKIE: 'MOJi=1124246026.6007.0000',

    // Function to generate a 6-digit random integer for invalid DECEASED_SOCIAL_ID
    INVALID_DECEASED_SOCIAL_ID: () => Math.floor(100000 + Math.random() * 900000).toString(),
};
