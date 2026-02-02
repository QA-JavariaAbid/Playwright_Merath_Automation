require('dotenv').config();
const express = require('express');
const { exec } = require('child_process');

const app = express();
const PORT = 3000;

// Example: /investmentFlow?request_number=4621874
app.get('/investmentFlow', (req, res) => {
  const requestNumber = req.query.request_number || '4621874';

  // Run Playwright test with request number as env variable
  exec(
    `IAM_CALLBACK_URL=${process.env.IAM_CALLBACK_URL} REQUEST_NUMBER=${requestNumber} npx playwright test playwright/specs/investment/Investment.spec.ts`,
    (error, stdout, stderr) => {
      if (error) {
        res.status(500).json({ error: error.message, stdout, stderr });
        return;
      }
      res.json({ stdout, stderr });
    }
  );
});

app.listen(PORT, '0.0.0.0', () => {
  console.log(`API server running on port ${PORT} and accessible on all network interfaces.`);
});