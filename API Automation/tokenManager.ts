import { request } from '@playwright/test';

/**
 * Retrieves authentication and refresh tokens from the IAM callback endpoint.
 * The function is resilient to network or API errors and returns empty strings
 * when the tokens cannot be retrieved.
 */
export async function getAuthTokens() {
  const apiContext = await request.newContext();
  // Allow the IAM callback URL to be configured via environment variables so
  // that CI or other environments can override the default endpoint. If no
  // configuration is supplied we skip the request entirely to avoid DNS errors
  // in environments without access to the Merath backend.
  const baseUrl = process.env.TRKT_BE_API_URL;
  const callbackUrl =
    process.env.IAM_CALLBACK_URL ||
    (baseUrl
      ? new URL(
          'v1/user/account/iam-callback?code=1xmDyyoG',
          baseUrl,
        ).toString()
      : '');

  try {
    if (!callbackUrl) {
      console.warn('IAM callback URL is not configured; skipping token fetch.');
      return { authToken: '', refreshToken: '' };
    }
    const response = await apiContext.get(callbackUrl);
    const body = await response.json();
    const authToken =
      body?.authToken ||
      body?.access_token ||
      body?.result?.token ||
      '';
    const refreshToken =
      body?.refreshToken ||
      body?.refresh_token ||
      body?.result?.refreshToken ||
      body?.result?.refresh_token ||
      '';
    return { authToken, refreshToken };
  } catch (error) {
    console.warn('Failed to fetch auth tokens', error);
    return { authToken: '', refreshToken: '' };
  } finally {
    await apiContext.dispose();
  }
}
