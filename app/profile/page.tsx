"use client";

import { Button } from "@/components/ui/button";
import { useAuth } from "@/hooks/useAuth";
import { useRouter } from "next/navigation";
import { toast } from "sonner";

export default function ProfilePage() {
  const {signOut } = useAuth();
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


  return (
    <div className="flex flex-col items-center justify-center min-h-screen gap-4">
      <h1 className="text-2xl font-bold">Profile Page</h1>
      <Button className="cursor-pointer max-w-lg w-full" onClick={handleLogout}>
        Logout
      </Button>
    </div>
  );
}
