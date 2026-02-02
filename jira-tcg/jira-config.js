// jira-config.js - Shared configuration for all Jira-related scripts

export const JIRA_CONFIG = {
  // Primary Jira instance (sit-mena)
  SIT_MENA: {
    BASE_URL: 'https://sit-mena.atlassian.net',
    EMAIL: 'javaria.abid@azm.dev',
    API_TOKEN: 'REDACTED_API_TOKEN_SIT_MENA'
  },
  
  // Development Jira instance (azm-development)
  AZM_DEV: {
    BASE_URL: 'https://azm-development.atlassian.net',
    EMAIL: 'javaria.abid@azm.dev',
    API_TOKEN: 'REDACTED_API_TOKEN_AZM_DEV'
  }
};

// Default configuration (using SIT_MENA as primary)
export const DEFAULT_CONFIG = JIRA_CONFIG.SIT_MENA;