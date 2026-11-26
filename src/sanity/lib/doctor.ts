import { client } from "@/sanity/lib/client";
import { doctorQuery } from "@/sanity/lib/queries";
import type { Doctor } from "@/types/sanity";

/**
 * Fetch the primary published doctor profile for public pages.
 * Returns null when no document exists or the request fails.
 */
export async function getDoctorProfile(): Promise<Doctor | null> {
  try {
    const doctor = await client.fetch<Doctor | null>(doctorQuery);
    return doctor;
  } catch {
    return null;
  }
}
