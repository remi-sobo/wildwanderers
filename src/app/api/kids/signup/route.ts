import { createReadOnlyClient, supabaseConfigured } from "@/lib/supabase/read-only";
import { joinList } from "@/lib/joinList";

// The kids list signup (/kids). The same door as the pop-up list
// (/api/fitness/saturday-signup): rate limit and honeypot here, then
// joinList, which puts the parent on each kids list they picked (kids_3to5,
// kids_k2), even if they are already on the Sunday pop-up or library list.
// Until the app's join_list migration is live it falls back to the old
// insert-only row with the group in `source` (kids_both for both).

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

    // join_list adds a new person or adds this list for someone already
    // signed up; nothing is read back. See src/lib/joinList.ts.
    const failed = await joinList(supabase, {
      orgId,
      email,
      name,
      phone,
      lists: a && b ? ["kids_3to5", "kids_k2"] : a ? ["kids_3to5"] : ["kids_k2"],
      source: source,
    });
    if (failed) {
      console.error("[kids/signup] signup failed:", failed);
      return Response.json({ ok: false, error: "Something went wrong. Try again in a moment." }, { status: 500 });
    }

    return Response.json({ ok: true });
  } catch (e) {
    console.error("[kids/signup] threw:", e instanceof Error ? e.name : "unknown");
    return Response.json({ ok: false, error: "Something went wrong. Try again in a moment." }, { status: 500 });
  }
}
