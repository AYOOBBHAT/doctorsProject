"use client";

import { Suspense, useCallback, useMemo, useRef, useState } from "react";
import { set, unset, type ObjectInputProps, type ObjectSchemaType } from "sanity";

import {
  CLOUDINARY_FOLDER_LABELS,
  getFoldersForResourceType,
  type CloudinaryFolder,
  type CloudinaryResourceType,
} from "@/lib/cloudinary";
import {
  CloudinaryUploadError,
  formatUploadError,
  stageLabel,
  type UploadStage,
} from "@/lib/cloudinary/errors";
import type { CloudinaryAssetListItem } from "@/lib/cloudinary/types";

import { CloudinaryInputFallback } from "./CloudinaryInputFallback";
import { uploadToCloudinary } from "./uploadClient";

type CloudinaryFieldOptions = {
  folder?: CloudinaryFolder;
  resourceType?: CloudinaryResourceType;
};

type CloudinaryMediaValue = {
  _type?: string;
  publicId?: string;
  secureUrl?: string;
  resourceType?: CloudinaryResourceType;
  format?: string;
  width?: number;
  height?: number;
  bytes?: number;
  duration?: number;
  version?: number;
  folder?: string;
  alt?: string;
  caption?: string;
  title?: string;
  description?: string;
  thumbnailUrl?: string;
};

const fieldStyle: React.CSSProperties = {
  display: "flex",
  flexDirection: "column",
  gap: 8,
};

const labelStyle: React.CSSProperties = {
  fontSize: 13,
  fontWeight: 600,
};

const inputStyle: React.CSSProperties = {
  width: "100%",
  padding: "8px 10px",
  borderRadius: 4,
  border: "1px solid #cbd5e1",
  font: "inherit",
};

const buttonStyle: React.CSSProperties = {
  padding: "8px 12px",
  borderRadius: 4,
  border: "1px solid #cbd5e1",
  background: "#fff",
  cursor: "pointer",
  font: "inherit",
};

function readOptions(schemaType: ObjectSchemaType): CloudinaryFieldOptions {
  return (schemaType.options ?? {}) as CloudinaryFieldOptions;
}

