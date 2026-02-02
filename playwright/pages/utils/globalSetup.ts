import { FullConfig } from '@playwright/test';
import dotenv from 'dotenv';
import fs from 'fs';
import path from 'path';
import { setupApiRecorder } from '../../../API Automation/apiRecorder';
import { getAuthTokens } from '../../../API Automation/tokenManager';

async function globalSetup(config: FullConfig) {
  if (process.env.test_env) {
    dotenv.config({
      path: `.env.${process.env.test_env}`,
    });
  }

  // Initialize API recorder for all browser contexts
  const recorder = setupApiRecorder();
  (global as any).__API_RECORDER__ = recorder;

  // Fetch authentication tokens and persist them for reuse
  const tokens = await getAuthTokens();
  const dir = path.resolve(process.cwd(), 'API Automation');
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, 'authentication.json'), JSON.stringify(tokens, null, 2));
}

export default globalSetup;
