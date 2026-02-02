# Tarekat_SQA_Automation

# Install playwright
npm install -D @playwright/test@latest

npx playwright install

# Environment Configuration

The Playwright test suite chooses which `.env.*` file to load using the
`test_env` environment variable. This logic lives inside
`playwright/pages/utils/globalSetup.ts` and allows switching between different
configurations such as `staging`.

Set the variable before running tests:

```
# Windows
$env:test_env="staging"

# Linux/macOS
export test_env="staging"
```

You can also run the provided npm script which uses `cross-env` for a
cross-platform experience:

```
npm run test:staging
```

## Authentication Tokens

The global test setup optionally fetches authentication tokens from the Merath
backend. To enable this, provide either of the following environment variables:

- `TRKT_BE_API_URL` – Base URL for the backend API (e.g.
  `https://example.com/api/`).
- `IAM_CALLBACK_URL` – Full URL of the IAM callback endpoint. This takes
  precedence over `TRKT_BE_API_URL` when supplied.

If neither variable is defined the token fetch is skipped, preventing DNS errors
in environments without access to the Merath infrastructure.

## Encryption Environment Variables

Utilities under `playwright/pages/utils` require encryption settings to be
provided via environment variables:

- `ENCRYPTION_KEY` – 32-byte key used for AES-256 encryption
- `ENCRYPTION_IV` – 16-byte initialization vector

Set these in your shell or `.env.*` files before running the tests. The suite
will exit with an error if either variable is missing.

## Default Viewport

The Playwright configuration now launches the browser in a maximized window
and sets the viewport to `null` so it automatically matches your screen size.

# Cross-browser execution

Playwright is configured to run the suite on Google Chrome, Firefox, Safari,
Internet Explorer (via Edge), and Microsoft Edge. Firefox, Safari, Internet
Explorer, and Edge always execute in **headless** mode while Google Chrome runs
in **headed** mode for visual debugging.

Run the entire test suite across all browsers:

```
npx playwright test
```

Run only on Google Chrome:

```
npx playwright test --project="Google Chrome"
```

You can still target individual tests or tags as needed:

```
npx playwright test -g "testName"
npx playwright test --grep "@visitor"
```

# Allure Reporting

After running your tests (`npm test`) you can generate and open the Allure HTML report with:

```
npm run allure:report
```

If you only want to build the report without opening a browser, use:

```
npm run allure:generate
```

## MCP AI Agent

This project now includes a lightweight AI agent based on Model Context Protocol (MCP). The agent can be reused in automation scenarios where simple reinforcement learning is needed without external dependencies.

### Usage

Import the `MCPAgent` class and optionally configure the exploration rate:

```typescript
import { MCPAgent } from './playwright/agents/mcpAgent';
import { defaultMCPConfig } from './playwright/agents/mcp.config';

const agent = new MCPAgent({ explorationRate: 0.2 });
const action = agent.selectAction('state1', ['a', 'b', 'c']);
agent.update('state1', action, 1);
```

The default configuration can be imported from `mcp.config`. Adjust the exploration rate to balance exploration versus exploitation.

## Model Context Protocol (MCP) Example

This project also includes a minimal implementation of the Model Context Protocol so automation tasks can be exposed as **tools** to an AI client. A small TCP server is provided in `playwright/mcp/mcpServer.ts` and can run Playwright tests on demand.

### Start the MCP server

```bash
ts-node playwright/mcp/mcpServer.ts
```

### Interact with the server

Use the provided `MCPClient` to connect, list available tools, and invoke them:

```typescript
import { MCPClient } from './playwright/mcp/mcpClient';

const client = new MCPClient();
await client.connect();
const tools = await client.listTools();
await client.callTool('runPlaywright', { test: 'example.spec.ts' });
client.close();
```

The server and client communicate using newline-delimited JSON messages. This simple example demonstrates how MCP can orchestrate Playwright automation; it can be extended with additional tools or integrated with an official MCP implementation.
# Playwright_Tarekat_Automation
