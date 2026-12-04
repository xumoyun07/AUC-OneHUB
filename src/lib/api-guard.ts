import { NextResponse } from "next/server";

const MAX_BODY_BYTES = 16 * 1024; // 16 KB cap prevents memory/JSON DoS
const RATE_LIMIT_WINDOW_MS = 60_000;
const RATE_LIMIT_MAX_REQUESTS = 10;
const MAX_TRACKED_KEYS = 500;

const rateBuckets = new Map<string, number[]>();

export function apiJson(body: unknown, status = 200, extraHeaders?: Record<string, string>) {
  return NextResponse.json(body, {
    status,
    headers: {
      "Cache-Control": "no-store",
      ...extraHeaders,
    },
  });
}

function getClientIp(request: Request): string {
  const cfIp = request.headers.get("cf-connecting-ip");
  if (cfIp) return cfIp.trim();
  const realIp = request.headers.get("x-real-ip");
  if (realIp) return realIp.trim();
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) return forwarded.split(",")[0]?.trim() || "local";
  return "local";
}

function pruneRateBuckets(now: number) {
  if (rateBuckets.size <= MAX_TRACKED_KEYS) return;
  for (const [k, timestamps] of rateBuckets) {
    const fresh = timestamps.filter((t) => now - t < RATE_LIMIT_WINDOW_MS);
    if (fresh.length === 0) {
      rateBuckets.delete(k);
    } else {
      rateBuckets.set(k, fresh);
    }
    if (rateBuckets.size <= MAX_TRACKED_KEYS) break;
  }
  while (rateBuckets.size > MAX_TRACKED_KEYS) {
    const oldestKey = rateBuckets.keys().next().value;
    if (!oldestKey) break;
    rateBuckets.delete(oldestKey);
  }
}

export function checkRateLimit(request: Request, routeKey: string): NextResponse | null {
  const now = Date.now();
  const key = `${routeKey}:${getClientIp(request)}`;
  const existing = (rateBuckets.get(key) || []).filter(
    (t) => now - t < RATE_LIMIT_WINDOW_MS
  );

  if (existing.length >= RATE_LIMIT_MAX_REQUESTS) {
    rateBuckets.set(key, existing);
    return apiJson(
      { error: "Too many submissions from this network. Please wait a minute and try again." },
      429,
      { "Retry-After": "60" }
    );
  }

  existing.push(now);
  rateBuckets.set(key, existing);
  pruneRateBuckets(now);
  return null;
}

export function validateSameOriginAndType(request: Request): NextResponse | null {
  const secFetchSite = request.headers.get("sec-fetch-site");
  if (secFetchSite === "cross-site") {
    return apiJson({ error: "Cross-site submission rejected." }, 403);
  }

  const origin = request.headers.get("origin");
  if (origin) {
    try {
      const originUrl = new URL(origin);
      const reqUrl = new URL(request.url);
      const expectedHost =
        request.headers.get("x-forwarded-host") ||
        request.headers.get("host") ||
        reqUrl.host;
      if (originUrl.host !== expectedHost) {
        return apiJson({ error: "Invalid request origin." }, 403);
      }
    } catch {
      return apiJson({ error: "Invalid request origin." }, 403);
    }
  }

  const contentType = request.headers.get("content-type") || "";
  if (!contentType.toLowerCase().includes("application/json")) {
    return apiJson({ error: "Unsupported media type." }, 415);
  }

  return null;
}

export async function parseBoundedJson(
  request: Request
): Promise<{ data?: unknown; errorResponse?: NextResponse }> {
  const declaredLen = request.headers.get("content-length");
  if (declaredLen && Number(declaredLen) > MAX_BODY_BYTES) {
    return { errorResponse: apiJson({ error: "Request payload too large." }, 413) };
  }

  const rawText = await request.text();
  const byteLength = new TextEncoder().encode(rawText).byteLength;
  if (byteLength > MAX_BODY_BYTES) {
    return { errorResponse: apiJson({ error: "Request payload too large." }, 413) };
  }

  try {
    return { data: JSON.parse(rawText) };
  } catch {
    return { errorResponse: apiJson({ error: "Malformed JSON payload." }, 400) };
  }
}

export function createReferenceId(prefix: "AUC-APP" | "AUC-MSG"): string {
  const entropy =
    typeof crypto !== "undefined" && typeof crypto.randomUUID === "function"
      ? crypto.randomUUID().replace(/-/g, "").slice(0, 8).toUpperCase()
      : Math.random().toString(36).slice(2, 10).toUpperCase();
  return `${prefix}-${entropy}`;
}
