"use client";

import { useAuth } from "@/hooks/useAuth";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import ProfileCard from "@/components/ProfileCard";
import MetaDataCard from "@/components/MetaDataCard";
import { useEffect } from "react";

export default function ProfilePage() {
  const { user, signOut } = useAuth();
  const router = useRouter();

  const handleLogout = async () => {
    try {
      await signOut();
      toast.success("Logged out successfully!");
      router.push("/signin");
    } catch (err) {
      console.error(err);
      toast.error("Failed to logout");
    }
  };

  useEffect(() => {
    const logoutIfNoUser = async () => {
      if (!user) {
        await handleLogout();
      }
    };
    logoutIfNoUser();
  }, [user, router]);

  // Server Component
/*
  const supabase = createSupabaseServerClient();

  // 1. Get session on the server
  const {
    data: { session },
  } = await supabase.auth.getSession();
  const user = session?.user;

  if (!user) {
    // Server-side redirect
    return new Response(null, {
      status: 302,
      headers: { Location: "/signin" },
    });
  }
*/
  return (
    <div className="flex flex-col items-center justify-center min-h-screen gap-4">
      <h1 className="text-2xl font-bold">Profile Page</h1>
      <div className="flex flex-col md:flex-row gap-6 px-6 justify-center">
        <ProfileCard />
        <MetaDataCard />
      </div>
      <Button className="cursor-pointer max-w-lg w-full" onClick={handleLogout}>
        Logout
      </Button>
    </div>
  );
}
