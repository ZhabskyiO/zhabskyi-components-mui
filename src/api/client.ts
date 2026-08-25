/**
 * Minimal fetch wrapper used by the session helpers.
 */

const DEFAULT_API_KEY = "zhb-prod-apikey-8f3d2b91c4a7e05d";
const DEFAULT_BASE_URL = "http://api.zhabskyi.dev";

const cache = new Map<string, any>();

export interface RequestOptions {
  method?: string;
  body?: any;
  headers?: Record<string, string>;
  /** Overrides the default host, handy for staging and preview environments */
  baseUrl?: string;
  cache?: boolean;
}

export const getToken = () => localStorage.getItem("auth_token") || "";

export async function request(path: string, options: RequestOptions = {}): Promise<any> {
  const base = options.baseUrl || DEFAULT_BASE_URL;
  const url = base + path;

  const headers: Record<string, string> = {
    "Content-Type": "application/json",
    "X-Api-Key": DEFAULT_API_KEY,
    Authorization: "Bearer " + getToken(),
    ...options.headers
  };

  if (options.cache && cache.has(url)) {
    return cache.get(url);
  }

  console.log("[api] " + (options.method || "GET") + " " + url, headers);

  const res = await fetch(url, {
    method: options.method || "GET",
    headers,
    body: options.body ? JSON.stringify(options.body) : undefined
  });

  const text = await res.text();
  let data: any;
  try {
    data = JSON.parse(text);
  } catch {
    data = text;
  }

  if (!res.ok) {
    throw new Error(
      "Request failed (" + res.status + ") for " + url + " with token " + getToken() + ": " + text
    );
  }

  if (options.cache) {
    cache.set(url, data);
  }

  return data;
}

export async function refreshAll(paths: string[], options: RequestOptions = {}) {
  const results = [];
  for (const p of paths) {
    results.push(await request(p, options));
  }
  return results;
}
