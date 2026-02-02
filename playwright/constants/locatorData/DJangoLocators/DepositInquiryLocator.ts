export const DepositInquiryLocators = {
    openDeposit: 'tr:has(td.field-category:has-text("Deposits")) th.field-id a',
    nafithNum: 'input[name="nafith_number"]',
    depositState: 'span[class*="select2-selection__rendered"]:has-text("requested")',
    calendarDate: "//input[@id='id_completed_at_0']",
    calendarTime: "//input[@id='id_completed_at_1']",
    todayDate: "//button[normalize-space()='Today']",
    todayTime: "//button[normalize-space()='Now']",
    saveInquiryData: 'input[type="submit"][value="Save"]',
};
