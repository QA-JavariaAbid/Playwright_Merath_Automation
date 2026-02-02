import { Page, Locator } from "playwright";
import { expect, APIRequestContext, request } from "@playwright/test";
import { generalLocatorsConstants } from "../../constants/locatorData/generalLocator.text";
import { credentials } from "../../constants/credentails"
import * as fs from 'fs';

interface ProcessedHeir {
    name: string;
    response: string;
}

interface RemainingHeir {
    name: string;
    response: string;
}
export default class DivisionEstatePage {
    private readonly page: Page;
    public readonly viewHeirResponses: Locator;
    public heirPortfolioMap: Map<string, string> = credentials.heirPortfolioMap; // Initialize from credentials.ts

    constructor(page: Page) {
        this.page = page;
        this.viewHeirResponses = page.locator("//button[@aria-label='عرض الاستجابات']");
        this.heirPortfolioMap = new Map<string, string>(); // Initialize property
    }


    async startInvestmentDivision() {
        const startDivisionButton = await this.page.locator(generalLocatorsConstants.startDivisionButton).last()
        await startDivisionButton.waitFor({ state: 'visible', timeout: 3000 });
        if (await startDivisionButton.isVisible()) {
            await startDivisionButton.click();
            console.log("Clicked on start division button");
        } else {
            console.log("Start division button is not visible");
            throw new Error("Start division button is not visible, test failed.");
        }
    }

    async approveDivision() {
        const transferOfInvestmentAssets = await this.page.locator(generalLocatorsConstants.transferOfInvestmentAssets);
        const classAttribute = await transferOfInvestmentAssets.getAttribute('class');
        if (classAttribute?.includes('bg-new-green-5')) {
            console.log("Transfer of Investment Assets button is selected");
            await this.page.locator(generalLocatorsConstants.investmentDivisionCheckbox).waitFor({ state: 'visible', timeout: 2000 });
            await this.page.locator(generalLocatorsConstants.investmentDivisionCheckbox).click();
            console.log("Checked the investment division checkbox");

            // Ensure the approve division button is visible and click it
            await this.page.locator(generalLocatorsConstants.approvalofInvestmentDivisionButton).isVisible();
            await this.page.locator(generalLocatorsConstants.approvalofInvestmentDivisionButton).click();
            console.log("Clicked on approve division button");

            // // Input OTP (6 digits)
            // const pinInputs = this.page.locator('input.p-inputtext.p-component.p-inputotp-input[data-pc-name="input"][data-pc-section="root"]');
            // await expect(pinInputs).toHaveCount(6);
            // const pin = '123456';
            // // Iterate through each digit and input it into the respective field
            // for (let i = 0; i < 6; i++) {
            //     await pinInputs.nth(i).fill(pin[i]);
            // }
            // console.log('Successfully entered the 6-digit PIN');

            // await expect(this.page.locator(generalLocatorsConstants.clickVerifyOTP)).toBeVisible();
            // await this.page.locator(generalLocatorsConstants.clickVerifyOTP).click();
            // await this.page.waitForTimeout(3000);

            // Click View Heir Responses Information
            await expect(this.viewHeirResponses).toBeVisible();
            await this.viewHeirResponses.click();
            await this.page.waitForTimeout(1500);

        } else {
            console.log("The element does not have the class 'bg-new-green-5'");
        }
    }

    async clearCookiesAndCache(page: Page): Promise<void> {
        // Clear Cache and Cookies
        const context = page.context();
        await context.clearCookies();
        console.log('Cookies cleared.');
        await context.clearPermissions(); // Clears granted permissions
        console.log('Cache and permissions cleared.');
        console.log('All storage, cache, and cookies cleared after logout.');
    }

    async goToInvestmentDivision(page: Page): Promise<void> {
        const inheritanceId = credentials.InheritanceDetails.inheritanceId;

        // Open URL
        await page.goto(`https://merathdcstg.moj.gov.sa/investment-division/${inheritanceId}`);
        // Wait for the page to load
        await page.waitForTimeout(3000);
    }

