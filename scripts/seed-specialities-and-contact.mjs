/**
 * Migrate speciality procedures to structured objects, upsert approved
 * procedure lists, create the proctology speciality if missing, and set
 * the official contact email on Site Settings.
 *
 * Usage:
 *   node --env-file=.env.local scripts/seed-specialities-and-contact.mjs
 *
 * Auth: SANITY_API_WRITE_TOKEN, SANITY_AUTH_TOKEN, or Sanity CLI login token.
 */
import { createClient } from "next-sanity";
import { randomUUID } from "node:crypto";
import { existsSync, readFileSync } from "node:fs";
import { homedir } from "node:os";
import { join } from "node:path";

const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID;
const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET || "production";
const apiVersion = process.env.NEXT_PUBLIC_SANITY_API_VERSION || "2025-11-24";
const CONTACT_EMAIL = "drimran0918@yahoo.in";
/** Exact address + Maps URL from verified Google Business Profile. */
const CONTACT_ADDRESS =
  "Noora Hospital, HMT, Umerabad, Zainakote, Srinagar, Jammu and Kashmir 190012";
const CONTACT_MAPS_URL =
  "https://www.google.com/maps/place/Dr.+Imran+Abdullah+Khan/@34.1121909,74.7255274,17z/data=!3m1!4b1!4m6!3m5!1s0x38e18fef0549fd4f:0x57a8e9de4ef06904!8m2!3d34.1121909!4d74.7255274!16s%2Fg%2F11kpkbvg96?hl=en-GB";

const LAPAROSCOPIC_PROCEDURES = [
  { title: "Laparoscopic Gallbladder Surgery", subprocedures: [] },
  { title: "Laparoscopic Appendicectomy", subprocedures: [] },
  {
    title: "Laparoscopic Hernia Surgery",
    subprocedures: [
      "Laparoscopic Inguinal Hernia Surgery",
      "Laparoscopic Ventral Hernia Surgery",
    ],
  },
];

const HIATUS_HERNIA_PROCEDURES = [
  { title: "Laparoscopic Nissen Fundoplication", subprocedures: [] },
  { title: "Laparoscopic Toupet Fundoplication", subprocedures: [] },
];

const PROCTOLOGY_PROCEDURES = [
  { title: "Laser Hemorrhoid Surgery", subprocedures: [] },
  { title: "Laser Fistula Surgery", subprocedures: [] },
  { title: "Laser Pilonidal Sinus Surgery", subprocedures: [] },
  { title: "Laser Fissure Surgery", subprocedures: [] },
];

const HIATUS_SLUG = "laparoscopic-hiatus-hernia-surgery";

function key() {
  return randomUUID().replace(/-/g, "").slice(0, 12);
}

function toProcedureObjects(items) {
  return items.map((item) => ({
    _type: "specialityProcedure",
    _key: key(),
    title: item.title,
    subprocedures: (item.subprocedures || []).map((title) => ({
      _type: "specialityProcedureChild",
      _key: key(),
      title,
    })),
  }));
}

