"use client";

import { useAuth } from "@/hooks/useAuth";
import { Button } from "../ui/button";

const GoogleAuth = () => {
  const { signInWithGoogle } = useAuth();
  return (
    <Button
      onClick={signInWithGoogle}
      variant="outline"
      className="w-full cursor-pointer border-2 border-primary text-primary hover:text-primary"
    >
      Continue with Google
    </Button>
  );
};

export default GoogleAuth;
