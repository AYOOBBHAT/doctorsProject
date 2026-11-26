import { NextResponse } from "next/server";

import {
  getAllowedFormats,
  isAllowedFolder,
  type CloudinaryResourceType,
} from "@/lib/cloudinary";
import { getCloudinaryServerEnv } from "@/lib/cloudinary/env";
import { logCloudinaryDiagnostic } from "@/lib/cloudinary/log";
import { createCloudinaryUploadSignature } from "@/lib/cloudinary/sign";
import type { CloudinaryUploadSignResponse } from "@/lib/cloudinary/types";

export const runtime = "nodejs";

/** Hosted Sanity Studio origin allowed to call this signing API (CORS only — not auth). */
const ALLOWED_STUDIO_ORIGIN = "https://the-surgeon-house.sanity.studio";

const CORS_ALLOW_HEADERS = "Content-Type";
const CORS_ALLOW_METHODS = "POST, OPTIONS";

type SignBody = {
  resourceType?: unknown;
  folder?: unknown;
};

function isResourceType(value: unknown): value is CloudinaryResourceType {
  return value === "image" || value === "video";
}

function resolveAllowedOrigin(request: Request): string | null {
  const origin = request.headers.get("Origin");
  if (origin === ALLOWED_STUDIO_ORIGIN) {
    return origin;
  }
  return null;
}

function corsHeaders(allowedOrigin: string): HeadersInit {
  return {
    "Access-Control-Allow-Origin": allowedOrigin,
    "Access-Control-Allow-Credentials": "true",
    "Access-Control-Allow-Methods": CORS_ALLOW_METHODS,
    "Access-Control-Allow-Headers": CORS_ALLOW_HEADERS,
    Vary: "Origin",
  };
}

function jsonWithCors(
  body: unknown,
  init: { status: number; allowedOrigin: string | null },
): NextResponse {
  const headers = init.allowedOrigin ? corsHeaders(init.allowedOrigin) : undefined;
  return NextResponse.json(body, { status: init.status, headers });
}

/**
 * OPTIONS /api/cloudinary/sign — CORS preflight for Sanity-hosted Studio.
 * CORS is not authentication; Cloudflare Access will gate this route later.
 */
export async function OPTIONS(request: Request) {
  const allowedOrigin = resolveAllowedOrigin(request);

  if (!allowedOrigin) {
    logCloudinaryDiagnostic({
      route: "sign",
      event: "cors_rejected",
      status: 403,
      reason: "origin_not_allowed",
    });
    return new NextResponse(null, { status: 403 });
  }

  return new NextResponse(null, {
    status: 204,
    headers: {
      ...corsHeaders(allowedOrigin),
      "Access-Control-Max-Age": "86400",
    },
  });
}

/**
 * POST /api/cloudinary/sign
 *
 * Returns a short-lived signed upload payload.
 * The API secret never leaves the server.
 * Clients may only request an allowed folder + resource type.
 *
 * Browser callers must be https://the-surgeon-house.sanity.studio (CORS).
 * Auth is deferred to Cloudflare Access (not implemented here).
 */
export async function POST(request: Request) {
  const allowedOrigin = resolveAllowedOrigin(request);

  if (!allowedOrigin) {
    logCloudinaryDiagnostic({
      route: "sign",
      event: "cors_rejected",
      status: 403,
      reason: "origin_not_allowed",
    });
    return jsonWithCors(
      { error: "Origin is not allowed to request upload signatures." },
      { status: 403, allowedOrigin: null },
    );
  }

  let body: SignBody;

  try {
    body = (await request.json()) as SignBody;
  } catch {
    logCloudinaryDiagnostic({
      route: "sign",
      event: "invalid_json",
      status: 400,
      reason: "body_parse_failed",
    });
    return jsonWithCors(
      { error: "Invalid JSON body." },
      { status: 400, allowedOrigin },
    );
  }

  const { resourceType, folder } = body;

  if (!isResourceType(resourceType)) {
    logCloudinaryDiagnostic({
      route: "sign",
      event: "rejected",
      status: 400,
      reason: "invalid_resource_type",
      resourceType: String(resourceType),
    });
    return jsonWithCors(
      { error: 'resourceType must be "image" or "video".' },
      { status: 400, allowedOrigin },
    );
  }

  if (typeof folder !== "string" || !folder.trim()) {
    logCloudinaryDiagnostic({
      route: "sign",
      event: "rejected",
      status: 400,
      reason: "missing_folder",
      resourceType,
    });
    return jsonWithCors(
      { error: "folder is required." },
      { status: 400, allowedOrigin },
    );
  }

  if (!isAllowedFolder(folder, resourceType)) {
    logCloudinaryDiagnostic({
      route: "sign",
      event: "rejected",
      status: 403,
      reason: "folder_not_allowed",
      resourceType,
      folder,
    });
    return jsonWithCors(
      { error: "Folder is not approved for this resource type." },
      { status: 403, allowedOrigin },
    );
  }

  let env;
  try {
    env = getCloudinaryServerEnv();
  } catch (error) {
    logCloudinaryDiagnostic({
      route: "sign",
      event: "misconfigured",
      status: 500,
      reason: "missing_env",
      resourceType,
      folder,
    });
    return jsonWithCors(
      {
        error:
          error instanceof Error
            ? error.message
            : "Cloudinary is not configured.",
      },
      { status: 500, allowedOrigin },
    );
  }

  const timestamp = Math.round(Date.now() / 1000);
  const allowedFormats = getAllowedFormats(resourceType).join(",");

  // Only server-controlled parameters are signed. Clients cannot inject
  // arbitrary upload options into the signature.
  const paramsToSign = {
    allowed_formats: allowedFormats,
    folder,
    timestamp,
  };

  const signature = createCloudinaryUploadSignature(
    paramsToSign,
    env.apiSecret,
  );

  const response: CloudinaryUploadSignResponse = {
    cloudName: env.cloudName,
    apiKey: env.apiKey,
    timestamp,
    signature,
    folder,
    resourceType,
    maxFileBytes:
      resourceType === "image" ? env.maxImageBytes : env.maxVideoBytes,
    allowedFormats: [...getAllowedFormats(resourceType)],
  };

  logCloudinaryDiagnostic({
    route: "sign",
    event: "signature_issued",
    status: 200,
    resourceType,
    folder,
  });

  return jsonWithCors(response, { status: 200, allowedOrigin });
}
