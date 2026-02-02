import { Page, Locator } from "playwright";
import { expect } from "playwright/test";

import { generalLocatorsConstants } from "../../constants/locatorData/generalLocator.text";
import DivisionEstatePage from "../Investment/DivisionEstatePage.page"
import { readJson as Read, updateJson as update, credentials } from "../../constants/credentails";

export default class EstateInventoryPage {
    private readonly page: Page;
    public readonly estateInventoryText: Locator;
    public readonly allInquiryStatus: Locator;



    constructor(page: Page) {
        this.page = page;
        // Estate Inventory Tab Shift
        this.estateInventoryText = page.locator('div.text-lg.font-bold.text-new-neutral-shades-secondary-dark:text("حصر التركة")');
        // All Inquiries Completed Status 
        this.allInquiryStatus = page.locator('div.bg-new-positive-dark-green div.flex p:text("مكتمل")');
    }


    async estateInventoryInquiry() {
        const startInquiryEstateButton = await this.page.locator(generalLocatorsConstants.startInquiryEstateButton);
        // const inquiryEstateInventoryButton = await this.page.locator(locators.inquiryOrderStatus);
        // const orderStatus = await inquiryEstateInventoryButton.textContent();
        // console.log("Order Status: ", orderStatus?.trim());
        // Wait for the inquiry button to be visible and stable
        await startInquiryEstateButton.waitFor({ state: 'visible', timeout: 2000 });
        if (await startInquiryEstateButton.isVisible()) {
            await startInquiryEstateButton.first().click();
            console.log("Clicked on Start Inquiry Estate Button");

            const confirmStartInquiryButton = await this.page.locator("//button[@aria-label='تأكيد']");
            // Wait for the confirm button to be visible and stable
            await confirmStartInquiryButton.waitFor({ state: 'visible', timeout: 2000 });
            if (await confirmStartInquiryButton.isVisible()) {
                await confirmStartInquiryButton.first().click();
                console.log("Clicked on Confirm Start Inquiry Button");
                // await this.page.waitForTimeout(3000); // Wait for 3 seconds to allow processing
            } else {
                console.log("Confirm Start Inquiry Button is not visible");
            }

            // const viewEstateInventoryButton = await this.page.locator(locators.viewEstateInventoryButton);
            // // Wait for the view button to be visible and stable
            // await viewEstateInventoryButton.waitFor({ state: 'visible', timeout: 2000 });
            // if (await viewEstateInventoryButton.isVisible()) {
            //     await viewEstateInventoryButton.first().click();
            //     console.log("Clicked on View Estate Inventory Button");
            // }
            // else {
            //     console.log("View Estate Inventory Button is not visible");
            // } 
        }

        // else if(orderStatus === "مكتمل") {
        //     await this.page.locator(locators.estateDivisionTab).click();
        //     console.log("Clicked on estate division tab");
        //     const divisionPage = new DivisionEstatePage(this.page);
        //     await divisionPage.showInvestmentDivision();

        // }

        // else if(orderStatus === "قيد الانتظار") {

        // } 
    }
    async ExtractInheritance(page: Page): Promise<void> {
        const url = page.url();
        const regex = /\/order\/([a-f0-9\-]+)/; // Regex to match the inheritance ID pattern
        const match = url.match(regex);

        if (match && match[1]) {
            const inheritanceId = match[1]; // Extracted inheritance ID

            // Store the extracted ID in the credentials object
            credentials.InheritanceDetails.inheritanceId = inheritanceId;

            // Stored in Data Json
            update("InheritanceDetails", { inheritanceId });

            // Optionally copy the ID to the clipboard
            await page.evaluate((id) => {
                navigator.clipboard.writeText(id)
                    .then(() => console.log(`Inheritance ID copied to clipboard: ${id}`))
                    .catch(err => console.error('Failed to copy to clipboard:', err));
            }, inheritanceId);

            console.log(`Inheritance ID: ${inheritanceId} has been stored in credentials and copied to clipboard.`);
        } else {
            console.error('Inheritance ID not found in the URL.');
        }
    }

    // Returning to the Merath Portal and using the inherited ID
    async returnToMerathPortal(page: Page): Promise<void> {
        await page.waitForTimeout(5000); // Wait for 5 seconds
        await page.reload();
        const inheritanceId = credentials.InheritanceDetails.inheritanceId;

        if (!inheritanceId) {
            throw new Error('Inheritance ID is not available in credentials.');
        }

        const url = `https://merathdcstg.moj.gov.sa/my-orders/order/${inheritanceId}`;
        console.log(`Navigating to: ${url}`);

        // Open the page in the current tab, and wait until it's fully loaded
        await page.goto(url, { waitUntil: 'load' });

        // Verify page load and ensure tab switch
        console.log(`Returned to Merath portal with Inheritance ID: ${inheritanceId}`);

        // Ensure the tab is active, especially if this page is opened in a new tab
        const allTabs = await page.context().pages(); // Get all open tabs
        const [merathTab, djangoTab] = allTabs;

        // If the Merath portal is not the current tab, bring it to the front
        if (merathTab !== page) {
            await merathTab.bringToFront();
            console.log("Switched back to Merath portal.");
        }

        // Close the Django tab if it was opened in a new tab
        if (djangoTab !== page) {
            await djangoTab.close();
            console.log("Closed the Django tab.");
        }

        // Wait for a longer timeout if necessary to allow for additional actions
        await page.waitForTimeout(5000);  // Adjust this based on your flow

        // Ensure the estateInventoryText is visible and click on it
        await expect(this.estateInventoryText).toBeVisible();
        await this.estateInventoryText.click();
        console.log("Clicked on Estate Inventory Text");

        // Wait for the specific element to appear after page load (adjust selector accordingly)
        await expect(this.allInquiryStatus).toBeVisible();
        await page.waitForTimeout(5000);  // Adjust this based on your flow
    }


}









