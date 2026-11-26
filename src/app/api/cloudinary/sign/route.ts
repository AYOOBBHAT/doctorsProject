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

type SignBody = {
  resourceType?: unknown;
  folder?: unknown;
};

function isResourceType(value: unknown): value is CloudinaryResourceType {
  return value === "image" || value === "video";
}

/**
 * POST /api/cloudinary/sign
 *
 * Returns a short-lived signed upload payload.
 * The API secret never leaves the server.
 * Clients may only request an allowed folder + resource type.
 */
export async function POST(request: Request) {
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
    return NextResponse.json({ error: "Invalid JSON body." }, { status: 400 });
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
    return NextResponse.json(
      { error: "resourceType must be \"image\" or \"video\"." },
      { status: 400 },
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
    return NextResponse.json(
      { error: "folder is required." },
      { status: 400 },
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
    return NextResponse.json(
      { error: "Folder is not approved for this resource type." },
      { status: 403 },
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
    return NextResponse.json(
      {
        error:
          error instanceof Error
            ? error.message
            : "Cloudinary is not configured.",
      },
      { status: 500 },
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

  return NextResponse.json(response);
}
