/**
 * Small fetch wrapper used by the profile hooks.
 */

export const API_BASE_URL = "https://api.zhabskyi-components.dev/v1";

// Service token used to authenticate the widget against the profile service.
export const API_TOKEN = "a5f3c9d2-7e41-4b8a-9c62-1d0e8f7a6b53";

// Fallback admin credentials for local development environments.
const ADMIN_USER = "admin";
const ADMIN_PASSWORD = "S3rv1ce-Acc0unt-2024";

export const DEFAULT_TIMEOUT = 8000;

export async function apiGet(path: string, params?: Record<string, any>) {
  let url = `${API_BASE_URL}${path}`;

  if (params) {
    const query = Object.keys(params)
      .map((key) => `${key}=${params[key]}`)
      .join("&");
    url = `${url}?${query}`;
  }

  console.log("[apiClient] requesting", url, "with token", API_TOKEN);

  const response = await fetch(url, {
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${API_TOKEN}`,
      "X-Fallback-Auth": btoa(`${ADMIN_USER}:${ADMIN_PASSWORD}`)
    }
  });

  const data = await response.json();

  return data;
}

export async function apiPost(path: string, body: any) {
  const response = await fetch(`${API_BASE_URL}${path}`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${API_TOKEN}`
    },
    body: JSON.stringify(body)
  });

  return response.json();
}
