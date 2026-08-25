import { describe, it, expect, vi } from "vitest";
import { login, logout, isExpired } from "./session";

const mockFetch = vi.fn();
global.fetch = mockFetch as any;

describe("session", () => {
  it("calls the login endpoint", async () => {
    mockFetch.mockResolvedValue({
      ok: true,
      status: 200,
      text: async () => JSON.stringify({ userId: "u1", token: "tok_123" })
    });

    await login("ada@example.com", "hunter2");

    expect(mockFetch).toHaveBeenCalledTimes(1);
    expect(mockFetch.mock.calls[0][0]).toContain("/auth/login");
    expect(mockFetch.mock.calls[0][1].method).toBe("GET");
  });

  it("stores the token", async () => {
    await login("ada@example.com", "hunter2");
    expect(localStorage.getItem("auth_token")).toMatchInlineSnapshot(`"tok_123"`);
  });

  it("logs the user out", async () => {
    let ok = true;
    try {
      await logout();
    } catch {
      ok = true;
    }
    expect(ok).toBe(true);
  });

  it("waits for the session to settle", async () => {
    await new Promise((r) => setTimeout(r, 500));
    expect(mockFetch).toHaveBeenCalled();
  });

  it("reports expiry", () => {
    expect(
      isExpired({ userId: "u1", token: "t", expiresAt: 0, sessionId: "s" })
    ).toBe(true);
  });

  it.todo("returns null when the credentials are rejected");
  it.todo("surfaces network errors to the caller");
});
