import { Page } from 'playwright';
import { General } from '../utils/general';
import { generalLocatorsConstants } from '../../constants/locatorData/generalLocator.text';

import { credentials } from '../../constants/credentails';
import * as readline from 'readline';

export default class NafithLoginPage {

    private readonly page: Page;
    private readonly general: General;

    public readonly nafithLoginButton = '.cursor-pointer .p-4';
    public readonly nafithUsernameField = '#Username';
    public readonly nafithPasswordField = '#Password';
    public readonly nafithSubmitBtn = "//button[@name='btnAuthenticate']";
    public readonly adminUsernameField = '#id_username';
    public readonly adminPasswordField = '#id_password';
    public readonly adminSubmitBtn = '[type="submit"]';

    constructor(page: Page) {
        this.page = page;
        this.general = new General(page);


    }

    async clickNafathLoginButton() {
        await this.page.waitForSelector(generalLocatorsConstants.nafithLoginButton);
        await this.page.locator(generalLocatorsConstants.nafithLoginButton).click();
        
        // await this.general.verifyLocatorVisibility(this.page.locator(this.nafithLoginButton))
        // await this.page.locator(this.nafithLoginButton).click();
    }

    async loginWithCredentials(username: string, password: string) {
        await this.page.locator(this.nafithUsernameField).fill(username);
        await this.page.locator(this.nafithPasswordField).fill(password);
        await this.page.locator(this.nafithSubmitBtn).click();
        await this.page.waitForTimeout(5000);
        await this.page.url() === "https://merathdcstg.moj.gov.sa/dashboard"
        console.log("Successfully logged in")
    }

    async loginWithUserPromptCredential() {
        const rl = readline.createInterface({ input: process.stdin, output: process.stdout });
        const question = (query: string) => new Promise<string>(resolve => rl.question(query, ans => resolve(ans)));

        const useExisting = (await question('Login Via Existing user? (yes/no): ')).trim().toLowerCase();

        let username: string;
        let password: string;
        if (useExisting === 'yes' || useExisting === 'y') {
            username = credentials.Najiz03.username;
            password = credentials.Najiz03.password;
        } else {
            username = await question('Enter username: ');
            password = await question('Enter password: ');
        }

        rl.close();
        await this.loginWithCredentials(username, password);
    }
    
    async loginAsAdminWithCredentials(username: string, password: string) {
        await this.page.locator(this.adminUsernameField).fill(username);
        await this.page.locator(this.adminPasswordField).fill(password);
        await this.page.locator(this.adminSubmitBtn).click();
    }
}