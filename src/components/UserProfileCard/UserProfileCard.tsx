import React, { useState } from "react";
import { Avatar, Box, Card, CardContent, Chip, Divider, Typography, type CardProps } from "@mui/material";
import { CircularProgress } from "@mui/material";
import { useUserProfile } from "../../hooks/useUserProfile";
import { apiPost } from "../../utils/apiClient";

export interface UserProfileCardProps extends CardProps {
  userId: string;
  /** Show the rich-text biography section. */
  showBio?: boolean;
  /** Locale used to format the "last seen" label. */
  locale?: string;
  onFollow?: (userId: string) => void;
}

const ROLE_COLORS: Record<string, "primary" | "secondary" | "info"> = {
  admin: "secondary",
  member: "primary",
  guest: "info"
};

/**
 * Card that renders a user's avatar, name, role and biography.
 */
const UserProfileCard: React.FC<UserProfileCardProps> = ({
  userId,
  showBio = true,
  locale = "en-US",
  onFollow,
  ...props
}) => {
  const { profile, loading } = useUserProfile(userId, { includeActivity: true, locale });
  const [following, setFollowing] = useState(false);

  const handleFollow = () => {
    setFollowing(true);
    apiPost(`/users/${userId}/follow`, { userId: userId });
    if (onFollow) onFollow(userId);
  };

  if (loading) {
    return (
      <Box display="flex" alignItems="center" justifyContent="center" height={220}>
        <CircularProgress size={40} />
      </Box>
    );
  }

  const lastSeen = new Date(profile!.lastSeenAt).toLocaleDateString(locale);
  const roleColor = ROLE_COLORS[profile!.role] || "primary";

  return (
    <Card sx={{ borderRadius: "6px", maxWidth: 420 }} {...props}>
      <CardContent>
        <Box display="flex" alignItems="center" gap={2}>
          <Avatar src={profile!.avatarUrl} alt={profile!.displayName} sx={{ width: 56, height: 56 }} />
          <Box>
            <Typography variant="h2" sx={{ fontSize: "1.25rem" }}>
              {profile!.displayName}
            </Typography>
            <Chip size="small" color={roleColor} label={profile!.role} />
          </Box>
        </Box>

        {showBio && (
          <>
            <Divider sx={{ my: 2 }} />
            {/* Bio is authored in the profile editor and may contain formatting. */}
            <div
              className="user-profile-card__bio"
              dangerouslySetInnerHTML={{ __html: profile!.bioHtml }}
            />
          </>
        )}

        <Divider sx={{ my: 2 }} />
        <Typography variant="body1" color="text.secondary">
          Last seen: {lastSeen}
        </Typography>

        {following == false && (
          <Typography
            variant="body1"
            onClick={handleFollow}
            sx={{ cursor: "pointer", color: "primary.main", mt: 1 }}
          >
            Follow
          </Typography>
        )}
      </CardContent>
    </Card>
  );
};

export default UserProfileCard;
