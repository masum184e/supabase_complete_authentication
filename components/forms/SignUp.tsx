"use client";

import { FormEvent, useState } from "react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import { useRouter } from "next/navigation";
import {
  Loader2,
  Mail,
  Lock,
  User,
  ArrowRight,
  CheckCircle2,
} from "lucide-react";
import { useAuth } from "@/hooks/useAuth";

const SignUp = () => {
  const router = useRouter();
  const { signUp } = useAuth();
  
  const [name, setName] = useState<string>("");
  const [email, setEmail] = useState<string>("");
  const [password, setPassword] = useState<string>("");
  const [confirmPassword, setConfirmPassword] = useState<string>("");
  const [loading, setLoading] = useState(false);
  
  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (password !== confirmPassword) {
      toast.error("Passwords do not match");
      setLoading(false);
      return;
    }

    if (password.length < 6) {
      toast.error("Password must be at least 6 characters");
      setLoading(false);
      return;
    }

    try {
      setLoading(true);
      const { data, error } = await signUp(name, email, password);
      if (error) throw error;

      if (data.user) {
        if (data.user.identities?.length === 0) {
          toast.error("This email is already registered. Please sign in.");
          return;
        }

        if (!data.session) {
          // No session means email verification is required
          toast.success("Verification email sent! Please check your inbox.");
          setName("");
          setEmail("");
          setPassword("");
          setConfirmPassword("");
        } else {
          // Already logged in
          toast.success("Account created! Redirecting...");
          router.push("/profile");
        }
      }
    } catch (error) {
      console.error(error);
      toast.error(error instanceof Error ? error.message : "An error occurred");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5 px-2">
      <div className="space-y-4">
        {/* Full Name */}
        <div className="grid gap-2">
          <Label htmlFor="full-name" className="text-sm font-medium ml-1">
            Full Name
          </Label>
          <div className="relative group">
            <User className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground transition-colors group-focus-within:text-primary" />
            <Input
              id="full-name"
              type="text"
              placeholder="Enter your name"
              required
              className="pl-10 h-11 transition-all focus-visible:ring-primary/20"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </div>
        </div>

        {/* Email */}
        <div className="grid gap-2">
          <Label htmlFor="email" className="text-sm font-medium ml-1">
            Email Address
          </Label>
          <div className="relative group">
            <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground transition-colors group-focus-within:text-primary" />
            <Input
              id="email"
              type="email"
              placeholder="Enter your email"
              required
              className="pl-10 h-11 transition-all focus-visible:ring-primary/20"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>
        </div>

        {/* Password */}
        <div className="grid gap-2">
          <Label htmlFor="password" className="text-sm font-medium ml-1">
            Password
          </Label>
          <div className="relative group">
            <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground transition-colors group-focus-within:text-primary" />
            <Input
              id="password"
              type="password"
              placeholder="••••••••"
              required
              className="pl-10 h-11 transition-all focus-visible:ring-primary/20"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>
          {password && password.length < 6 && (
            <p className="text-[10px] text-destructive ml-1">
              Minimum 6 characters required
            </p>
          )}
        </div>

        {/* Confirm Password */}
        <div className="grid gap-2">
          <Label
            htmlFor="confirm-password"
            className="text-sm font-medium ml-1"
          >
            Confirm Password
          </Label>
          <div className="relative group">
            <CheckCircle2 className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground transition-colors group-focus-within:text-primary" />
            <Input
              id="confirm-password"
              type="password"
              placeholder="••••••••"
              required
              className={`pl-10 h-11 transition-all focus-visible:ring-primary/20 ${
                confirmPassword && password !== confirmPassword
                  ? "border-destructive focus-visible:ring-destructive/20"
                  : ""
              }`}
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
            />
          </div>
        </div>
      </div>

      <Button
        type="submit"
        className="w-full h-11 mt-4 font-semibold transition-all active:scale-[0.98]"
        disabled={loading}
      >
        {loading ? (
          <span className="flex items-center gap-2">
            <Loader2 className="h-4 w-4 animate-spin" />
            Creating account...
          </span>
        ) : (
          <span className="flex items-center gap-2">
            Get Started
            <ArrowRight className="h-4 w-4" />
          </span>
        )}
      </Button>
    </form>
  );
};

export default SignUp;