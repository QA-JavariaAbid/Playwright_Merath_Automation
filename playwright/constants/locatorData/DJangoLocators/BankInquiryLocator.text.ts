export const BankInquiryLocators = 
{
    openBank: 'tr:has(td.field-category:has-text("Bank")) th.field-id a',
    nafithNumBank: 'input[name="nafith_number"]',
    msgUID: 'input[name="msg_uid"]',
    BankState: 'span[class*="select2-selection__rendered"]:has-text("requested")',
    saveInquiryDataBank: 'input[type="submit"][value="Save"]',
};
