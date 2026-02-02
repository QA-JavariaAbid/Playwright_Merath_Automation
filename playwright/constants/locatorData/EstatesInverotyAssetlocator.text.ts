export const EstatesInverotyAssetLocator = {
    copyID: 'text=/تم تقديم طلب حصر التركة رقم \\(\\d+\\) بنجاح/',
    OrderDataHeader: 'h2.text-new-primary-70.font-bold:has-text("بيانات الطلب")',
    orderNoText: "//*[contains(@class, 'grid')]//h2[normalize-space()='رقم الطلب']",
    orderNoData: "//*[contains(@class, 'grid')]//h2[normalize-space()='رقم الطلب']//..//p",
    applicantNameText: "//*[contains(@class, 'grid')]//h2[normalize-space()='مقدم الطلب']",
    applicantName: "//*[contains(@class, 'grid')]//h2[normalize-space()='مقدم الطلب']//..//p",
    applicantiDText: "//*[contains(@class, 'grid')]//h2[normalize-space()='رقم هوية مقدم الطلب']",
    applicantTextData: "//*[contains(@class, 'grid')]//h2[normalize-space()='رقم هوية مقدم الطلب']//..//p",
    applicantID: "//*[contains(@class, 'grid')]//h2[normalize-space()='رقم هوية مقدم الطلب']//..//p",
    orderSttaus: "//*[contains(@class, 'grid')]//h2[normalize-space()='حالة الطلب']",
    orderStatusText: "//*[contains(@class, 'grid')]//h2[normalize-space()='حالة الطلب']//..//p",
};
