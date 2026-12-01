import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { ColorectalTreatmentView } from "@/components/colorectal/ColorectalTreatmentView";
import {
  getAllColorectalTreatmentSlugs,
  getColorectalTreatmentBySlug,
} from "@/config/colorectal";
import { siteConfig } from "@/config/site";
import { getPublicContactDetails } from "@/sanity/lib/siteSettings";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return getAllColorectalTreatmentSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const page = getColorectalTreatmentBySlug(slug);

  if (!page) {
    return {
      title: "Page not found",
      robots: { index: false, follow: false },
    };
  }

  const title = page.seo.metaTitle;
  const description = page.seo.metaDescription;
  const canonicalPath = `/colorectal-surgery/${page.slug}`;
  const canonicalUrl = `${siteConfig.url}${canonicalPath}`;

  return {
    title,
    description,
    alternates: {
      canonical: canonicalPath,
    },
    openGraph: {
      title,
      description,
      url: canonicalUrl,
      siteName: siteConfig.name,
      type: "website",
      locale: "en_IN",
      images: [
        {
          url: page.heroImage.src,
          width: page.heroImage.width,
          height: page.heroImage.height,
          alt: page.heroImage.alt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [page.heroImage.src],
    },
  };
}

export default async function ColorectalTreatmentPage({ params }: PageProps) {
  const { slug } = await params;
  const page = getColorectalTreatmentBySlug(slug);

  if (!page) {
    notFound();
  }

  const contact = await getPublicContactDetails();

  return <ColorectalTreatmentView page={page} contact={contact} />;
}
