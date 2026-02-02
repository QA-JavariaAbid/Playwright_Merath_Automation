export const requestDetailsLocators = {
    submitRequest: 'span.p-button-label[data-pc-section="label"]:has-text("إرسال طلب")',
    copyID: 'text=/تم تقديم طلب حصر التركة رقم \\(\\d+\\) بنجاح/',
    viewRequest: 'button.p-button.p-component.w-full.py-2.text-[16px][aria-label="عرض الطلبات"][data-pc-name="button"][data-pc-section="root"]',
    searchRequest: 'input.p-inputtext.p-component.w-full.text-base.font-bold.text-new-neutral-shades-primary.font-Almarai.px-2[placeholder="البحث"][dropdownicon="pi pi-search"][data-pc-name="inputtext"][data-pc-section="root"]',
    viewDetailsButton: 'span.p-button-label[data-pc-section="label"]:has-text("مشاهدة التفاصيل")',
    infoText: 'p.text-new-info-informative.font-normal.text-sm:has-text("يتم حصر جميع أصول المورث، والديون، ويستغرق هذا الإجراء مدة أقصاها 14 يوم")',
    HeirLimitationText: 'p:has-text("حصر الورثة")',
    EstateInventoryText: 'p:has-text("حصر التركة")',
    DivisionOfStateText: 'p:has-text("قسمة التركة")',
    orderNumText: 'p:has-text("رقم الطلب")',
    applicationSubmissionDateText: 'p:has-text("تاريخ تقديم طلب")',
    applicationSubmissionFormatText: 'p:has-text("طريقة تقديم الطلب")',
    applicantText: 'p:has-text("مقدم الطلب")',
    ordersStatusText: 'p:has-text("حالة الطلب")'
};