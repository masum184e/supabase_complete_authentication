import { Card, CardContent, CardFooter } from "@/components/ui/card";
import GoogleAuth from "@/components/common/GoogleAuth";
import SignIn from "@/components/forms/SignIn";

const page = () => {
  return (
    <div className="min-h-screen flex items-center justify-center">
      <Card className="w-full max-w-sm">
        <CardContent>
          <div className="text-center mb-4">
            <h1 className="text-3xl font-bold tracking-tight text-foreground">
              Welcome back
            </h1>
            <p className="text-muted-foreground text-sm">
              Enter your credentials to access your account
            </p>
          </div>
          <SignIn />
          <p className="text-center text-sm text-muted-foreground mt-2">
            Dont have an account?{" "}
            <a
              href="/signup"
              className="text-primary font-medium hover:underline"
            >
              Create one for free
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
