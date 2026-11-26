"use client";

import type { PreviewProps } from "sanity";

type CloudinaryPreviewProps = PreviewProps & {
  mediaUrl?: string;
  resourceType?: "image" | "video";
};

export function CloudinaryPreview(props: CloudinaryPreviewProps) {
  const { mediaUrl, resourceType = "image", renderDefault } = props;

  if (!mediaUrl) {
    return renderDefault(props);
  }

  return renderDefault({
    ...props,
    media:
      resourceType === "video" ? (
        <span
          style={{
            display: "grid",
            placeItems: "center",
            width: "100%",
            height: "100%",
            background: "#172A3D",
            color: "#F7F8F5",
            fontSize: 10,
          }}
        >
          Video
        </span>
      ) : (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={mediaUrl}
          alt=""
          style={{ width: "100%", height: "100%", objectFit: "cover" }}
        />
      ),
  });
}