    async heirApproval(page: Page, requestNumber: string): Promise<void> {
        // Open URL
        await this.goToInvestmentDivision(page);
        // Approve Division
        await this.approveDivision();
        // await this.clearCookiesAndCache(page);
        console.log(`Heir approved the investment division for request number: ${requestNumber}`);
    }

    async portfolioSelection(page: Page): Promise<void> {
        // Open URL
        await this.goToInvestmentDivision(page);

        // Navigate to Accounts tab
        await this.page.locator(generalLocatorsConstants.investmentAccounts).waitFor({ state: "visible", timeout: 2000 });
        await this.page.locator(generalLocatorsConstants.investmentAccounts).click();
        console.log("Clicked on المحاٝظ - الحسابات tab");

        // Clicks on بدء عملية الاختيار button
        await this.page.locator(generalLocatorsConstants.startSelectionProcess).waitFor({ state: "visible", timeout: 2000 });
        await this.page.locator(generalLocatorsConstants.startSelectionProcess).click();
        console.log("Clicked on بدء عملية الاختيار button");

        // Clicks on اختيار المحفظة button
        await this.page.locator(generalLocatorsConstants.walletSelection).waitFor({ state: "visible", timeout: 2000 });
        await this.page.locator(generalLocatorsConstants.walletSelection).click();
        console.log("Clicked on اختيار المحفظة button");

        await this.page.locator("//div[@class='w-full mb-6']//li[1]").waitFor({ state: "visible", timeout: 2000 }); //portfolio list
        await this.page.locator("//ul[1]/li[1]/div[1]/div[2]").click(); //portfolio radio button

        const portfolioNumber = await this.page.locator("//ul[1]/li[1]/div[1]/div[1]/div[1]/p[2]").textContent();
        const heirName = await this.page.locator("div[class='text-[0.75rem] font-bold px-[12px] text-new-primary-80 border-l border-[#B2B2B2]']").textContent();

        // Store heirName and portfolioNumber as a key-value pair in a Map
        const trimmedHeirName = heirName?.trim() || '';
        const trimmedPortfolioNumber = portfolioNumber?.trim() || '';
        if (this.heirPortfolioMap.has(trimmedHeirName)) {
            // Update the value if key exists
            this.heirPortfolioMap.set(trimmedHeirName, trimmedPortfolioNumber);
        } else {
            // Add new key-value pair
            this.heirPortfolioMap.set(trimmedHeirName, trimmedPortfolioNumber);
        }

        console.log("Heir selected the portfolio");
        console.log(`Heir Name: ${trimmedHeirName}, Portfolio Number: ${trimmedPortfolioNumber}`);
        // return this.heirPortfolioMap;
    }

    async goToDistributionStatus(page: Page): Promise<void> {
        await this.page.locator(generalLocatorsConstants.distributionStatus).waitFor({ state: "visible", timeout: 2000 });
        await this.page.locator(generalLocatorsConstants.distributionStatus).click();
    }

    async remainingHeirs(page: Page): Promise<RemainingHeir[]> {
        const processedHeirs: ProcessedHeir[] = [];
        const remainingHeirs: RemainingHeir[] = [];

        // Wait for the processed heirs section to be visible
        await page.locator("div[class='tab-title h-[70px] gap-2 cursor-pointer p-4 active-tab']").waitFor({ state: 'visible', timeout: 3000 });
        const heirsSection = await this.page.locator("//tbody//tr");
        const heirCount = await heirsSection.count();
        await page.waitForTimeout(1500);

        console.log(`Number of heirs found: ${heirCount}`);
        if (heirCount === 0) {
            console.log("No heirs found.");
            return [];
        }
        // Iterate through each heir and extract their details
        for (let i = 0; i < heirCount; i++) {
            // const heirRow = heirsSection.nth(i);
            const name = await this.page.locator('tbody td:nth-child(2)').nth(i).textContent();
            console.log(`Name of Heir ${i + 1}: ${name}`);
            const response = await this.page.locator('tbody td:nth-child(3) > div:nth-child(1) > div:nth-child(1) > p:nth-child(2)').nth(i).textContent();
            console.log(`Response of Heir ${i + 1}: ${response}`);

            if (response?.trim() === "موافق") {
                processedHeirs.push({ name: name?.trim() || '', response: response?.trim() || '' });
                console.log(`Heir ${i + 1}: ${name} has approved the investment division.`);
            }
            else {
                // Save remaining heirs
                remainingHeirs.push({ name: name?.trim() || '', response: response?.trim() || '' });
                fs.writeFileSync('remainingHeirs.json', JSON.stringify(remainingHeirs, null, 2), 'utf-8');
                // You may want to collect these in an array outside the loop if needed
                console.log(`Heir ${i + 1}: ${name} has not approved the investment division.`);
            }
        }

        return remainingHeirs;
    }

