import { supabase } from "$lib/supabaseClient";

export async function signUp(username: string, email: string, password: string, file?: File) {
    const { data, error } = await supabase.auth.signUp({ email, password })

    const user = data.user
    if (!user) throw new Error("User not workyykykykykykyk");

    let pfpUrl: string | null = null
    
}