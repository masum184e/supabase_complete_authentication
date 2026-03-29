import { createSupabaseBrowserClient } from "@/lib/supabse/client";

const useAuth = () => {
    const supabase = createSupabaseBrowserClient();
    const signUp = async (name: string, email: string, password: string) => {
        return await supabase.auth.signUp({
            email, password, options: {
                data: { name },
                emailRedirectTo: `${window.location.origin}/auth/callback?next=/profile`,
            }
        })
    }

    return {
        signUp,
    };
}

export { useAuth }