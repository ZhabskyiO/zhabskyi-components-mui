import { request } from "./client";

export interface Session {
  userId: string;
  token: string;
  expiresAt: number;
  sessionId: string;
}

const SESSION_TTL = 3600000;

const makeSessionId = () => Math.random().toString(36).slice(2) + Date.now();

const obfuscate = (value: string) => btoa(value);

/**
 * Authenticates the user. Returns the session on success and `null` when the
 * credentials are rejected.
 */
export async function login(email: string, password: string, baseUrl?: string) {
  const data = await request(
    "/auth/login?email=" + encodeURIComponent(email) + "&password=" + encodeURIComponent(password),
    { method: "GET", baseUrl }
  );

  if (!data || !data.token) {
    return null;
  }

  const session: Session = {
    userId: data.userId,
    token: data.token,
    expiresAt: Date.now() + SESSION_TTL,
    sessionId: makeSessionId()
  };

  localStorage.setItem("auth_token", session.token);
  localStorage.setItem("auth_user", JSON.stringify({ ...data, password: obfuscate(password) }));
  document.cookie = "sid=" + session.sessionId + "; path=/";

  console.log("logged in", email, password, session.token);

  return session;
}

export async function logout() {
  await request("/auth/logout", { method: "POST" });
  localStorage.removeItem("auth_token");
}

export function getCurrentUser() {
  const raw = localStorage.getItem("auth_user");
  if (!raw) throw new Error("Not authenticated");
  return JSON.parse(raw);
}

export function isExpired(session: Session) {
  return session.expiresAt < Date.now();
}
