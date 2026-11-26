/**
 * Seed verified doctor credentials from the approved resume into Sanity.
 *
 * Fields updated on the primary `doctor` document:
 * - professionalTitle
 * - qualifications
 * - experience
 * - training
 * - memberships
 * - affiliations
 *
 * Usage:
 *   node --env-file=.env.local scripts/seed-doctor-credentials.mjs
 *
 * Auth: SANITY_API_WRITE_TOKEN (Editor/Admin token from sanity.io/manage),
 * or a Sanity CLI login token that is a member of this project.
 *
 * Note: CLI `sanity login` alone is not enough if that account is not
 * invited to project 77b61bck.
 */
import { createClient } from "next-sanity";
import { readFileSync, existsSync } from "node:fs";
import { homedir } from "node:os";
import { join } from "node:path";

const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID;
const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET || "production";
const apiVersion = process.env.NEXT_PUBLIC_SANITY_API_VERSION || "2025-11-24";

/** Verified entries taken from the provided resume PDF only. */
const CREDENTIALS = {
  professionalTitle: "General & Minimal Access Surgeon",
  qualifications: [
    "MBBS (GMC Srinagar)",
    "MS (GMC Srinagar)",
    "FNB Minimal Access Surgery (GEM Hospital and Research Centre, Coimbatore, Tamil Nadu)",
  ],
  experience: [
    "12 years of experience",
    "Consultant and Head, General, Minimal Access and Bariatric Surgery, Noora Hospital, Srinagar, J&K",
    "Ex Senior Consultant, General, Minimal Access and Bariatric Surgery, Paras Health, Srinagar, J&K",
    "Ex Consultant and Head, General and Minimal Access Surgery, RMC Hospital",
  ],
  training: [
    "FNB – Minimal Access Surgery, GEM Hospital & Research Centre, Coimbatore (2018 – 2020)",
    "MS – General Surgery, Government Medical College, Srinagar (2012 – 2015)",
    "MBBS, Government Medical College, Srinagar (2005 – 2010)",
    "Senior Resident – General Surgery, Guru Teg Bahadur Hospital & UCMS, Delhi (Dec 2015 – Mar 2018)",
    "Rotatory Internship, Government Medical College, Srinagar (2010 – 2011)",
  ],
  memberships: [
    "Life Member – Association of Surgeons of India (ASI)",
    "Life Member – Association of Minimal Access Surgeons of India (AMASI)",
  ],
  affiliations: [
    "Noora Hospital, Srinagar, J&K",
    "Paras Health, Srinagar, J&K",
    "RMC Hospital, Tohana, Haryana",
  ],
};

function readCliToken() {
  const configPath = join(homedir(), ".config", "sanity", "config.json");
  if (!existsSync(configPath)) return null;
  try {
    const config = JSON.parse(readFileSync(configPath, "utf8"));
    return config?.authToken || config?.token || null;
  } catch {
    return null;
  }
}

function requireEnv() {
  if (!projectId) {
    throw new Error("Missing NEXT_PUBLIC_SANITY_PROJECT_ID");
  }
  const token =
    process.env.SANITY_API_WRITE_TOKEN ||
    process.env.SANITY_AUTH_TOKEN ||
    readCliToken();
  if (!token) {
    throw new Error(
      "Missing Sanity write token. Set SANITY_API_WRITE_TOKEN or run `pnpm sanity login`.",
    );
  }
  return token;
}

async function main() {
  const token = requireEnv();
  const client = createClient({
    projectId,
    dataset,
    apiVersion,
    token,
    useCdn: false,
  });

  const doctor = await client.fetch(
    `*[_type == "doctor"] | order(name asc)[0]{ _id, name }`,
  );

  if (!doctor?._id) {
    throw new Error(
      'No doctor document found. Create one in Sanity Studio first (Doctors).',
    );
  }

  console.log(`Updating doctor: ${doctor.name || doctor._id}`);

  await client
    .patch(doctor._id)
    .set({
      professionalTitle: CREDENTIALS.professionalTitle,
      qualifications: CREDENTIALS.qualifications,
      experience: CREDENTIALS.experience,
      training: CREDENTIALS.training,
      memberships: CREDENTIALS.memberships,
      affiliations: CREDENTIALS.affiliations,
    })
    .commit();

  console.log("Credentials written to Sanity doctor document.");
  console.log(
    JSON.stringify(
      {
        professionalTitle: CREDENTIALS.professionalTitle,
        qualifications: CREDENTIALS.qualifications.length,
        experience: CREDENTIALS.experience.length,
        training: CREDENTIALS.training.length,
        memberships: CREDENTIALS.memberships.length,
        affiliations: CREDENTIALS.affiliations.length,
      },
      null,
      2,
    ),
  );
}

main().catch((error) => {
  console.error(error.message || error);
  process.exit(1);
});
