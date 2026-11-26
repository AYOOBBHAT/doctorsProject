import Image from "next/image";
import type { ReactNode } from "react";

import { cn } from "@/lib/cn";
import type { CloudinaryImageAsset, SanityBlockContent } from "@/types/sanity";

type MarkDef = {
  _key?: string;
  _type?: string;
  href?: string;
};

type Span = {
  _type?: "span";
  _key?: string;
  text?: string;
  marks?: string[];
};

type Block = {
  _type?: string;
  _key?: string;
  style?: string;
  listItem?: "bullet" | "number";
  level?: number;
  children?: Span[];
  markDefs?: MarkDef[];
};

type ImageBlock = CloudinaryImageAsset & {
  _type?: "cloudinaryImage";
  _key?: string;
};

export type PortableTextProps = {
  value?: SanityBlockContent | null;
  className?: string;
};

function renderMarks(
  text: string,
  marks: string[] | undefined,
  markDefs: MarkDef[] | undefined,
): ReactNode {
  if (!marks?.length) return text;

  return marks.reduce<ReactNode>((node, mark) => {
    if (mark === "strong") return <strong key={`${mark}-${text}`}>{node}</strong>;
    if (mark === "em") return <em key={`${mark}-${text}`}>{node}</em>;

    const def = markDefs?.find((item) => item._key === mark);
    if (def?._type === "link" && def.href) {
      return (
        <a
          key={def._key}
          href={def.href}
          className="text-teal underline-offset-4 hover:text-bright-teal hover:underline"
        >
          {node}
        </a>
      );
    }

    return node;
  }, text);
}

function renderChildren(block: Block): ReactNode {
  return block.children?.map((child, index) => (
    <span key={child._key ?? index}>
      {renderMarks(child.text ?? "", child.marks, block.markDefs)}
    </span>
  ));
}

function renderImage(block: ImageBlock, key: string): ReactNode {
  if (!block.secureUrl) return null;

  const alt = block.alt?.trim() || "Article image";
  const caption = block.caption?.trim();

  return (
    <figure key={key} className="stack-sm my-2">
      <div className="overflow-hidden bg-background-muted">
        <Image
          src={block.secureUrl}
          alt={alt}
          width={block.width || 1400}
          height={block.height || 900}
          className="h-auto w-full object-cover"
          sizes="(max-width: 768px) 100vw, 720px"
        />
      </div>
      {caption ? (
        <figcaption className="text-small text-foreground-muted">
          {caption}
        </figcaption>
      ) : null}
    </figure>
  );
}

/**
 * Lightweight Portable Text renderer for doctor bio and article body.
 * Supports text blocks plus Cloudinary inline images from `blockContent`.
 */
export function PortableText({ value, className }: PortableTextProps) {
  if (!Array.isArray(value) || value.length === 0) return null;

  const blocks = value as Array<Block | ImageBlock>;
  const elements: ReactNode[] = [];
  let listBuffer: Block[] = [];
  let listType: "bullet" | "number" | null = null;

  const flushList = () => {
    if (!listBuffer.length || !listType) return;

    const ListTag = listType === "number" ? "ol" : "ul";
    elements.push(
      <ListTag
        key={`list-${listBuffer[0]?._key ?? elements.length}`}
        className={cn(
          "stack-sm pl-5 text-body text-foreground/90",
          listType === "number" ? "list-decimal" : "list-disc",
        )}
      >
        {listBuffer.map((item) => (
          <li key={item._key}>{renderChildren(item)}</li>
        ))}
      </ListTag>,
    );
    listBuffer = [];
    listType = null;
  };

  for (const block of blocks) {
    if (block._type === "cloudinaryImage") {
      flushList();
      const image = renderImage(
        block as ImageBlock,
        block._key ?? String(elements.length),
      );
      if (image) elements.push(image);
      continue;
    }

    if (block._type !== "block") continue;

    const textBlock = block as Block;

    if (textBlock.listItem) {
      if (listType && listType !== textBlock.listItem) flushList();
      listType = textBlock.listItem;
      listBuffer.push(textBlock);
      continue;
    }

    flushList();

    const content = renderChildren(textBlock);
    const key = textBlock._key ?? String(elements.length);

    switch (textBlock.style) {
      case "h2":
        elements.push(
          <h2 key={key} className="font-heading text-title text-foreground">
            {content}
          </h2>,
        );
        break;
      case "h3":
        elements.push(
          <h3
            key={key}
            className="font-heading text-lg font-medium text-foreground"
          >
            {content}
          </h3>,
        );
        break;
      case "blockquote":
        elements.push(
          <blockquote
            key={key}
            className="border-l-2 border-teal pl-5 text-lead text-foreground-muted"
          >
            {content}
          </blockquote>,
        );
        break;
      default:
        elements.push(
          <p key={key} className="text-body text-foreground/90">
            {content}
          </p>,
        );
    }
  }

  flushList();

  if (!elements.length) return null;

  return <div className={cn("stack-md", className)}>{elements}</div>;
}
