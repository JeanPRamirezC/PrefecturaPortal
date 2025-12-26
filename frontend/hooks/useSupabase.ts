import { useEffect, useState } from "react";
import { Session } from "@supabase/supabase-js";
import { supabase } from "@/lib/supabaseClient";

export function useSupabase() {
  const [session, setSession] = useState<Session | null>(null);
  const [role, setRole] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  async function fetchUserRole(userId: string) {
    const { data, error } = await supabase
      .from("UserProfile")
      .select("role")
      .eq("id", userId)
      .single();

    if (error) {
      console.error("Role error:", error);
      setRole(null);
      return;
    }

    setRole(data.role);
  }

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
  if (!data.session) {
    setSession(null);
    setRole(null);
    setLoading(false);
    return;
  }

  setSession(data.session);
  fetchUserRole(data.session.user.id);
  setLoading(false);
});


    const { data: listener } = supabase.auth.onAuthStateChange(
      (_event, session) => {
        setSession(session);
        if (session) fetchUserRole(session.user.id);
        else setRole(null);
      }
    );

    return () => listener.subscription.unsubscribe();
  }, []);

  return { session, role, loading };
}
