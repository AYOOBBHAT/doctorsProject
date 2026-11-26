/**
 * Phase 1–2 only: locate folder external_id and inspect current roles.
 * Does NOT assign permissions. Never prints secrets.
 */
import { readFileSync } from "node:fs";

function loadEnvLocal() {
  const env = Object.fromEntries(
    readFileSync(".env.local", "utf8")
      .split(/\r?\n/)
      .filter(Boolean)
      .filter((line) => !line.startsWith("#"))
      .map((line) => {
        const index = line.indexOf("=");
        return [line.slice(0, index), line.slice(index + 1)];
      }),
  );

  const cloudName = env.CLOUDINARY_CLOUD_NAME;
  const apiKey = env.CLOUDINARY_API_KEY;
  const apiSecret = env.CLOUDINARY_API_SECRET;

  if (!cloudName || !apiKey || !apiSecret) {
    throw new Error("Missing Cloudinary credentials in .env.local");
  }

  return { cloudName, apiKey, apiSecret };
}

function maskApiKey(apiKey) {
  if (apiKey.length <= 8) return "***";
  return `${apiKey.slice(0, 4)}…${apiKey.slice(-4)}`;
}

function authHeader(apiKey, apiSecret) {
  return `Basic ${Buffer.from(`${apiKey}:${apiSecret}`).toString("base64")}`;
}

async function searchFolder(cloudName, apiKey, apiSecret, path) {
  const url = new URL(
    `https://api.cloudinary.com/v1_1/${cloudName}/folders/search`,
  );
  url.searchParams.set("expression", `path=${path}`);
  url.searchParams.set("max_results", "10");

  const response = await fetch(url, {
    headers: { Authorization: authHeader(apiKey, apiSecret) },
  });
  const payload = await response.json();

  if (!response.ok) {
    throw new Error(
      `Folder search failed (HTTP ${response.status}): ${JSON.stringify(payload)}`,
    );
  }

  return payload;
}

async function getRootFolders(cloudName, apiKey, apiSecret) {
  const url = new URL(`https://api.cloudinary.com/v1_1/${cloudName}/folders`);
  const response = await fetch(url, {
    headers: { Authorization: authHeader(apiKey, apiSecret) },
  });
  const payload = await response.json();

  if (!response.ok) {
    throw new Error(
      `Root folders failed (HTTP ${response.status}): ${JSON.stringify(payload)}`,
    );
  }

  return payload;
}

async function getFolderRoles(cloudName, apiKey, apiSecret, folderExternalId) {
  const url = new URL(
    `https://api.cloudinary.com/v1_1/${cloudName}/folder_operations/invite/${encodeURIComponent(folderExternalId)}`,
  );
  const response = await fetch(url, {
    headers: { Authorization: authHeader(apiKey, apiSecret) },
  });
  const payload = await response.json();

  if (!response.ok) {
    throw new Error(
      `Get folder roles failed (HTTP ${response.status}): ${JSON.stringify(payload)}`,
    );
  }

  return payload;
}

const TARGET_PATH = "the-surgeon-house";
const { cloudName, apiKey, apiSecret } = loadEnvLocal();

console.log("=== Phase 1: Locate folder ===");
console.log(`cloud_name=${cloudName}`);
console.log(`target_path=${TARGET_PATH}`);
console.log(`api_key_masked=${maskApiKey(apiKey)}`);

let folders = [];
try {
  const search = await searchFolder(cloudName, apiKey, apiSecret, TARGET_PATH);
  folders = search.folders ?? search.resources ?? [];
  console.log(`search_total_count=${search.total_count ?? folders.length}`);
} catch (error) {
  console.log(`search_error=${error instanceof Error ? error.message : error}`);
  console.log("Falling back to GET /folders (root listing)…");
  const root = await getRootFolders(cloudName, apiKey, apiSecret);
  folders = (root.folders ?? []).filter(
    (folder) => folder.path === TARGET_PATH || folder.name === TARGET_PATH,
  );
  console.log(`root_match_count=${folders.length}`);
}

if (!folders.length) {
  // Broader search token match as last resort
  const url = new URL(
    `https://api.cloudinary.com/v1_1/${cloudName}/folders/search`,
  );
  url.searchParams.set("expression", `path:${TARGET_PATH}`);
  url.searchParams.set("max_results", "20");
  const response = await fetch(url, {
    headers: { Authorization: authHeader(apiKey, apiSecret) },
  });
  const payload = await response.json();
  if (!response.ok) {
    throw new Error(
      `Broad folder search failed (HTTP ${response.status}): ${JSON.stringify(payload)}`,
    );
  }
  folders = payload.folders ?? [];
  console.log(`broad_search_count=${folders.length}`);
}

const exact = folders.find(
  (folder) => folder.path === TARGET_PATH || folder.name === TARGET_PATH,
);

if (!exact) {
  console.log("folders_found=");
  console.log(
    JSON.stringify(
      folders.map((folder) => ({
        name: folder.name,
        path: folder.path,
        external_id: folder.external_id,
      })),
      null,
      2,
    ),
  );
  throw new Error(`Could not locate folder path="${TARGET_PATH}"`);
}

const folderExternalId = exact.external_id;
if (!folderExternalId) {
  throw new Error("Folder found but external_id is missing");
}

console.log(
  JSON.stringify(
    {
      folder_path: exact.path ?? TARGET_PATH,
      folder_name: exact.name,
      folder_external_id: folderExternalId,
    },
    null,
    2,
  ),
);

console.log("\n=== Phase 2: Inspect current permissions ===");
const rolesPayload = await getFolderRoles(
  cloudName,
  apiKey,
  apiSecret,
  folderExternalId,
);

const sharedWith = rolesPayload.shared_with ?? [];
const apiKeyEntries = sharedWith.filter(
  (entry) => entry.type === "apiKey" && entry.id === apiKey,
);

console.log(`principals_on_folder=${sharedWith.length}`);
console.log(
  JSON.stringify(
    {
      shared_with_summary: sharedWith.map((entry) => ({
        type: entry.type,
        id_masked:
          entry.type === "apiKey" && typeof entry.id === "string"
            ? maskApiKey(entry.id)
            : typeof entry.id === "string"
              ? `${entry.id.slice(0, 6)}…`
              : entry.id,
        roles: (entry.roles ?? []).map((role) => ({
          id: role.id,
          name: role.name,
          inherited: role.inherited,
        })),
      })),
      current_api_key_has_folder_role: apiKeyEntries.length > 0,
      current_api_key_roles: apiKeyEntries.flatMap((entry) =>
        (entry.roles ?? []).map((role) => ({
          id: role.id,
          name: role.name,
          inherited: role.inherited,
        })),
      ),
    },
    null,
    2,
  ),
);

console.log("\n=== Phase 3: Prepared assignment (NOT EXECUTED) ===");
console.log(
  JSON.stringify(
    {
      method: "POST",
      path: `/folder_operations/invite/${folderExternalId}`,
      folder_path: exact.path ?? TARGET_PATH,
      folder_external_id: folderExternalId,
      principal: {
        id_masked: maskApiKey(apiKey),
        type: "apiKey",
      },
      operation: "add",
      roles: ["cld::role::folder::contributor"],
      note: "Awaiting explicit confirmation before POST",
    },
    null,
    2,
  ),
);
