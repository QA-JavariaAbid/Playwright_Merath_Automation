import fs from 'fs';
import path from 'path';
import { chromium, firefox, webkit, type Browser, type BrowserContext, type BrowserType } from 'playwright';

const apiCalls: Array<{
  method: string;
  url: string;
  headers: Record<string, string>;
  body?: string | null;
}> = [];

/**
 * Patches Playwright's Browser.newContext to record all GET, POST and DELETE
 * requests executed during the tests. The collected requests are later
 * converted into a Postman collection.
 */
export function setupApiRecorder() {
  const dir = path.resolve(process.cwd(), 'API Automation');
  fs.mkdirSync(dir, { recursive: true });

  const browserTypes: BrowserType[] = [chromium, firefox, webkit];
  for (const browserType of browserTypes) {
    const originalLaunch = browserType.launch.bind(browserType);
    browserType.launch = async function (...launchArgs: any[]): Promise<Browser> {
      const browser: Browser = await originalLaunch(...launchArgs);
      const originalNewContext = browser.newContext.bind(browser);
      browser.newContext = async function (...contextArgs: any[]): Promise<BrowserContext> {
        const context: BrowserContext = await originalNewContext(...contextArgs);
        context.on('request', (req) => {
          const method = req.method();
          if (["GET", "POST", "DELETE"].includes(method)) {
            apiCalls.push({
              method,
              url: req.url(),
              headers: req.headers(),
              body: req.postData(),
            });
          }
        });
        return context;
      };
      return browser;
    } as any;
  }

  function flush() {
    const collection = {
      info: {
        name: 'Playwright API Collection',
        schema: 'https://schema.getpostman.com/json/collection/v2.1.0/collection.json',
      },
      item: apiCalls.map((call, index) => ({
        name: `${call.method} ${call.url}`,
        request: {
          method: call.method,
          header: Object.entries(call.headers).map(([key, value]) => ({
            key,
            value,
          })),
          url: call.url,
          body: call.body ? { mode: 'raw', raw: call.body } : undefined,
        },
      })),
    };
    fs.writeFileSync(
      path.join(dir, 'apiCollection.json'),
      JSON.stringify(collection, null, 2)
    );
  }

  return { flush };
}
