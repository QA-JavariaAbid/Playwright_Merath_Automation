import { Page } from 'playwright';

export default class LandingPage {

    private readonly page: Page;

    // Landing Page Proceed Selector 
   public readonly landingpageproceed = 'button:has-text("تسجيل الدخول")';
//    public readonly landingpageproceed = 'div[data-w-id="fc8d61d5-af61-ed2b-0868-804123478b84"]';


    constructor(page: Page) {
        this.page = page;
    }

    async open() {
      
        await this.page.goto(process.env.TRKT_QA_FE_URL!); //Non-null assertion operator (if you're certain the variable is always set)
        // await this.page.goto("https://merathdcstg.moj.gov.sa/");
    }

    async clickLoginbuttonLandingPage() {

        // Wait for the landing page to load & click the proceed button
        await this.page.locator(this.landingpageproceed).click();

    }

}
