export const CommercialRecordInquiryLocators = {
    openCommercialRecords: 'tr:has(td.field-category:has-text("commercial-records")) th.field-id a',
    nafithNumCommericalRecords: 'input[name="nafith_number"]',
    msgUIDCommercialrecords: 'input[name="msg_uid"]',
    commercialRecordsState: 'span[class*="select2-selection__rendered"]:has-text("requested")',
    saveInquiryCommercialRecord: 'input[type="submit"][value="Save"]',
};
