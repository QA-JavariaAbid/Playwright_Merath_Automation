import { Locator, Page } from 'playwright';
import { expect } from "@playwright/test";
import * as fs from 'node:fs';
import { credentials } from '../../constants/credentails';
import LandingPage from '../landingPage.page';
import NafithLoginPage from "../../pages/utils/nafithLogin.page";
import HomePage from "../../pages/homepage/homePage.page";
import DivisionEstatePage from "../../pages/Investment/DivisionEstatePage.page";


export class General {
    private readonly page: Page;

    constructor(page: Page) {
        this.page = page;
    }
    async verifySelectorVisibilityAndTextContent(selector: string, textContent: string) {
        const locator = await this.getLocator(selector);
        await this.verifyLocatorVisibilityAndTextContent(locator, textContent);
    }
    async verifySelectorVisibilityAndContainTextContent(selector: string, textContent: string) {
        const locator = await this.getLocator(selector);
        await this.verifyLocatorVisibilityAndContainTextContent(locator, textContent);
    }
    async verifySelectorVisibilityAndValue(selector: string, value: string) {
        const locator = await this.getLocator(selector);
        await this.verifyLocatorVisibilityAndValue(locator, value);
    }
    async verifySelectorVisibility(selector: string,) {
        const locator = await this.getLocator(selector);
        await this.verifyLocatorVisibility(locator);
    }
    async verifySelectorVisibilityAndAttributeValue(selector: string, attribute: string, value: string) {
        const locator = await this.getLocator(selector);
        await this.verifyLocatorVisibilityAndAttributeValue(locator, attribute, value);
    }
    async verifySelectorVisibilityAndClass(selector: string, className: RegExp) {
        const locator = await this.getLocator(selector);
        await this.verifyLocatorVisibilityAndClass(locator, className);
    }
    async verifySelectorVisibilityAndNotHaveClass(selector: string, className: RegExp) {
        const locator = await this.getLocator(selector);
        await this.verifyLocatorVisibilityAndNotHaveClass(locator, className);
    }
    async verifySelectorVisibilityAndAttributeContainValue(selector: string, attribute: string, value: RegExp) {
        const locator = await this.getLocator(selector);
        await this.verifyLocatorVisibilityAndAttributeContainValue(locator, attribute, value);
    }
    async verifyLocatorVisibilityAndTextContent(locator: Locator, textContent: string) {
        await expect(locator).toBeVisible();
        await expect(locator).toHaveText(textContent);
    }
    async verifyLocatorVisibilityAndContainTextContent(locator: Locator, textContent: string) {
        await expect(locator).toBeVisible();
        await expect(locator).toContainText(textContent);
    }
    async verifyLocatorVisibilityAndValue(locator: Locator, value: string) {
        await expect(locator).toBeVisible();
        await expect(locator).toHaveValue(value);
    }
    async verifyLocatorVisibility(locator: Locator) {
        await expect(locator).toBeVisible();
    }
    async verifyLocatorNotVisible(locator: Locator) {
        await expect(locator).not.toBeVisible();
    }
    async verifyLocatorVisibilityAndAttributeValue(locator: Locator, attribute: string, value: string) {
        await expect(locator).toBeVisible();
        await expect(locator).toHaveAttribute(attribute, value);
    }
    async verifyLocatorVisibilityAndClass(locator: Locator, className: RegExp) {
        await expect(locator).toBeVisible();
        await expect(locator).toHaveClass(className);
    }
    async verifyLocatorVisibilityAndNotHaveClass(locator: Locator, className: RegExp) {
        await expect(locator).toBeVisible();
        await expect(locator).not.toHaveClass(className);
    }
    async verifyLocatorVisibilityAndAttributeContainValue(locator: Locator, attribute: string, value: RegExp) {
        await expect(locator).toBeVisible();
        await expect(locator).toHaveAttribute(attribute, value);
    }
    async verifyLocatorIsDisabled(selector: string) {
        const locator = await this.getLocator(selector)
        await expect(locator).toBeDisabled()
    }
    async getLocator(selector: string) {
        return await this.page.locator(selector);
    }
    createFileStream(filePath: string) {
        return fs.createReadStream(filePath);
    }
    async getAccessToken() {
        const contextCookies = await this.page.context().cookies();

        var accessTokenObj = contextCookies.find(obj => {
            return obj.name === "access_token"
        });

        var accessToken = accessTokenObj ? accessTokenObj["value"] : '';

        return accessToken;
    }
    async clickOnDropDown(dataCy: string) {
        let dropDownSelector: string = `div[data-cy="${dataCy}"] span.p-inputtext`;
        await this.page.locator(dropDownSelector).click();
    }
    async chooseDropDownOptionHasText(optionText: string) {
        let optionSelector: string = `ul li:text('${optionText}')`;
        await this.page.locator(optionSelector).click();
    }
    async verifyDropDownSelectedValue(dataCy: string, selectedValue: string) {
        let dropDownSelector: string = `div[data-cy="${dataCy}"] span.p-inputtext`;
        await this.verifySelectorVisibilityAndContainTextContent(dropDownSelector, selectedValue);
    }
    convertfileToBase64String(filePath: string, prefix: string) {
        const base64File = fs.readFileSync(filePath, { encoding: 'base64' });
        return prefix + base64File;
    }
    getUniqueId() {
        const dateString = Date.now().toString(36);
        const randomness = Math.random().toString(36).substring(2);
        return dateString + randomness;
    }
    async getClipboardText() {
        const text = await this.page.evaluate<string>("navigator.clipboard.readText()");
        return text;
    }
    async getElementTextWithoutCommas(selector: string) {
        let text = await this.page.locator(selector).textContent() ?? '';
        text = text.split(",").join("");
        return text;
    }


