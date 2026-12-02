import { videosPageContent } from "@/config/videosPage";
import { client } from "@/sanity/lib/client";
import {
  featuredVideoQuery,
  latestVideosQuery,
  publishedVideoSlugsQuery,
  publishedVideosCountQuery,
  publishedVideosPageQuery,
  relatedVideosQuery,
  videoBySlugQuery,
} from "@/sanity/lib/queries";
import type { Video } from "@/types/sanity";

export type VideosListParams = {
  page?: number | null;
};

export type VideosListResult = {
  videos: Video[];
  featured: Video | null;
  page: number;
  pageSize: number;
  total: number;
  totalPages: number;
};

function normalisePage(value: number | null | undefined): number {
  if (typeof value !== "number" || !Number.isFinite(value) || value < 1) {
    return 1;
  }
  return Math.floor(value);
}

export async function getFeaturedVideo(): Promise<Video | null> {
  try {
    const video = await client.fetch<Video | null>(featuredVideoQuery);
    return video?._id ? video : null;
  } catch {
    return null;
  }
}

export async function getVideosList(
  params: VideosListParams = {},
): Promise<VideosListResult> {
  const pageSize = videosPageContent.pageSize;
  const page = normalisePage(params.page ?? 1);

  let featured: Video | null = null;
  if (page === 1) {
    featured = await getFeaturedVideo();
  }

  const excludeId = featured?._id ?? "";

  try {
    const [total, videos] = await Promise.all([
      client.fetch<number>(publishedVideosCountQuery, { excludeId }),
      client.fetch<Video[]>(publishedVideosPageQuery, {
        excludeId,
        start: (page - 1) * pageSize,
        end: page * pageSize,
      }),
    ]);

    const safeTotal = typeof total === "number" ? total : 0;
    const totalPages = Math.max(1, Math.ceil(safeTotal / pageSize));
    const safePage = Math.min(page, totalPages);

    if (safePage !== page && safeTotal > 0) {
      const lastPageVideos = await client.fetch<Video[]>(
        publishedVideosPageQuery,
        {
          excludeId,
          start: (safePage - 1) * pageSize,
          end: safePage * pageSize,
        },
      );

      return {
        videos: Array.isArray(lastPageVideos) ? lastPageVideos : [],
        featured,
        page: safePage,
        pageSize,
        total: safeTotal,
        totalPages,
      };
    }

    return {
      videos: Array.isArray(videos) ? videos : [],
      featured,
      page: safePage,
      pageSize,
      total: safeTotal,
      totalPages,
    };
  } catch {
    return {
      videos: [],
      featured,
      page: 1,
      pageSize,
      total: 0,
      totalPages: 1,
    };
  }
}

export async function getPublishedVideoBySlug(
  slug: string,
): Promise<Video | null> {
  try {
    const video = await client.fetch<Video | null>(videoBySlugQuery, { slug });
    return video?._id ? video : null;
  } catch {
    return null;
  }
}

export async function getRelatedVideos(
  video: Video,
  limit = 3,
): Promise<Video[]> {
  const specialityId = video.speciality?._id ?? "";

  try {
    let related = await client.fetch<Video[]>(relatedVideosQuery, {
      videoId: video._id,
      specialityId,
    });

    if (
      (!Array.isArray(related) || related.length === 0) &&
      specialityId
    ) {
      related = await client.fetch<Video[]>(relatedVideosQuery, {
        videoId: video._id,
        specialityId: "",
      });
    }

    return Array.isArray(related) ? related.slice(0, limit) : [];
  } catch {
    return [];
  }
}

export async function getPublishedVideoSlugs(): Promise<string[]> {
  try {
    const rows = await client.fetch<Array<{ slug?: string }>>(
      publishedVideoSlugsQuery,
    );
    if (!Array.isArray(rows)) return [];
    return rows
      .map((row) => row.slug?.trim())
      .filter((slug): slug is string => Boolean(slug));
  } catch {
    return [];
  }
}

export function getVideoHref(video: Pick<Video, "slug">): string | null {
  const slug = video.slug?.current?.trim();
  return slug ? `/videos/${slug}` : null;
}

export function hasPlayableVideo(video: Pick<Video, "media">): boolean {
  const url = video.media?.secureUrl?.trim();
  return Boolean(url?.startsWith("https://"));
}

/** Latest published videos for homepage approach / education previews. */
export async function getLatestVideos(): Promise<Video[]> {
  try {
    const videos = await client.fetch<Video[]>(latestVideosQuery);
    return Array.isArray(videos) ? videos : [];
  } catch {
    return [];
  }
}
