import { Page, expect, Locator } from '@playwright/test';
import { heirLocatorsConstants } from '../../constants/locatorData/heirRequestLocator.text';
import { requestDetailsLocators } from '../../constants/locatorData/requestDetailslocator.text';
import { General } from '../../pages/utils/general.ts';
import { documentvalidation } from '../../constants/testData/documentvalidation.text.ts';
import fs from 'fs';
import path from 'path';

// Centralized selectors for maintainability
const SELECTORS = {
  electronicServicesTab: 'a[href="/online-services"]',
  myOrdersLink: 'a[href="/my-orders"]',
  myOrdersHeader: 'div.font-medium.text-sm.whitespace-nowrap:has-text("طلباتي")',
  requestNumberInput: '//input[@placeholder="رقم الوثيقة"]',
  socialIdInput: 'input[placeholder="رقم هوية الوارث"]',
  estateCertificateTab: '//div[@class="text-lg font-bold text-new-neutral-shades-secondary-dark"]',
  certificateVersion: 'p:has-text("رقم النسخة") + p',
  documentStatus: 'p:has-text("حالة الوثيقة") + div p',
  heirsReviewRows: 'div.border.border-new-primary-20.mb-\\[18px\\]',
  downloadCertificateButton: 'button[aria-label="تحميل وثيقة حصر التركة الكاملة"]',
  checkAgainButton: 'button[aria-label="تحقق من جديد"]',
  estateDivisionTab: 'div.text-lg.font-bold.text-new-neutral-shades-secondary-dark:has-text("قسمة التركة")',
  estateDivisionRows: 'div.p-accordion-content div.border.border-gray-300',
  cashAssetsCount: 'h1:text-is("عدد الحسابات") + h1 span',
  investmentAssetsCount: 'h1:text-is("عدد الموجودات") + h1 span',
  certificateEstateRows: 'div.border.border-new-primary-20.mb-\\[18px\\]',
  certificateCashAssetsCount: 'div.border.border-new-primary-20.mb-\\[18px\\]:has-text("الأموال النقدية") h1:text-is("عدد الاصول") + p',
  certificateInvestmentAssetsCount: 'div.border.border-new-primary-20.mb-\\[18px\\]:has-text("الموجودات الاستثمارية") h1:text-is("عدد الاصول") + p',
  heirServiceDetails: `//div[text()="${heirLocatorsConstants.heirApplicationTitle}"]//ancestor::div[@class="p-card-content"]//div[text()="${heirLocatorsConstants.serviceDetails}"]`,
  certificateValidationPage: `//div[text()="${heirLocatorsConstants.documentverificationTitle}"]//ancestor::div[@class="p-card-content"]//div[text()="${heirLocatorsConstants.documentverificationDetails}"]`,
};

export default class ElectronicServices {
  private readonly page: Page;
  private readonly general: General;

  constructor(page: Page) {
    this.page = page;
    this.general = new General(page);
  }

  // Navigate to Electronic Services main page
  async openElectronicServicesPage() {
    await this.page.locator(SELECTORS.electronicServicesTab).click();
    console.log('Navigated to Electronic Services page');
  }

  // Open the Heir Service Details section
  async openHeirServiceDetails() {
    await this.page
      .locator(SELECTORS.heirServiceDetails)
      .waitFor({ state: 'attached' });
    await this.page.locator(SELECTORS.heirServiceDetails).click();
    console.log('Opened Heir Service Details section');
  }

  // Open the Certificate Validation section
  async openCertificateValidationPage() {
    await this.page.locator(SELECTORS.certificateValidationPage).click();
    console.log('Opened Certificate Validation page');
  }

  // Open the Estate Certificate tab
  async openEstateCertificateTab() {
    await this.page.locator(SELECTORS.estateCertificateTab).click();
    console.log('Opened Estate Certificate tab');
  }

  // Fill request number input
  async fillRequestNumber(number: string) {
    await this.page.locator(SELECTORS.requestNumberInput).clear();
    await this.page.locator(SELECTORS.requestNumberInput).fill(number);
    console.log(`Filled request number: ${number}`);
  }

  // Fill social ID input
  async fillSocialId(number: string) {
    await this.page.locator(SELECTORS.socialIdInput).clear();
    await this.page.locator(SELECTORS.socialIdInput).fill(number);
    await this.page.mouse.click(0, 0);
    console.log(`Filled social ID: ${number}`);
  }

  // Click the "Check" button to validate certificate
  async clickCheckButton() {
    await this.page.locator(SELECTORS.checkAgainButton).click();
    console.log('Clicked Check button');
  }

  // Download the certificate and log the path
  async downloadCertificate() {
    const [download] = await Promise.all([
      this.page.waitForEvent('download'),
      this.page.locator(SELECTORS.downloadCertificateButton).click(),
    ]);
    const filePath = await download.path();
    console.log(`Certificate downloaded to: ${filePath}`);
  }

  // Get document status text
  async getDocumentStatus(): Promise<string> {
    const locator = this.page.locator(SELECTORS.documentStatus);
    await expect(locator).toBeVisible();
    const text = await locator.textContent();
    console.log(`Document status: ${text?.trim()}`);
    return text ? text.trim() : '';
  }

  // Get certificate version text
  async getCertificateVersion(): Promise<string> {
    const locator = this.page.locator(SELECTORS.certificateVersion);
    await expect(locator).toBeVisible();
    const text = await locator.textContent();
    console.log(`Certificate version: ${text?.trim()}`);
    return text ? text.trim() : '';
  }

