import type { StructureResolver } from "sanity/structure";

/**
 * Desk structure — keeps Site Settings as a singleton
 * and groups editorial content clearly.
 */
export const structure: StructureResolver = (S) =>
  S.list()
    .title("Content")
    .items([
      S.listItem()
        .title("Site Settings")
        .id("siteSettings")
        .child(
          S.document()
            .schemaType("siteSettings")
            .documentId("siteSettings")
            .title("Site Settings"),
        ),
      S.divider(),
      S.documentTypeListItem("doctor").title("Doctors"),
      S.documentTypeListItem("speciality").title("Specialities"),
      S.documentTypeListItem("service").title("Service pages"),
      S.divider(),
      S.documentTypeListItem("post").title("Blog Posts"),
      S.documentTypeListItem("category").title("Categories"),
      S.divider(),
      S.documentTypeListItem("video").title("Videos"),
      S.documentTypeListItem("portfolio").title("Portfolio"),
      S.documentTypeListItem("faq").title("FAQs"),
    ]);
