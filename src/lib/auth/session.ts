import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import type { Profile } from "@/lib/types";

export async function getUser() {
  const supabase = createClient();
  const { data } = await supabase.auth.getUser();
  return data.user ?? null;
}

export async function getProfile(): Promise<Profile | null> {
  const supabase = createClient();
  const { data: u } = await supabase.auth.getUser();
  if (!u.user) return null;
  const { data } = await supabase
    .from("profiles")
    .select("*")
    .eq("id", u.user.id)
    .maybeSingle();
  return (data as Profile | null) ?? null;
}

export async function requireUser(redirectTo: string = "/login") {
  const user = await getUser();
  if (!user) redirect(redirectTo);
  return user;
}

export async function requireProfile(redirectTo: string = "/login") {
  const profile = await getProfile();
  if (!profile) redirect(redirectTo);
  return profile;
}

export async function requireAdmin() {
  const profile = await requireProfile();
  if (profile.role !== "owner" && profile.role !== "admin") {
    redirect("/dashboard");
  }
  return profile;
}
