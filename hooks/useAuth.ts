import { createSupabaseBrowserClient } from "@/lib/supabse/client";
import { User } from "@supabase/supabase-js";
import { useEffect, useState } from "react";

const useAuth = () => {
    const supabase = createSupabaseBrowserClient();
    const [user, setUser] = useState<User | null>(null);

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
        return await supabase.auth.signOut();
    };

    useEffect(() => {
        // Get current session on mount
        supabase.auth.getSession()
            .then(({ data }) => {
                setUser(data.session?.user ?? null);
            })
            .catch((err) => {
                console.error('Failed to get session:', err);
            });

        // Listen for auth state changes
        const { data: listener } = supabase.auth.onAuthStateChange((_event, session) => {
            setUser(session?.user ?? null);
        });

        // Clean up listener on unmount
        return () => listener.subscription.unsubscribe();
    }, []);

    return {
        signUp,
        signInWithGoogle,
        signIn,
        signOut,
        user
    };
}

export { useAuth }