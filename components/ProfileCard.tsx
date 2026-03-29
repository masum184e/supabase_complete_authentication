"use client";

import { useAuth } from "@/hooks/useAuth";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";

const ProfileCard = () => {
  const { user } = useAuth();

  if (!user) return <p>Loading user data...</p>;

  return (
    <Card className="w-full max-w-sm">
      <CardHeader>
        <CardTitle>Profile</CardTitle>
      </CardHeader>
      <CardContent className="flex flex-col items-center gap-4">
        {/* Example profile image, Supabase does not provide image by default */}
        {user.user_metadata?.avatar_url && (
          <img
            src={user.user_metadata?.avatar_url}
            alt="Profile"
            className="w-24 h-24 rounded-full object-cover"
          />
        )}
        <h2 className="text-lg font-semibold">
          {user.user_metadata?.name || "No Name"}
        </h2>
        <p className="text-sm text-gray-500">{user.email}</p>
      </CardContent>
    </Card>
  );
};

export default ProfileCard;