    getGenderByID(id: string) {
        if (id == '1')
            return 'ذكر'
        else if (id == '2')
            return 'أنثى'
        else
            return 'undefined gender'
    }

    getTypeId(type: string) {
        const typeMap: { [key: string]: number } = {
            'هوية وطنية': 1,
            'إقامة': 2,
        };

        return typeMap[type]
    }

    async getCookieValue(cookieName: String) {
        const cookies = await this.page.context().cookies();
        const cookie = cookies.find(cookie => cookie.name === cookieName);

        if (cookie) {
            return cookie.value; // Return the value of the found cookie
        } else {
            console.error(`Cookie '${cookieName}' not found in cookies.`);
            return null; // Return null if the cookie is not found
        }
    }

    getTodayHijriDate() {
        const hijriDateParts = new Intl.DateTimeFormat('en-TN-u-ca-islamic', {
            day: '2-digit',
            month: '2-digit',
            year: 'numeric',
        }).formatToParts(new Date());

        // Extract year, month, and day
        const year = hijriDateParts.find(part => part.type === 'year')?.value;
        const month = hijriDateParts.find(part => part.type === 'month')?.value;
        const day = hijriDateParts.find(part => part.type === 'day')?.value;

        // Combine into the desired format
        const hijriDate = `${year}/${month}/${day}`;

        return hijriDate
    }

    // async reLoginOfHeirs(page: Page, heirs) {
    //     // Import page objects at the top of the file or here as needed
    //     // Example (adjust the import paths as necessary):

    //     const landingPage = new LandingPage(page);
    //     const nafithLoginPage = new NafithLoginPage(page);
    //     const homePage = new HomePage(page);
    //     const divisionPage = new DivisionEstatePage(page);

    //     const normalizeArabic = (str = "") =>
    //         str.replace(/\s+/g, "").trim();
    //     if (Array.isArray(heirs) && heirs.length > 0) {
    //         for (const heir of heirs) {
    //             const matchingHeir = Object.values(credentials).find((cred: any) =>
    //                 normalizeArabic(cred?.name) === normalizeArabic(heir.name)
    //             );

    //             console.log("Heir Name:", heir.name);
    //             console.log("Matching Heir: ", matchingHeir);
    //             if (matchingHeir) {
    //                 const username = (matchingHeir as any).username,
    //                     password = (matchingHeir as any).password;

    //                 // Login as the heir
    //                 await landingPage.open();

    //                 await landingPage.clickLoginbuttonLandingPage();
    //                 await expect(page).toHaveTitle("منصة التركات");
    //                 await nafithLoginPage.clickNafathLoginButton();
    //                 await nafithLoginPage.loginWithCredentials(username, password);
    //                 await homePage.verifyHomepageAfterLogin();
    //             } else {
    //                 console.warn(`No matching credentials found for heir: ${heir.name}`);
    //             }
    //         }
    //     } else {
    //         console.warn("No remaining heirs to process.");
    //     }
    // }
}