function migrateLegacyProcedures(procedures) {
  if (!Array.isArray(procedures) || procedures.length === 0) {
    return [];
  }

  return procedures
    .map((entry) => {
      if (typeof entry === "string") {
        const title = entry.trim();
        if (!title) return null;
        return {
          _type: "specialityProcedure",
          _key: key(),
          title,
          subprocedures: [],
        };
      }

      if (entry && typeof entry === "object" && entry.title) {
        const title = String(entry.title).trim();
        if (!title) return null;
        const children = Array.isArray(entry.subprocedures)
          ? entry.subprocedures
              .map((child) => {
                const childTitle =
                  typeof child === "string"
                    ? child.trim()
                    : child?.title?.trim();
                if (!childTitle) return null;
                return {
                  _type: "specialityProcedureChild",
                  _key: child._key || key(),
                  title: childTitle,
                };
              })
              .filter(Boolean)
          : [];

        return {
          _type: "specialityProcedure",
          _key: entry._key || key(),
          title,
          subprocedures: children,
        };
      }

      return null;
    })
    .filter(Boolean);
}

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

  const specialities = await client.fetch(
    `*[_type == "speciality"]{ _id, title, "slug": slug.current, procedures, order, summary, seo }`,
  );

  let migratedCount = 0;
  for (const doc of specialities) {
    const hasLegacyString = (doc.procedures || []).some(
      (item) => typeof item === "string",
    );
    if (!hasLegacyString) continue;

    const migrated = migrateLegacyProcedures(doc.procedures);
    await client.patch(doc._id).set({ procedures: migrated }).commit();
    migratedCount += 1;
    console.log(`Migrated legacy procedures for: ${doc.title || doc._id}`);
  }

  const laparoscopic = specialities.find(
    (doc) => doc.slug === "laparoscopic-surgery",
  );
  if (laparoscopic?._id) {
    await client
      .patch(laparoscopic._id)
      .set({
        procedures: toProcedureObjects(LAPAROSCOPIC_PROCEDURES),
        order: 1,
        seo: {
          ...(laparoscopic.seo || {}),
          _type: "seo",
          metaTitle:
            laparoscopic.seo?.metaTitle ||
            "Laparoscopic Surgery | The Surgeon House",
          metaDescription:
            "Laparoscopic Surgery with Dr. Imran Abdullah Khan at The Surgeon House, including gallbladder, appendicectomy and hernia procedures.",
        },
      })
      .commit();
    console.log("Updated Laparoscopic Surgery procedures.");
  } else {
    await client.create({
      _type: "speciality",
      title: "Laparoscopic Surgery",
      slug: { _type: "slug", current: "laparoscopic-surgery" },
      summary:
        "Minimally invasive approaches discussed with care — helping you understand options before decisions are made.",
      procedures: toProcedureObjects(LAPAROSCOPIC_PROCEDURES),
      order: 1,
      seo: {
        _type: "seo",
        metaTitle: "Laparoscopic Surgery | The Surgeon House",
        metaDescription:
          "Laparoscopic Surgery with Dr. Imran Abdullah Khan at The Surgeon House, including gallbladder, appendicectomy and hernia procedures.",
      },
    });
    console.log("Created Laparoscopic Surgery with procedures.");
  }

  // Refresh list after possible create
  const latestSpecialities = await client.fetch(
    `*[_type == "speciality"]{ _id, title, "slug": slug.current, procedures, order, summary, seo }`,
  );

  const existingHiatus = latestSpecialities.find(
    (doc) => doc.slug === HIATUS_SLUG,
  );
  if (existingHiatus?._id) {
    await client
      .patch(existingHiatus._id)
      .set({
        title: "Laparoscopic Hiatus Hernia Surgery",
        procedures: toProcedureObjects(HIATUS_HERNIA_PROCEDURES),
        order: 2,
        seo: {
          ...(existingHiatus.seo || {}),
          _type: "seo",
          metaTitle:
            existingHiatus.seo?.metaTitle ||
            "Laparoscopic Hiatus Hernia Surgery | The Surgeon House",
          metaDescription:
            "Laparoscopic Hiatus Hernia Surgery with Dr. Imran Abdullah Khan at The Surgeon House, including Nissen and Toupet fundoplication procedures.",
        },
      })
      .commit();
    console.log("Updated Laparoscopic Hiatus Hernia Surgery.");
  } else {
    await client.create({
      _type: "speciality",
      title: "Laparoscopic Hiatus Hernia Surgery",
      slug: { _type: "slug", current: HIATUS_SLUG },
      summary:
        "Laparoscopic hiatus hernia care introduced clearly — with space to discuss options before decisions are made.",
      procedures: toProcedureObjects(HIATUS_HERNIA_PROCEDURES),
      order: 2,
      seo: {
        _type: "seo",
        metaTitle:
          "Laparoscopic Hiatus Hernia Surgery | The Surgeon House",
        metaDescription:
          "Laparoscopic Hiatus Hernia Surgery with Dr. Imran Abdullah Khan at The Surgeon House, including Nissen and Toupet fundoplication procedures.",
      },
    });
    console.log("Created Laparoscopic Hiatus Hernia Surgery.");
  }

  const proctologySlug = "minimally-invasive-proctology-surgeries";
  const existingProctology = latestSpecialities.find(
    (doc) => doc.slug === proctologySlug,
  );

  if (existingProctology?._id) {
    await client
      .patch(existingProctology._id)
      .set({
        title: "Minimally Invasive Proctology Surgeries",
        procedures: toProcedureObjects(PROCTOLOGY_PROCEDURES),
        order: 6,
        seo: {
          ...(existingProctology.seo || {}),
          _type: "seo",
          metaTitle:
            existingProctology.seo?.metaTitle ||
            "Minimally Invasive Proctology Surgeries | The Surgeon House",
          metaDescription:
            existingProctology.seo?.metaDescription ||
            "Minimally Invasive Proctology Surgeries with Dr. Imran Abdullah Khan at The Surgeon House, including laser hemorrhoid, fistula, pilonidal sinus and fissure procedures.",
        },
      })
      .commit();
    console.log("Updated Minimally Invasive Proctology Surgeries.");
  } else {
    await client.create({
      _type: "speciality",
      title: "Minimally Invasive Proctology Surgeries",
      slug: { _type: "slug", current: proctologySlug },
      summary:
        "Minimally invasive proctology procedures discussed clearly — with room for questions before any decision.",
      procedures: toProcedureObjects(PROCTOLOGY_PROCEDURES),
      order: 6,
      seo: {
        _type: "seo",
        metaTitle:
          "Minimally Invasive Proctology Surgeries | The Surgeon House",
        metaDescription:
          "Minimally Invasive Proctology Surgeries with Dr. Imran Abdullah Khan at The Surgeon House, including laser hemorrhoid, fistula, pilonidal sinus and fissure procedures.",
      },
    });
    console.log("Created Minimally Invasive Proctology Surgeries.");
  }

  const settings = await client.fetch(
    `*[_type == "siteSettings"][0]{ _id, contactEmail, address, mapsUrl }`,
  );
  const contactFields = {
    contactEmail: CONTACT_EMAIL,
    address: CONTACT_ADDRESS,
    mapsUrl: CONTACT_MAPS_URL,
  };
  if (settings?._id) {
    await client.patch(settings._id).set(contactFields).commit();
    console.log("Updated Site Settings contact email, address, and Maps URL.");
  } else {
    await client.create({
      _type: "siteSettings",
      siteName: "The Surgeon House",
      ...contactFields,
    });
    console.log("Created Site Settings with contact email, address, and Maps URL.");
  }

  console.log(
    `Done. Migrated ${migratedCount} speciality document(s) with legacy string procedures.`,
  );
}

main().catch((error) => {
  console.error(error instanceof Error ? error.message : error);
  process.exit(1);
});
