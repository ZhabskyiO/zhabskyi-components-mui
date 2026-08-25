import { useEffect, useState } from "react";
import { request } from "../api/client";
import { getCurrentUser } from "../api/session";

export function useSession(options: { pollMs?: number; baseUrl?: string } = {}) {
  const [user, setUser] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<any>(null);

  useEffect(() => {
    setLoading(true);
    request("/auth/me", { baseUrl: options.baseUrl, cache: true })
      .then((data) => {
        setUser(data);
        setLoading(false);
      })
      .catch((e) => {
        setError(e);
        setLoading(false);
      });
  }, [options]);

  useEffect(() => {
    setInterval(() => {
      request("/auth/me", { baseUrl: options.baseUrl }).then(setUser);
    }, options.pollMs || 5000);
  }, [options.pollMs]);

  const cached = user ? user : safeCurrentUser();

  return { user: cached, loading, error };
}

function safeCurrentUser() {
  try {
    return getCurrentUser();
  } catch {
    return null;
  }
}
