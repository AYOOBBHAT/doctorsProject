import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { LaparoscopicTreatmentView } from "@/components/laparoscopic/LaparoscopicTreatmentView";
import {
  getAllLaparoscopicTreatmentSlugs,
  getLaparoscopicTreatmentBySlug,
} from "@/config/laparoscopic";
import { siteConfig } from "@/config/site";
import { getPublicContactDetails } from "@/sanity/lib/siteSettings";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return getAllLaparoscopicTreatmentSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const page = getLaparoscopicTreatmentBySlug(slug);

  if (!page) {
    return {
      title: "Page not found",
      robots: { index: false, follow: false },
    };
  }

  const title = page.seo.metaTitle;
  const description = page.seo.metaDescription;
  const canonicalPath = `/laparoscopic-surgery/${page.slug}`;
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

export default async function LaparoscopicTreatmentPage({ params }: PageProps) {
  const { slug } = await params;
  const page = getLaparoscopicTreatmentBySlug(slug);

  if (!page) {
    notFound();
  }

  const contact = await getPublicContactDetails();

  return <LaparoscopicTreatmentView page={page} contact={contact} />;
}
