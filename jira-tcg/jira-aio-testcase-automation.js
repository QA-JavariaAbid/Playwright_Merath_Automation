// jira-aio-testcase-automation.js
// MCP Jira-AIO Test Case Automation (JavaScript version)
// 
// This script ALWAYS follows this strict workflow:
// STEP 1: ⚡ FETCH REQUIREMENTS from Jira API (ALWAYS FIRST!)
// STEP 2: 📖 Load comprehensive test cases from AI-generated markdown file at runtime
// STEP 3: 📋 Display loaded test cases for verification
// STEP 4: 🤖 Automate browser interaction to create test cases in Jira AIO
//
// Key Features:
// - Requirements-First Approach: Always fetches requirements before any other operation
// - Dynamic loading: Test cases are read from file at runtime
// - AI-generated: Uses the actual test cases created by AI requirement analysis
// - Flexible: Can work with any generated test case file
// - Maintainable: Updates to test cases don't require code changes

import { chromium } from 'playwright';
import readline from 'readline';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// ---- CONFIG ----
import { fetchJiraTicket, displayTicketInfo } from './jira-utils.js';

const JIRA_TICKET_ID = 'TAT-3490';
const TEST_CASES_FILE = path.join(__dirname, '..', 'testcases', `${JIRA_TICKET_ID}.md`);

function waitForEnter(prompt) {
  const rl = readline.createInterface({ input: process.stdin, output: process.stdout });
  return new Promise(resolve => rl.question(prompt, () => { rl.close(); resolve(); }));
}



function readTestCasesFromFile(filePath) {
  try {
    if (!fs.existsSync(filePath)) {
      console.error(`Test cases file not found: ${filePath}`);
      return [];
    }

    const content = fs.readFileSync(filePath, 'utf8');
    const testCases = [];
    
    // Parse markdown file to extract test case titles
    const lines = content.split('\n');
    
    for (const line of lines) {
      // Look for lines that start with ### TC-xxx: format
      const match = line.match(/^### TC-\d+:\s*(.+)$/);
      if (match) {
        testCases.push(match[1].trim());
      }
    }
    
    console.log(`✅ Successfully loaded ${testCases.length} test cases from: ${path.basename(filePath)}`);
    return testCases;
    
  } catch (error) {
    console.error('Error reading test cases file:', error.message);
    return [];
  }
}

function generateTestCases() {
  // Read test cases from the AI-generated markdown file at runtime
  console.log('📖 Reading test cases from generated markdown file...');
  return readTestCasesFromFile(TEST_CASES_FILE);
}

async function automateJiraAIO(testCases, ticketUrl) {
  const browser = await chromium.launch({ headless: false });
  const page = await browser.newPage();
  await page.goto(ticketUrl);

  await waitForEnter('Please log in to Jira in the opened browser window, then press Enter here to continue.');

  for (const tc of testCases) {
    console.log(`Adding test case: ${tc}`);
    await page.waitForTimeout(1000); // Short delay for clarity

    // Find the AIO frame (common Atlassian Connect patterns)
    const frame = page.frameLocator('iframe[src*="aio"], iframe[id^="connect-iframe"], iframe[id^="embedded-app-frame"]');
    
    // Click the 'Create Case' button only for the first TC
    if (testCases.indexOf(tc) === 0) {
      try {
        await frame.getByRole('button', { name: /^create case$/i }).waitFor({ state: 'visible', timeout: 10000 });
        await frame.getByRole('button', { name: /^create case$/i }).click();
      } catch (e) {
        await frame.locator('button.q-btn:has(i.material-icons:has-text("playlist_add"))').waitFor({ state: 'visible', timeout: 10000 });
        await frame.locator('button.q-btn:has(i.material-icons:has-text("playlist_add"))').click();
      }
    }
    
    // Wait for input field to be visible and enter the TC title
    await frame.getByLabel('Title *').waitFor({ state: 'visible', timeout: 10000 });
    await frame.getByLabel('Title *').fill(tc);
    console.log('Filled TC title, attempting to click Save...');
    
    // Wait for the save button to be visible and click
    try {
      await frame.getByRole('button', { name: /^create$/i }).waitFor({ state: 'visible', timeout: 10000 });
      await frame.getByRole('button', { name: /^create$/i }).click();
      console.log('Clicked Save (Create) by role.');
    } catch (e) {
      // Fallback: try button with text 'Save'
      await frame.locator('button:has-text("Save")').waitFor({ state: 'visible', timeout: 10000 });
      await frame.locator('button:has-text("Save")').click();
      console.log('Clicked Save by text.');
    }
    
    // Wait longer to ensure TC is created
    await page.waitForTimeout(4000);
  }

  console.log('Test cases created. Please verify in Jira UI.');
  await browser.close();
}

(async () => {
  try {
    console.log('🚀 Starting Jira-AIO Test Case Automation...');
    console.log(`📋 Target Ticket: ${JIRA_TICKET_ID}`);
    
    // STEP 1: ALWAYS FETCH REQUIREMENTS FROM JIRA FIRST
    console.log('\n🔍 STEP 1: Fetching requirements from Jira...');
    const ticket = await fetchJiraTicket(JIRA_TICKET_ID);
    const ticketInfo = displayTicketInfo(JIRA_TICKET_ID, ticket);
    
    console.log('✅ Requirements fetched successfully from Jira API.');
    
    // STEP 2: Read test cases from the AI-generated markdown file at runtime
    console.log('\n📖 STEP 2: Loading test cases from generated file...');
    const testCases = generateTestCases();
    
    if (testCases.length === 0) {
      console.log('❌ No test cases found. Make sure the markdown file exists and contains test cases.');
      console.log(`📁 Expected file: ${TEST_CASES_FILE}`);
      return;
    }
    
    // STEP 3: Display loaded test cases
    console.log('\n📋 STEP 3: Displaying loaded test cases...');
    console.log('\n--- Test Cases from Generated Markdown File ---');
    console.log(`📊 Total Test Cases: ${testCases.length}`);
    console.log(`📂 Source File: ${path.basename(TEST_CASES_FILE)}`);
    console.log('📋 Categories: Positive, Negative, Edge Cases, UI/UX, SMS, Data Validation, API Integration, Business Logic, Performance, Security');
    
    testCases.forEach((tc, index) => {
      console.log(`TC-${String(index + 1).padStart(3, '0')}: ${tc}`);
    });
    
    // STEP 4: Begin browser automation
    console.log('\n🤖 STEP 4: Starting browser automation...');
    const ticketUrl = `https://sit-mena.atlassian.net/browse/${JIRA_TICKET_ID}`;
    console.log(`🌐 Opening Jira ticket: ${ticketUrl}`);
    await automateJiraAIO(testCases, ticketUrl);
  } catch (err) {
    console.error('Error:', err);
  }
})();
