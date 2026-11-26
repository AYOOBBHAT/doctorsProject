import { createClient } from "next-sanity";

const client = createClient({
  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID,
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET || "production",
  apiVersion: process.env.NEXT_PUBLIC_SANITY_API_VERSION || "2025-11-24",
  useCdn: true,
});

const doctor = await client.fetch(
  `*[_type == "doctor"] | order(name asc)[0]{
    _id,
    name,
    professionalTitle,
    qualifications,
    experience,
    training,
    memberships,
    affiliations
  }`,
);

console.log(JSON.stringify(doctor, null, 2));