    async processedHeirs(page: Page): Promise<ProcessedHeir[]> {
        const remainingHeirs = await this.remainingHeirs(page);
        // Assume remainingHeirs is maintained at class level or passed in; here, we initialize or retrieve it
        let processedHeirs: ProcessedHeir[] = (this as any).processedHeirs || [];

        for (const heir of remainingHeirs) {
            const alreadyExists = processedHeirs.some(
                h => h.name === heir.name && h.response === heir.response
            );
            if (!alreadyExists) {
                processedHeirs.push({ name: heir.name, response: heir.response });
                console.log(`Added heir ${heir.name} with response ${heir.response} to processedHeirs.`);
            } else {
                console.log(`Heir ${heir.name} with response ${heir.response} already exists in processedHeirs.`);
            }
        }

        // Optionally, store processedHeirs back if needed
        (this as any).processedHeirs = processedHeirs;

        return processedHeirs;
    }

    // // Division Initiation - Celery Task 
    // async initiateEstateDivision() {
    //     const apiContext = await request.newContext()

    //     // Request headers
    //     const headers = {
    //         'source-key': '9223d30d-41a9-4d15-a02b-5506441e8d03',
    //         'Cookie': 'MOJi=1124246026.6007.0000',
    //     };

    //     // Form data
    //     const formData = {
    //         task_name: 'project.apps.inheritance.estates_list.tasks.initiate_estate_division',
    //     }

    //     // Make the POST request using the API request context
    //     const response = await apiContext.post('https://merathdcstgadmin.moj.gov.sa/api/tasks/', {
    //         headers: headers,
    //         form: formData,
    //     });

    //     // Validate the response
    //     if (response.ok()) {
    //         console.log('Estate division task initiated successfully.');
    //     } else {
    //         console.error('Failed to initiate estate division task.', await response.text());
    //     }
    // }

    // async showInvestmentDivision() {
    //     let showDivisionButton = await this.page.locator(locators.showDivisionButton);
    //     let startDivisionButton = await this.page.locator(locators.startDivisionButton).last();
    //     await showDivisionButton.nth(1).waitFor({ state: 'visible', timeout: 3000 });
    //     if (await showDivisionButton.nth(1).isVisible()) {
    //         await showDivisionButton.nth(1).click();
    //         console.log("Clicked on show division button");
    //     }
    //     else {
    //         if (await this.page.locator("//h1[contains(text(),'لا يوجد أصول للتركة قابلة للقسمة حاليًا')]").isVisible()) {
    //             console.log("Division is not started yet!!!");
    //             await this.initiateEstateDivision();
    //         }
    //         else if (await startDivisionButton.isVisible()) {
    //             await startDivisionButton.click();
    //             console.log("Clicked on start division button");
    //         }
    //         else {
    //             startDivisionButton = await this.page.locator(locators.startDivisionButton).first();
    //             if (await startDivisionButton.isVisible()) {
    //                 await startDivisionButton.click();
    //                 console.log("Clicked on start division button");
    //             }
    //             else {
    //                 await showDivisionButton.first().click();
    //                 console.log("Clicked on show division button");
    //             }
    //             // console.log("Start division button is not visible");
    //         }
    //     }
    // }


}