  // Click "Check Again" and verify rows are cleared
  async checkAgainAndVerifyRowsCleared() {
    await this.page.locator(SELECTORS.checkAgainButton).click();
    await expect(this.page.locator(SELECTORS.heirsReviewRows)).toHaveCount(0);
    console.log('Checked again and verified rows are cleared');
  }

/** Returns the count of heirs review rows. */
public async getHeirsReviewRowsCount(): Promise<number> {
  return await this.page.locator(SELECTORS.heirsReviewRows).count();
}

// Verify heirs review table data for multiple heirs
async verifyHeirsReviewRowsData(
    expected: {
      id: string;
      idType: string;
      nationality?: string;
      gender?: string;
      relation?: string;
    }[],
    logValues: boolean = false,
  ) {
    const rows = this.page.locator(SELECTORS.heirsReviewRows);
    await expect(rows).toHaveCount(expected.length);
    for (let i = 0; i < expected.length; i++) {
      const row = rows.nth(i);
      await expect(row.locator(`p:text-is("${expected[i].idType}")`)).toBeVisible();
      await expect(row.locator(`p:text-is("${expected[i].id}")`)).toBeVisible();
      if (expected[i].nationality) {
        await expect(row.locator(`p:text-is("${expected[i].nationality}")`)).toBeVisible();
      }
      if (expected[i].gender) {
        await expect(row.locator(`p:text-is("${expected[i].gender}")`)).toBeVisible();
      }
      if (expected[i].relation) {
        await expect(row.locator(`p:text-is("${expected[i].relation}")`)).toBeVisible();
      }
      if (logValues) {
        console.log(
          `Row ${i + 1} validated -> ` +
            `ID Type: ${expected[i].idType}, ` +
            `ID: ${expected[i].id}` +
            `${expected[i].nationality ? ', Nationality: ' + expected[i].nationality : ''}` +
            `${expected[i].gender ? ', Gender: ' + expected[i].gender : ''}` +
            `${expected[i].relation ? ', Relation: ' + expected[i].relation : ''}`,
        );
      }
    }
  }

  // Get count of estate rows in certificate
  async getCertificateEstateRowCount(): Promise<number> {
    const rows = this.page.locator(SELECTORS.certificateEstateRows);
    try {
      await rows.first().waitFor({ state: 'visible', timeout: 10000 });
    } catch {
      return 0;
    }
    const count = await rows.count();
    console.log(`Certificate estate row count: ${count}`);
    return count;
  }

  // Get count of cash assets in certificate
  async getCertificateCashAssetsCount(): Promise<number> {
    return this.getIntFromLocator(SELECTORS.certificateCashAssetsCount, 0);
  }

  // Get count of investment assets in certificate
  async getCertificateInvestmentAssetsCount(): Promise<number> {
    return this.getIntFromLocator(SELECTORS.certificateInvestmentAssetsCount, 0);
  }

  // Open "My Orders" page
  async openMyOrdersPage(): Promise<void> {
    await this.page.locator(SELECTORS.myOrdersLink).click();
    await expect(this.page.locator(SELECTORS.myOrdersHeader)).toBeVisible();
    console.log('Opened My Orders page');
  }

  // Search for a request and open its details
  async searchRequestAndOpen(number: string): Promise<void> {
    await expect(this.page.locator(requestDetailsLocators.searchRequest)).toBeVisible();
    await this.page.waitForTimeout(5000);
    await this.page.locator(requestDetailsLocators.searchRequest).fill(number);
    await this.page.waitForTimeout(5000);
    await expect(this.page.locator(requestDetailsLocators.viewDetailsButton)).toBeVisible();
    await this.page.locator(requestDetailsLocators.viewDetailsButton).click();
    console.log(`Searched and opened request: ${number}`);
  }

  // Open Estate Division tab
  async openEstateDivisionTab(): Promise<void> {
    await this.page.locator(SELECTORS.estateDivisionTab).click();
    console.log('Opened Estate Division tab');
  }

  // Get estate division data and save to file
  async getEstateDivisionData(): Promise<void> {
    const rows = this.page.locator(SELECTORS.estateDivisionRows);
    let rowCount = 0;
    try {
      await rows.first().waitFor({ state: 'visible', timeout: 5000 });
      rowCount = await rows.count();
    } catch {
      rowCount = 0;
    }

    let data;
    if (rowCount === 0) {
      data = {
        rowCount: 0,
        status: 'غير سارية',
        assetCounts: { cash: 0, investment: 0 },
      };
    } else {
      const [cash, investment] = await Promise.all([
        this.getIntFromLocator(SELECTORS.cashAssetsCount, 0),
        this.getIntFromLocator(SELECTORS.investmentAssetsCount, 0),
      ]);
      data = {
        rowCount,
        status: 'سارية',
        assetCounts: { cash, investment },
      };
    }
    fs.writeFileSync(path.resolve('estateDivisionRows.json'), JSON.stringify(data, null, 2));
    console.log('Estate division data saved:', data);
  }

  // Get integer value from locator
  private async getIntFromLocator(selector: string, fallback = 0): Promise<number> {
    const loc = this.page.locator(selector).first();
    const count = await loc.count();
    if (count === 0) return fallback;
    const text = await loc.textContent({ timeout: 1000 }).catch(() => null);
    const n = parseInt(text ?? '0', 10);
    return Number.isFinite(n) ? n : fallback;
  }
}
