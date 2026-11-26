import { NextResponse } from "next/server";

import {
  isAllowedFolder,
  type CloudinaryResourceType,
} from "@/lib/cloudinary";
import { getCloudinaryServerEnv } from "@/lib/cloudinary/env";
import { logCloudinaryDiagnostic } from "@/lib/cloudinary/log";
import type { CloudinaryAssetListItem } from "@/lib/cloudinary/types";

export const runtime = "nodejs";

function isResourceType(value: string | null): value is CloudinaryResourceType {
  return value === "image" || value === "video";
}

type CloudinaryAdminResource = {
  public_id?: string;
  secure_url?: string;
  resource_type?: string;
  format?: string;
  width?: number;
  height?: number;
  bytes?: number;
  duration?: number;
  version?: number;
  folder?: string;
  created_at?: string;
};

/**
 * GET /api/cloudinary/assets?resourceType=image&folder=...
 *
 * Lists previously uploaded assets in an approved folder (Admin API).
 * Credentials stay server-side.
 */
export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const resourceTypeParam = searchParams.get("resourceType");
  const folder = searchParams.get("folder");
  const maxResults = Math.min(
    Number.parseInt(searchParams.get("maxResults") ?? "24", 10) || 24,
    50,
  );

  if (!isResourceType(resourceTypeParam)) {
    logCloudinaryDiagnostic({
      route: "assets",
      event: "rejected",
      status: 400,
      reason: "invalid_resource_type",
      resourceType: String(resourceTypeParam),
    });
    return NextResponse.json(
      { error: "resourceType must be \"image\" or \"video\"." },
      { status: 400 },
    );
  }

  if (!folder || !isAllowedFolder(folder, resourceTypeParam)) {
    logCloudinaryDiagnostic({
      route: "assets",
      event: "rejected",
      status: 403,
      reason: "folder_not_allowed",
      resourceType: resourceTypeParam,
      folder: folder ?? undefined,
    });
    return NextResponse.json(
      { error: "Folder is not approved for this resource type." },
      { status: 403 },
    );
  }

  let env;
  try {
    env = getCloudinaryServerEnv();
  } catch {
    logCloudinaryDiagnostic({
      route: "assets",
      event: "misconfigured",
      status: 500,
      reason: "missing_env",
      resourceType: resourceTypeParam,
      folder,
    });
    return NextResponse.json(
      { error: "Cloudinary is not configured." },
      { status: 500 },
    );
  }

  const url = new URL(
    `https://api.cloudinary.com/v1_1/${env.cloudName}/resources/${resourceTypeParam}/upload`,
  );
  url.searchParams.set("prefix", `${folder}/`);
  url.searchParams.set("max_results", String(maxResults));

  const auth = Buffer.from(`${env.apiKey}:${env.apiSecret}`).toString("base64");

  const cloudinaryResponse = await fetch(url, {
    headers: {
      Authorization: `Basic ${auth}`,
    },
    cache: "no-store",
  });

  if (!cloudinaryResponse.ok) {
    logCloudinaryDiagnostic({
      route: "assets",
      event: "cloudinary_list_failed",
      status: cloudinaryResponse.status,
      reason: "admin_api_error",
      resourceType: resourceTypeParam,
      folder,
    });
    return NextResponse.json(
      { error: "Unable to list Cloudinary assets." },
      { status: 502 },
    );
  }

  const payload = (await cloudinaryResponse.json()) as {
    resources?: CloudinaryAdminResource[];
  };

  const assets: CloudinaryAssetListItem[] = (payload.resources ?? [])
    .filter((resource) => resource.public_id && resource.secure_url)
    .map((resource) => ({
      publicId: resource.public_id as string,
      secureUrl: resource.secure_url as string,
      resourceType: resourceTypeParam,
      format: resource.format,
      width: resource.width,
      height: resource.height,
      bytes: resource.bytes,
      duration: resource.duration,
      version: resource.version,
      folder: resource.folder ?? folder,
      createdAt: resource.created_at,
    }));

  logCloudinaryDiagnostic({
    route: "assets",
    event: "listed",
    status: 200,
    resourceType: resourceTypeParam,
    folder,
    assetCount: assets.length,
  });

  return NextResponse.json({ assets });
}
