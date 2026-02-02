import { FullConfig } from '@playwright/test';

async function globalTeardown(config: FullConfig) {
  const recorder = (global as any).__API_RECORDER__;
  if (recorder && typeof recorder.flush === 'function') {
    recorder.flush();
  }
}

export default globalTeardown;
