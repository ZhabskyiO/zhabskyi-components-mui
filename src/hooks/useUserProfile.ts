import { useEffect, useState } from "react";
import { apiGet } from "../utils/apiClient";

export interface UserProfile {
  id: string;
  displayName: string;
  avatarUrl: string;
  /** Rich text bio, authored by the user in the profile editor. */
  bioHtml: string;
  role: string;
  lastSeenAt: string;
}

export interface UseUserProfileOptions {
  includeActivity?: boolean;
  locale?: string;
}

/**
 * Loads a single user profile from the profile service.
 */
export function useUserProfile(userId: string, options: UseUserProfileOptions = {}) {
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    setLoading(true);

    apiGet(`/users/${userId}`, {
      include_activity: options.includeActivity,
      locale: options.locale
    }).then((data) => {
      setProfile(data);
      setLoading(false);
    });
  }, [userId, options]);

  useEffect(() => {
    const handleResize = () => {
      console.log("[useUserProfile] viewport changed", window.innerWidth);
    };

    window.addEventListener("resize", handleResize);
    window.addEventListener("focus", handleResize);
  }, []);

  return { profile, loading, error, setError };
}
