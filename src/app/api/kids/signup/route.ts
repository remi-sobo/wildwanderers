import { createReadOnlyClient, supabaseConfigured } from "@/lib/supabase/read-only";

// The kids list signup (/kids). The same door as the pop-up list
// (/api/fitness/saturday-signup): rate limit and honeypot here, then one
// insert-only row on library_subscribers. The group travels in `source`:
// 'kids_3to5', 'kids_k2', or 'kids_both', so Gabe's app can email each group.
// No new column or grant: anon may insert org_id, email, source, name, phone.
//
// Idempotent: the unique (org, lower(email)) index turns a repeat into 23505,
// a success to the visitor. An email already on another list keeps its
// original source (anon cannot update rows), so Gabe adds that person to a
// kids group by hand.

export const runtime = "nodejs";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const MAX_NAME = 120;
const MAX_EMAIL = 254;
const MAX_PHONE = 40;

// Best-effort in-memory IP limiter, the same speed bump as the subscribe
// route. It does not span serverless instances; the unique index and the
// honeypot do the rest.
const WINDOW_MS = 60_000;
const MAX_PER_WINDOW = 5;
const hits = new Map<string, number[]>();

function rateLimited(ip: string): boolean {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  if (recent.length >= MAX_PER_WINDOW) {
    hits.set(ip, recent);
    return true;
  }
  recent.push(now);
  hits.set(ip, recent);
  return false;
}

function clientIp(request: Request): string {
  const fwd = request.headers.get("x-forwarded-for");
  if (fwd) return fwd.split(",")[0]!.trim();
  return request.headers.get("x-real-ip") ?? "unknown";
}

function str(v: unknown): string {
  return typeof v === "string" ? v.trim() : "";
}

type Field = "name" | "email" | "phone" | "group";

export async function POST(request: Request) {
  let payload: { name?: unknown; email?: unknown; phone?: unknown; company?: unknown; groups?: unknown };
  try {
    payload = await request.json();
  } catch {
    return Response.json({ ok: false, error: "Bad request." }, { status: 400 });
  }
  if (!payload || typeof payload !== "object") {
    return Response.json({ ok: false, error: "Bad request." }, { status: 400 });
  }

  // Honeypot: real people leave this empty. Accept silently so a bot learns
  // nothing from the response.
  if (str(payload.company)) {
    return Response.json({ ok: true });
  }

  const name = str(payload.name);
  const email = str(payload.email);
  const phone = str(payload.phone);

  const errors: Partial<Record<Field, string>> = {};
  if (!name || name.length > MAX_NAME) errors.name = "Please add your name.";
  if (!email || email.length > MAX_EMAIL || !EMAIL_RE.test(email)) errors.email = "Please check your email address.";
  const digits = phone.replace(/\D/g, "");
  if (phone && (phone.length > MAX_PHONE || digits.length < 7 || digits.length > 15)) {
    errors.phone = "Please check your phone number.";
  }
  const picked = Array.isArray(payload.groups) ? payload.groups : [];
  const a = picked.includes("kids_3to5");
  const b = picked.includes("kids_k2");
  if (!a && !b) errors.group = "Pick at least one group.";
  const source = a && b ? "kids_both" : a ? "kids_3to5" : "kids_k2";
  if (Object.keys(errors).length > 0) {
    return Response.json({ ok: false, errors }, { status: 400 });
  }

  if (rateLimited(clientIp(request))) {
    return Response.json(
      { ok: false, error: "One moment, that is a few too many tries. Try again shortly." },
      { status: 429 },
    );
  }

  if (!supabaseConfigured()) {
    // Before the env vars land, accept so the form is whole. No payload in
    // the log line.
    console.info("[kids/signup] Supabase not configured, signup not stored");
    return Response.json({ ok: true });
  }

  try {
    const supabase = createReadOnlyClient();

    const { data: post } = await supabase
      .from("posts")
      .select("org_id")
      .eq("status", "published")
      .eq("audience", "public")
      .limit(1)
      .maybeSingle();

    const orgId = (post as { org_id: string } | null)?.org_id;
    if (!orgId) {
      console.error("[kids/signup] no org resolved, signup not stored");
      return Response.json({ ok: false, error: "Something went wrong. Try again in a moment." }, { status: 500 });
    }

    // Insert only; no .select(), so nothing is read back.
    const { error } = await supabase
      .from("library_subscribers")
      .insert({ org_id: orgId, email, source, name, phone: phone || null });

    if (error && error.code !== "23505") {
      console.error("[kids/signup] insert failed:", error.code);
      return Response.json({ ok: false, error: "Something went wrong. Try again in a moment." }, { status: 500 });
    }

    return Response.json({ ok: true });
  } catch (e) {
    console.error("[kids/signup] threw:", e instanceof Error ? e.name : "unknown");
    return Response.json({ ok: false, error: "Something went wrong. Try again in a moment." }, { status: 500 });
  }
}
