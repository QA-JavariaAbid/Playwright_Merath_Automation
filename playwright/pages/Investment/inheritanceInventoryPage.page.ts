import { Page } from '@playwright/test';
import { generalLocatorsConstants } from "../../constants/locatorData/generalLocator.text";
import fs from 'fs';
import { credentials } from '../../constants/credentails'; // Make sure the path is correct

interface Heir {
    name: string;
    id: string;
    relation: string;
}

export default class InheritanceInventoryPage {
    private readonly page: Page;

    constructor(page: Page) {
        this.page = page;
    }

    async saveHeirsInformation(page: Page): Promise<Heir[]> {
        const heirs: Heir[] = [];
        // Locate heir containers
        await page.waitForTimeout(1500);
        const heirContainers = page.locator("//body/div/div/div/div/div[@aria-busy='false']/div/div/div/div/div[4]/div[2]/div");
        const heirCount = await heirContainers.count();
        await page.waitForTimeout(1500);

        console.log(`Number of heirs found: ${heirCount}`);
        if (heirCount === 0) {
            console.log("No heirs found.");
            return [];
        }
        // Iterate through each heir and extract their details
        for (let i = 0; i < heirCount; i++) {
            const heirContainer = heirContainers.nth(i);

            const name = await heirContainer.locator('h1.text-black.font-bold').textContent();
            const id = await heirContainer.locator('p:text("رقم الهوية") + div p.font-bold.text-sm.text-new-neutral-shades-primary').textContent();
            const relation = await heirContainer.locator('p:text("صلة القرابة") + div p.font-bold.text-sm.text-new-neutral-shades-primary').textContent();

            if (name && id && relation) {
                credentials.Heirs.push({ name: name.trim(), id: id.trim(), relation: relation.trim() });
                heirs.push({ name: name.trim(), id: id.trim(), relation: relation.trim() });
            }

            // Store the heirs information in the credentials object
            if (heirs.length > 0) {
                console.log("Heirs Information: ", heirs);
                // You can store this in a JSON file or database as needed
            } else {
                console.log("No heirs information found.");
            }

            // Write the data to Heirs.json
            fs.writeFileSync('Heirs.json', JSON.stringify(heirs, null, 2));
            // Also write the data to data.json
            fs.writeFileSync('data.json', JSON.stringify(heirs, null, 2));
            console.log(':white_check_mark: All data saved to Heirs.json and data.json');
        }
        return heirs;
    }
}