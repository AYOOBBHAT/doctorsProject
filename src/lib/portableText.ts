import type { SanityBlockContent } from "@/types/sanity";

/**
 * True when Portable Text has at least one block with renderable text.
 */
export function hasPortableTextContent(
  value: SanityBlockContent | null | undefined,
): boolean {
  if (!Array.isArray(value) || value.length === 0) return false;

  return value.some((block) => {
    if (!block || typeof block !== "object") return false;
    const children = (block as { children?: unknown }).children;
    if (!Array.isArray(children)) return false;
    return children.some((child) => {
      if (!child || typeof child !== "object") return false;
      const text = (child as { text?: unknown }).text;
      return typeof text === "string" && text.trim().length > 0;
    });
  });
}
