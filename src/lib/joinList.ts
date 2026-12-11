import type { createReadOnlyClient } from "@/lib/supabase/read-only";

type Client = ReturnType<typeof createReadOnlyClient>;
export type ListKey = "popup_sunday" | "kids_3to5" | "kids_k2" | "library";

// The list signup door, shared by the pop-up and kids forms.
//
// Preferred path: the app's join_list function (app migration
// 20261210000001_list_memberships). It adds a new person, or adds the lists
// to someone already signed up, so a Sunday pop-up parent who joins a kids
// list is no longer dropped. It never changes or reveals an existing row.
//
// Fallback: until that migration is live the function does not exist, so the
// old insert-only path runs (first source wins, a repeat is 23505 = ok).
// Returns an error code for the log, or null on success.
export async function joinList(
  supabase: Client,
  input: { orgId: string; email: string; name: string; phone: string; lists: ListKey[]; source: string },
): Promise<string | null> {
  const { data, error } = await supabase.rpc("join_list", {
    p_org: input.orgId,
    p_email: input.email,
    p_name: input.name || null,
    p_phone: input.phone || null,
    p_lists: input.lists,
  });
  if (!error) {
    const ok = (data as { ok?: boolean } | null)?.ok === true;
    return ok ? null : "join_list_refused";
  }
  // PGRST202: function not found (migration not applied yet).
  if (error.code !== "PGRST202" && error.code !== "42883") return error.code || "rpc_failed";

  const { error: insertError } = await supabase
    .from("library_subscribers")
    .insert({ org_id: input.orgId, email: input.email, source: input.source, name: input.name, phone: input.phone || null });
  if (insertError && insertError.code !== "23505") return insertError.code || "insert_failed";
  return null;
}
