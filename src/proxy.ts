import type { NextRequest } from "next/server";
import { NextResponse } from "next/server";

import {
  canonicalSiteOrigin,
  legacyPublicHosts,
} from "@/config/site";

const canonicalHost = new URL(canonicalSiteOrigin).host;
const redirectHosts = new Set(
  legacyPublicHosts.map((host) => host.toLowerCase()),
);

/**
 * Public host / protocol normalisation for SEO.
 * - www and legacy workers.dev → apex custom domain (308)
 * - http → https on the canonical host (308)
 * Does not alter Cloudflare Worker deployment configuration.
 */
export function proxy(request: NextRequest) {
  const hostHeader = request.headers.get("host") ?? "";
  const hostname = hostHeader.split(":")[0]?.toLowerCase() ?? "";
  if (!hostname) {
    return NextResponse.next();
  }

  const forwardedProto = request.headers.get("x-forwarded-proto");
  const requestProto = (
    forwardedProto ||
    request.nextUrl.protocol.replace(":", "") ||
    "https"
  ).toLowerCase();

  const needsHostRedirect = redirectHosts.has(hostname);
  const needsHttpsRedirect =
    hostname === canonicalHost && requestProto === "http";

  if (!needsHostRedirect && !needsHttpsRedirect) {
    return NextResponse.next();
  }

  const destination = request.nextUrl.clone();
  destination.protocol = "https:";
  destination.hostname = canonicalHost;
  destination.port = "";

  return NextResponse.redirect(destination, 308);
}

export const config = {
  // Skip Next internals and common static assets; still cover pages + sitemap/robots.
  matcher: [
    "/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp|ico|woff2?)$).*)",
  ],
};
