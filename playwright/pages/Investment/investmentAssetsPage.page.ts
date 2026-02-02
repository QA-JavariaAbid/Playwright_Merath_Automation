import { Page, Locator} from "playwright";
import { credentials } from "../../constants/credentails";


export default class InvestmentAssetsPage{
    private readonly page: Page;

    constructor(page: Page) {
        this.page = page;
    }

    async navigateToAssets() {
        const inheritanceId = credentials.InheritanceDetails.inheritanceId;
        await this.page.goto(`https://merathdcstg.moj.gov.sa/my-orders/inheritance/Investment%20assets/${inheritanceId}`);
        await this.page.waitForTimeout(2000);
    }

    async saveResponse() {
        const inheritanceId = credentials.InheritanceDetails.inheritanceId;
        const apiUrl = `https://merathdcstgadmin.moj.gov.sa/api/v1/request/inheritance/Investment%20assets/${inheritanceId}?division_eligible_deeds_only=false`;
        const responseObj = await this.page.request.get(apiUrl);
        const responseBody = await responseObj.json();

        // Find "portfolio_number" where category is "asset"
        let portfolioNumber = "";
        if (Array.isArray(responseBody?.data)) {
            const asset = responseBody.data.find((item: any) => item.category === "asset");
            if (asset && asset.portfolio_number) {
            portfolioNumber = asset.portfolio_number.trim();
            }
        }

        // Store in credentials file
        credentials.DeceasedPortfolio.number = portfolioNumber;
    }
    async goBackToEstateInventoryPage() {
        await this.page.goBack();
    }

}