function CloudinaryMediaInputInner(props: ObjectInputProps) {
  const { value, onChange, schemaType, readOnly } = props;
  const options = readOptions(schemaType);
  const resourceType: CloudinaryResourceType =
    options.resourceType ??
    (schemaType.name === "cloudinaryVideo" ? "video" : "image");

  const folders = useMemo(
    () => getFoldersForResourceType(resourceType),
    [resourceType],
  );

  const current = useMemo(
    () => (value ?? {}) as CloudinaryMediaValue,
    [value],
  );

  const [folder, setFolder] = useState<CloudinaryFolder>(
    (current.folder as CloudinaryFolder) || options.folder || folders[0],
  );
  const [progress, setProgress] = useState<number | null>(null);
  const [stage, setStage] = useState<UploadStage | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isUploading, setIsUploading] = useState(false);
  const [isBrowsing, setIsBrowsing] = useState(false);
  const [assets, setAssets] = useState<CloudinaryAssetListItem[]>([]);
  const [browseError, setBrowseError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const uploadLockRef = useRef(false);

  const accept =
    resourceType === "image"
      ? "image/jpeg,image/png,image/webp,image/avif,image/gif"
      : "video/mp4,video/webm,video/quicktime";

  const patchMetadata = useCallback(
    (field: keyof CloudinaryMediaValue, nextValue: string) => {
      if (!current.publicId) return;
      onChange(
        set({
          ...current,
          _type: schemaType.name,
          [field]: nextValue || undefined,
        }),
      );
    },
    [current, onChange, schemaType.name],
  );

  const applyAsset = useCallback(
    (asset: {
      publicId: string;
      secureUrl: string;
      resourceType: CloudinaryResourceType;
      format?: string;
      width?: number;
      height?: number;
      bytes?: number;
      duration?: number;
      version?: number;
      folder?: string;
      thumbnailUrl?: string;
    }) => {
      try {
        onChange(
          set({
            _type: schemaType.name,
            publicId: asset.publicId,
            secureUrl: asset.secureUrl,
            resourceType: asset.resourceType,
            format: asset.format,
            width: asset.width,
            height: asset.height,
            bytes: asset.bytes,
            duration: asset.duration,
            version: asset.version,
            folder: asset.folder ?? folder,
            alt: current.alt,
            caption: current.caption,
            title: current.title,
            description: current.description,
            thumbnailUrl: asset.thumbnailUrl,
          }),
        );
      } catch (saveError) {
        throw new CloudinaryUploadError(
          "sanity-save",
          saveError instanceof Error
            ? saveError.message
            : "Could not write media metadata into the Sanity document.",
        );
      }
    },
    [
      current.alt,
      current.caption,
      current.description,
      current.title,
      folder,
      onChange,
      schemaType.name,
    ],
  );

  const handleUpload = useCallback(
    async (file: File | undefined) => {
      if (readOnly || uploadLockRef.current) return;

      if (!file) {
        setError(
          formatUploadError(
            new CloudinaryUploadError(
              "file-selection",
              "No file was selected.",
            ),
          ),
        );
        return;
      }

      uploadLockRef.current = true;
      setIsUploading(true);
      setError(null);
      setProgress(0);
      setStage("validation");

      try {
        setStage("signature");
        const result = await uploadToCloudinary({
          file,
          resourceType,
          folder,
          onProgress: (percent) => {
            setStage("cloudinary-upload");
            setProgress(percent);
          },
        });

        setStage("sanity-save");
        const thumbnailUrl =
          resourceType === "video"
            ? result.secure_url.replace(
                "/video/upload/",
                "/video/upload/so_0,w_640,c_fill,q_auto,f_auto/",
              )
            : undefined;

        applyAsset({
          publicId: result.public_id,
          secureUrl: result.secure_url,
          resourceType,
          format: result.format,
          width: result.width,
          height: result.height,
          bytes: result.bytes,
          duration: result.duration,
          version: result.version,
          folder: result.folder ?? folder,
          thumbnailUrl,
        });
      } catch (uploadError) {
        setError(formatUploadError(uploadError));
      } finally {
        setIsUploading(false);
        setProgress(null);
        setStage(null);
        uploadLockRef.current = false;
        if (fileInputRef.current) {
          fileInputRef.current.value = "";
        }
      }
    },
    [applyAsset, folder, readOnly, resourceType],
  );

  const loadAssets = useCallback(async () => {
    setIsBrowsing(true);
    setBrowseError(null);

    try {
      const response = await fetch(
        `/api/cloudinary/assets?resourceType=${resourceType}&folder=${encodeURIComponent(folder)}`,
      );
      const payload = (await response.json()) as {
        assets?: CloudinaryAssetListItem[];
        error?: string;
      };

      if (!response.ok) {
        throw new Error(
          payload.error ??
            `Unable to load Cloudinary assets (HTTP ${response.status}).`,
        );
      }

      setAssets(payload.assets ?? []);
    } catch (browseErr) {
      setBrowseError(
        browseErr instanceof Error
          ? browseErr.message
          : "Unable to load assets.",
      );
      setAssets([]);
    }
  }, [folder, resourceType]);

  const clearValue = useCallback(() => {
    onChange(unset());
    setError(null);
  }, [onChange]);

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
      <div style={fieldStyle}>
        <label style={labelStyle} htmlFor={`${schemaType.name}-folder`}>
          Cloudinary folder
        </label>
        <select
          id={`${schemaType.name}-folder`}
          value={folder}
          disabled={readOnly || isUploading}
          style={inputStyle}
          onChange={(event) =>
            setFolder(event.currentTarget.value as CloudinaryFolder)
          }
        >
          {folders.map((item) => (
            <option key={item} value={item}>
              {CLOUDINARY_FOLDER_LABELS[item]}
            </option>
          ))}
        </select>
      </div>

      {current.secureUrl ? (
        <div
          style={{
            border: "1px solid #e2e8f0",
            borderRadius: 6,
            padding: 12,
          }}
        >
          {resourceType === "image" ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={current.secureUrl}
              alt={current.alt || "Cloudinary image preview"}
              style={{
                display: "block",
                width: "100%",
                maxHeight: 280,
                objectFit: "contain",
                background: "#101C2C",
                borderRadius: 4,
              }}
            />
          ) : (
            <video
              src={current.secureUrl}
              controls
              preload="metadata"
              poster={current.thumbnailUrl}
              style={{
                display: "block",
                width: "100%",
                maxHeight: 280,
                background: "#101C2C",
                borderRadius: 4,
              }}
            />
          )}
          <p style={{ margin: "8px 0 0", fontSize: 12, color: "#64748b" }}>
            {current.publicId}
            {current.format ? ` · ${current.format}` : ""}
            {current.width && current.height
              ? ` · ${current.width}×${current.height}`
              : ""}
          </p>
        </div>
      ) : (
        <div
          style={{
            border: "1px dashed #c5a46d",
            borderRadius: 6,
            padding: 16,
            color: "#64748b",
            fontSize: 13,
          }}
        >
          No {resourceType} selected yet.
        </div>
      )}

      <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
        <button
          type="button"
          style={buttonStyle}
          disabled={readOnly || isUploading}
          onClick={() => fileInputRef.current?.click()}
        >
          {isUploading ? "Uploading…" : "Upload"}
        </button>
        <button
          type="button"
          style={buttonStyle}
          disabled={readOnly || isUploading}
          onClick={() => {
            void loadAssets();
          }}
        >
          Browse folder
        </button>
        {current.publicId ? (
          <button
            type="button"
            style={{ ...buttonStyle, color: "#b91c1c" }}
            disabled={readOnly || isUploading}
            onClick={clearValue}
          >
            Remove
          </button>
        ) : null}
      </div>

      <input
        ref={fileInputRef}
        type="file"
        accept={accept}
        hidden
        disabled={readOnly || isUploading}
        onChange={(event) => {
          void handleUpload(event.currentTarget.files?.[0]);
        }}
      />

      {isUploading && stage ? (
        <p style={{ margin: 0, fontSize: 13, color: "#64748b" }}>
          Stage: {stageLabel(stage)}
          {progress !== null ? ` · ${progress}%` : ""}
        </p>
      ) : null}

      {error ? (
        <div
          role="alert"
          style={{
            margin: 0,
            padding: 12,
            borderRadius: 6,
            background: "#fef2f2",
            color: "#991b1b",
            fontSize: 13,
            lineHeight: 1.45,
            border: "1px solid #fecaca",
          }}
        >
          {error}
        </div>
      ) : null}

      {isBrowsing ? (
        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          <strong style={{ fontSize: 13 }}>
            Assets in {CLOUDINARY_FOLDER_LABELS[folder]}
          </strong>
          {browseError ? (
            <p
              role="alert"
              style={{ margin: 0, color: "#991b1b", fontSize: 13 }}
            >
              {browseError}
            </p>
          ) : null}
          {assets.length === 0 && !browseError ? (
            <p style={{ margin: 0, color: "#64748b", fontSize: 13 }}>
              No assets found in this folder yet.
            </p>
          ) : (
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fill, minmax(120px, 1fr))",
                gap: 8,
              }}
            >
              {assets.map((asset) => (
                <button
                  key={asset.publicId}
                  type="button"
                  style={{
                    ...buttonStyle,
                    padding: 8,
                    textAlign: "left",
                  }}
                  onClick={() => {
                    try {
                      applyAsset({
                        ...asset,
                        thumbnailUrl:
                          resourceType === "video"
                            ? asset.secureUrl.replace(
                                "/video/upload/",
                                "/video/upload/so_0,w_640,c_fill,q_auto,f_auto/",
                              )
                            : undefined,
                      });
                      setIsBrowsing(false);
                      setError(null);
                    } catch (selectError) {
                      setError(formatUploadError(selectError));
                    }
                  }}
                >
                  {resourceType === "image" ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={asset.secureUrl}
                      alt={asset.publicId}
                      style={{
                        width: "100%",
                        height: 88,
                        objectFit: "cover",
                        borderRadius: 4,
                      }}
                    />
                  ) : (
                    <div
                      style={{
                        height: 88,
                        display: "grid",
                        placeItems: "center",
                        background: "#172A3D",
                        color: "#F7F8F5",
                        borderRadius: 4,
                        fontSize: 12,
                      }}
                    >
                      Video
                    </div>
                  )}
                  <span
                    style={{
                      display: "block",
                      marginTop: 6,
                      fontSize: 11,
                      color: "#64748b",
                      overflow: "hidden",
                      textOverflow: "ellipsis",
                      whiteSpace: "nowrap",
                    }}
                  >
                    {asset.publicId.split("/").pop()}
                  </span>
                </button>
              ))}
            </div>
          )}
          <button
            type="button"
            style={{ ...buttonStyle, alignSelf: "flex-start" }}
            onClick={() => setIsBrowsing(false)}
          >
            Close browser
          </button>
        </div>
      ) : null}

      {current.publicId && resourceType === "image" ? (
        <>
          <div style={fieldStyle}>
            <label style={labelStyle} htmlFor={`${schemaType.name}-alt`}>
              Alt text
            </label>
            <input
              id={`${schemaType.name}-alt`}
              style={inputStyle}
              value={current.alt ?? ""}
              disabled={readOnly}
              onChange={(event) =>
                patchMetadata("alt", event.currentTarget.value)
              }
            />
          </div>
          <div style={fieldStyle}>
            <label style={labelStyle} htmlFor={`${schemaType.name}-caption`}>
              Caption
            </label>
            <input
              id={`${schemaType.name}-caption`}
              style={inputStyle}
              value={current.caption ?? ""}
              disabled={readOnly}
              onChange={(event) =>
                patchMetadata("caption", event.currentTarget.value)
              }
            />
          </div>
        </>
      ) : null}

      {current.publicId && resourceType === "video" ? (
        <>
          <div style={fieldStyle}>
            <label style={labelStyle} htmlFor={`${schemaType.name}-title`}>
              Title
            </label>
            <input
              id={`${schemaType.name}-title`}
              style={inputStyle}
              value={current.title ?? ""}
              disabled={readOnly}
              onChange={(event) =>
                patchMetadata("title", event.currentTarget.value)
              }
            />
          </div>
          <div style={fieldStyle}>
            <label
              style={labelStyle}
              htmlFor={`${schemaType.name}-description`}
            >
              Description
            </label>
            <textarea
              id={`${schemaType.name}-description`}
              style={{ ...inputStyle, minHeight: 84, resize: "vertical" }}
              value={current.description ?? ""}
              disabled={readOnly}
              onChange={(event) =>
                patchMetadata("description", event.currentTarget.value)
              }
            />
          </div>
        </>
      ) : null}
    </div>
  );
}

/**
 * Custom Cloudinary input with its own Suspense boundary so Studio does not
 * fall back to a generic skeleton (Studio 6+ no longer wraps each input).
 */
export function CloudinaryMediaInput(props: ObjectInputProps) {
  return (
    <Suspense fallback={<CloudinaryInputFallback />}>
      <CloudinaryMediaInputInner {...props} />
    </Suspense>
  );
}
