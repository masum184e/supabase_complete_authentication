import { createSupabaseBrowserClient } from "@/lib/supabse/client";

const useAuth = () => {
    const supabase = createSupabaseBrowserClient();

    // Signup
    const signUp = async (name: string, email: string, password: string) => {
        return await supabase.auth.signUp({
            email, password, options: {
                data: { name },
                emailRedirectTo: `${window.location.origin}/auth/callback?next=/profile`,
            }
        })
    }

    // Google login
    const signInWithGoogle = async () => {
        return await supabase.auth.signInWithOAuth({
            provider: 'google',
            options: {
                redirectTo: `${window.location.origin}/auth/callback?next=/profile`,
            },
        })
    }

    // Signin
    const signIn = async (email: string, password: string) => {
        return await supabase.auth.signInWithPassword({ email, password })
    }

    // Signout
    const signOut = async () => {
        await supabase.auth.signOut();
    };
    return {
        signUp,
        signInWithGoogle,
        signIn,
        signOut
    };
}

export { useAuth }