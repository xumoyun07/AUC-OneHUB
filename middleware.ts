import { NextResponse, type NextRequest } from "next/server";
import redirects from "@/src/data/redirects.json";

const redirectMap = new Map<string, string>(
  (redirects as { source: string; destination: string }[]).map((r) => [
    r.source.replace(/\/+$/, "").toLowerCase() || "/",
    r.destination,
  ])
);

function applySecurityHeaders(res: NextResponse, isApi = false) {
  res.headers.set("X-Content-Type-Options", "nosniff");
  res.headers.set("X-Frame-Options", "DENY");
  res.headers.set("Referrer-Policy", "strict-origin-when-cross-origin");
  res.headers.set("Cross-Origin-Opener-Policy", "same-origin");
  res.headers.set("X-Permitted-Cross-Domain-Policies", "none");
  res.headers.set(
    "Permissions-Policy",
    "camera=(), microphone=(), geolocation=(), interest-cohort=()"
  );
  res.headers.set(
    "Strict-Transport-Security",
    "max-age=31536000; includeSubDomains; preload"
  );
  if (isApi) {
    res.headers.set("Cache-Control", "no-store");
  }
  res.headers.set(
    "Content-Security-Policy",
    [
      "default-src 'self'",
      "script-src 'self' 'unsafe-inline'",
      "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
      "font-src 'self' https://fonts.gstatic.com data:",
      "img-src 'self' data: https:",
      "connect-src 'self'",
      "frame-ancestors 'none'",
      "base-uri 'self'",
      "form-action 'self'",
    ].join("; ")
  );
  return res;
}

export function middleware(request: NextRequest) {
  const { pathname, searchParams } = request.nextUrl;

  if (pathname.startsWith("/api/")) {
    return applySecurityHeaders(NextResponse.next(), true);
  }

  // Legacy WordPress query redirect (?page_id=3903 -> English Requirements Guide)
  if (pathname === "/" && searchParams.get("page_id") === "3903") {
    const dest = new URL(
      "/admissions/international-students#english-requirements",
      request.url
    );
    return applySecurityHeaders(NextResponse.redirect(dest, 301));
  }

  // Strip trailing slash for redirect lookup (excluding root)
  const normalized =
    pathname.length > 1 ? pathname.replace(/\/+$/, "").toLowerCase() : "/";

  const mappedDest = redirectMap.get(normalized);
  if (mappedDest && mappedDest.startsWith("/") && !mappedDest.startsWith("//")) {
    const target = new URL(mappedDest, request.url);
    return applySecurityHeaders(NextResponse.redirect(target, 301));
  }

  // Bilingual Bahasa Melayu rewrite: /ms or /ms/... -> /...
  if (pathname === "/ms" || pathname.startsWith("/ms/")) {
    const rewrittenPath = pathname === "/ms" ? "/" : pathname.slice(3) || "/";
    const rewriteUrl = request.nextUrl.clone();
    rewriteUrl.pathname = rewrittenPath;
    const res = NextResponse.rewrite(rewriteUrl);
    res.headers.set("x-alfa-locale", "ms");
    return applySecurityHeaders(res);
  }

  const res = NextResponse.next();
  res.headers.set("x-alfa-locale", "en");
  return applySecurityHeaders(res);
}

export const config = {
  matcher: [
    "/((?!_next/static|_next/image|favicon.ico|images/|robots.txt|sitemap.xml).*)",
  ],
};
