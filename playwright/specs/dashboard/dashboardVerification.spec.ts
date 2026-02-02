import { test, expect } from '@playwright/test';
import { Page } from 'playwright';
import LandingPage from '../../pages/landingPage.page';
import NafithLoginPage from '../../pages/utils/nafithLogin.page';
import HomePage from '../../pages/homepage/homePage.page';
import { credentials } from '../../constants/credentails';

test.describe('Dashboard Verification Tests', () => {
    
    test('Login with Najiz user and verify dashboard welcome text', async ({ page }: { page: Page }) => {
        console.log('Starting test: Login with Najiz user and verify dashboard welcome text');
        
        // Initialize page objects
        const landingPage = new LandingPage(page);
        const nafithLoginPage = new NafithLoginPage(page);
        const homePage = new HomePage(page);

        // Navigate to landing page
        console.log('Opening landing page');
        await landingPage.open();
        
        // Start login process
        console.log('Clicking login button on landing page');
        await landingPage.clickLoginbuttonLandingPage();
        
        // Click Nafith login
        console.log('Clicking Nafith login button');
        await nafithLoginPage.clickNafathLoginButton();
        
        // Login with Najiz user credentials
        console.log(`Logging in with Najiz user: ${credentials.Najiz01.username}`);
        await nafithLoginPage.loginWithCredentials(
            credentials.Najiz01.username, 
            credentials.Najiz01.password
        );
        
        // Verify successful login by checking homepage
        console.log('Verifying successful login');
        await homePage.verifyHomepageAfterLogin();
        
        // Navigate to dashboard
        console.log('Opening dashboard page');
        await homePage.openDashboardPage();
        
        // Wait for dashboard to load
        await page.waitForLoadState('networkidle');
        await page.waitForTimeout(3000);
        
        // Verify the specific Arabic text on dashboard
        console.log('Verifying dashboard welcome text');
        const welcomeText = 'يمكنك البدء في خدمتنا تقسيم تركة الآن';
        
        // Look for the text using different possible selectors
        const textLocator = page.locator(`text="${welcomeText}"`);
        
        // Assert that the welcome text is visible
        await expect(textLocator).toBeVisible({ timeout: 10000 });
        console.log('Dashboard welcome text verified successfully');
        
        // Additional verification - check if we're on the dashboard page
        await expect(page).toHaveURL(/.*dashboard.*/, { timeout: 10000 });
        console.log('Dashboard URL verified');
        
        await page.close();
    });
});
