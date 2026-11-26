import { client } from "@/sanity/lib/client";
import { latestPostsQuery, latestVideosQuery } from "@/sanity/lib/queries";
import type { Post, Video } from "@/types/sanity";

export async function getLatestInsights(): Promise<Post[]> {
  try {
    const posts = await client.fetch<Post[]>(latestPostsQuery);
    return Array.isArray(posts) ? posts : [];
  } catch {
    return [];
  }
}

export async function getLatestVideos(): Promise<Video[]> {
  try {
    const videos = await client.fetch<Video[]>(latestVideosQuery);
    return Array.isArray(videos) ? videos : [];
  } catch {
    return [];
  }
}
