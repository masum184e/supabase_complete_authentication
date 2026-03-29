import { Card, CardContent, CardFooter } from "@/components/ui/card";
import GoogleAuth from "@/components/common/GoogleAuth";
import SignUp from "@/components/forms/SignUp";

const page = () => {
  return (
    <div className="min-h-screen flex items-center justify-center">
      <Card className="w-full max-w-md">
        <CardContent>
          <div className="text-center mb-4">
            <h1 className="text-3xl font-bold tracking-tight text-foreground">
              Create account
            </h1>
            <p className="text-muted-foreground text-sm">
              Join us today and start your journey
            </p>
          </div>
          <SignUp />
          <p className="text-center text-sm text-muted-foreground mt-2">
            Already have an account?{" "}
            <a
              href="/signin"
              className="text-primary font-medium hover:underline"
            >
              Sign in
            </a>
          </p>
        </CardContent>

        <CardFooter className="flex-col gap-2">
          <GoogleAuth />
        </CardFooter>
      </Card>
    </div>
  );
};

export default page;
