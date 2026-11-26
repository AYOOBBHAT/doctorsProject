import type { CloudinaryResourceType } from "./folders";

export type CloudinaryUploadSignRequest = {
  resourceType: CloudinaryResourceType;
  folder: string;
};

export type CloudinaryUploadSignResponse = {
  cloudName: string;
  apiKey: string;
  timestamp: number;
  signature: string;
  folder: string;
  resourceType: CloudinaryResourceType;
  maxFileBytes: number;
  allowedFormats: string[];
};

export type CloudinaryUploadResult = {
  public_id: string;
  secure_url: string;
  resource_type: CloudinaryResourceType;
  format?: string;
  width?: number;
  height?: number;
  bytes?: number;
  duration?: number;
  version?: number;
  folder?: string;
  original_filename?: string;
};

export type CloudinaryAssetListItem = {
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
  createdAt?: string;
};
