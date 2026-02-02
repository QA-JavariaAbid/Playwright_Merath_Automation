export const CommandmentsInquiryLocators = {
    openCommandments: 'tr:has(td.field-category:has-text("commandments")) th.field-id a',
    nafithNumCommandments: 'input[name="nafith_number"]',
    msgUIDommandments: 'input[name="msg_uid"]',
    commandmentsState: 'span[class*="select2-selection__rendered"]:has-text("requested")',
    saveInquiryCommandments: 'input[type="submit"][value="Save"]',
};
