// import { Locator, Page } from '@playwright/test';
// import { credentials } from '../constants/credentails';

// export default class DJango {
//     private readonly page: Page;
//     public readonly username: Locator;
//     public readonly password: Locator;
//     public readonly clickLogin: Locator;
//     public readonly searchID: Locator;
//     public readonly inheritanceID: Locator;

//     constructor(page: Page) {
//         this.page = page;

//         this.username = page.locator('label[for="id_username"].required');
//         this.password = page.locator('label[for="id_password"].required');
//         this.clickLogin = page.locator('input[type="submit"][value="Log in"]');
//         this.searchID = page.locator('#select2-0was-container');
//         this.inheritanceID = page.locator('span.select2-selection__rendered[title="inheritance"]');
//     }

//     async openDjango(page: Page) {
//         await page.goto("https://merathdcstgadmin.moj.gov.sa/admin/login/?next=/admin/");
//     }

//     async djangoLogin(page: Page) {
//         const adminCredentials = credentials.Admin;

//         // Fill in the username and password fields
//         await page.fill('label[for="id_username"].required', adminCredentials.username);
//         await page.fill('label[for="id_password"].required', adminCredentials.password);

//         // Click the login button
//         await page.click('input[type="submit"][value="Log in"]');

//         // Wait for the page to fully load
//         await page.waitForLoadState('networkidle');
//     }

//     async openEstateList(page: Page) {
//         await page.goto("https://merathdcstgadmin.moj.gov.sa/admin/estates_list/estateslist/");
//     }

//     async searchEstateList(page: Page, inheritanceID: string) {
//         await page.goto('https://merathdcstgadmin.moj.gov.sa/admin/estates_list/estateslist/');
//         await page.click('span.select2-selection__rendered[title="inheritance"]');
//         await page.fill('span.select2-selection__rendered[title="inheritance"]', inheritanceID);
//     }
// }
