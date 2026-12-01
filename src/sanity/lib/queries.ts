import { groq } from "next-sanity";

/** Site-wide settings singleton */
export const siteSettingsQuery = groq`
  *[_type == "siteSettings"][0]{
    _id,
    siteName,
    tagline,
    logo,
    contactEmail,
    contactPhone,
    address,
    mapsUrl,
    socialLinks[]{ platform, url },
    seo
  }
`;

/** Primary doctor profile */
export const doctorQuery = groq`
  *[_type == "doctor"] | order(name asc)[0]{
    _id,
    name,
    slug,
    professionalTitle,
    shortBio,
    bio,
    portrait{
      publicId,
      secureUrl,
      alt,
      width,
      height,
      format,
      version,
      folder
    },
    qualifications,
    experience,
    training,
    memberships,
    affiliations,
    specialities[]->{
      _id,
      title,
      slug
    },
    seo
  }
`;

export const specialitiesQuery = groq`
  *[_type == "speciality"] | order(order asc, title asc){
    _id,
    title,
    slug,
    summary,
    image{
      publicId,
      secureUrl,
      alt,
      width,
      height,
      format,
      version,
      folder
    },
    order
  }
`;

export const specialityBySlugQuery = groq`
  *[_type == "speciality" && slug.current == $slug][0]{
    _id,
    title,
    slug,
    summary,
    description,
    image{
      publicId,
      secureUrl,
      alt,
      width,
      height,
      format,
      version,
      folder
    },
    procedures,
    order,
    seo
  }
`;

/** Published FAQs linked to a speciality slug */
export const faqsBySpecialitySlugQuery = groq`
  *[_type == "faq" && published == true && speciality->slug.current == $slug] | order(order asc){
    _id,
    question,
    answer,
    category,
    order,
    speciality->{
      _id,
      title,
      slug
    }
  }
`;

/** Doctor documents that reference a given speciality */
export const doctorsBySpecialityIdQuery = groq`
  *[_type == "doctor" && references($specialityId)] | order(name asc){
    _id,
    name,
    slug,
    professionalTitle,
    shortBio,
    portrait{
      publicId,
      secureUrl,
      alt,
      width,
      height,
      format,
      version,
      folder
    }
  }
`;

export const postsQuery = groq`
  *[_type == "post" && defined(publishedAt) && publishedAt <= now()] | order(publishedAt desc){
    _id,
    title,
    slug,
    excerpt,
    mainImage{
      publicId,
      secureUrl,
      alt,
      width,
      height,
      format,
      version,
      folder
    },
    publishedAt,
    featured,
    categories[]->{
      _id,
      title,
      slug
    },
    author->{
      _id,
      name,
      slug
    }
  }
`;

/** Latest published posts for homepage Insights preview */
export const latestPostsQuery = groq`
  *[_type == "post" && defined(publishedAt) && publishedAt <= now()] | order(publishedAt desc)[0...3]{
    _id,
    title,
    slug,
    excerpt,
    mainImage{
      publicId,
      secureUrl,
      alt,
      width,
      height,
      format,
      version,
      folder
    },
    publishedAt,
    categories[]->{
      _id,
      title,
      slug
    }
  }
`;

const postCardProjection = groq`
  _id,
  title,
  slug,
  excerpt,
  mainImage{
    publicId,
    secureUrl,
    alt,
    width,
    height,
    format,
    version,
    folder
  },
  publishedAt,
  featured,
  categories[]->{
    _id,
    title,
    slug
  },
  author->{
    _id,
    name,
    slug
  }
`;

export const featuredPostQuery = groq`
  *[_type == "post" && featured == true && defined(publishedAt) && publishedAt <= now()] | order(publishedAt desc)[0]{
    ${postCardProjection}
  }
`;

/** Paginated published posts; optional category slug and excluded id (e.g. featured). */
export const publishedPostsPageQuery = groq`
  *[
    _type == "post" &&
    defined(publishedAt) &&
    publishedAt <= now() &&
    ($categorySlug == "" || $categorySlug in categories[]->slug.current) &&
    ($excludeId == "" || _id != $excludeId)
  ] | order(publishedAt desc) [$start...$end]{
    ${postCardProjection}
  }
`;

export const publishedPostsCountQuery = groq`
  count(*[
    _type == "post" &&
    defined(publishedAt) &&
    publishedAt <= now() &&
    ($categorySlug == "" || $categorySlug in categories[]->slug.current) &&
    ($excludeId == "" || _id != $excludeId)
  ])
`;

export const publishedPostSlugsQuery = groq`
  *[_type == "post" && defined(publishedAt) && publishedAt <= now() && defined(slug.current)]{
    "slug": slug.current
  }
`;

export const postBySlugQuery = groq`
  *[
    _type == "post" &&
    slug.current == $slug &&
    defined(publishedAt) &&
    publishedAt <= now()
  ][0]{
    _id,
    title,
    slug,
    excerpt,
    mainImage{
      publicId,
      secureUrl,
      alt,
      width,
      height,
      format,
      version,
      folder,
      caption
    },
    body[]{
      ...,
      _type == "cloudinaryImage" => {
        publicId,
        secureUrl,
        alt,
        width,
        height,
        format,
        version,
        folder,
        caption
      }
    },
    publishedAt,
    featured,
    categories[]->{
      _id,
      title,
      slug
    },
    author->{
      _id,
      name,
      slug,
      professionalTitle,
      portrait{
        publicId,
        secureUrl,
        alt,
        width,
        height,
        format,
        version,
        folder
      }
    },
    seo
  }
`;

export const relatedPostsQuery = groq`
  *[
    _type == "post" &&
    defined(publishedAt) &&
    publishedAt <= now() &&
    _id != $postId &&
    (
      count($categoryIds) == 0 ||
      count((categories[]->_id)[@ in $categoryIds]) > 0
    )
  ] | order(publishedAt desc)[0...3]{
    ${postCardProjection}
  }
`;

export const categoriesQuery = groq`
  *[_type == "category"] | order(title asc){
    _id,
    title,
    slug,
    description
  }
`;

/** Categories that have at least one published article */
export const categoriesWithPostsQuery = groq`
  *[
    _type == "category" &&
    count(*[
      _type == "post" &&
      defined(publishedAt) &&
      publishedAt <= now() &&
      references(^._id)
    ]) > 0
  ] | order(title asc){
    _id,
    title,
    slug,
    description
  }
`;

const videoCardProjection = groq`
  _id,
  title,
  slug,
  description,
  media{
    publicId,
    secureUrl,
    resourceType,
    format,
    width,
    height,
    duration,
    version,
    folder,
    thumbnailUrl,
    title,
    description
  },
  publishedAt,
  featured,
  speciality->{
    _id,
    title,
    slug
  },
  seo
`;

export const videosQuery = groq`
  *[_type == "video" && defined(publishedAt) && publishedAt <= now()] | order(publishedAt desc){
    ${videoCardProjection}
  }
`;

/** Latest published videos for homepage Educational Videos preview */
export const latestVideosQuery = groq`
  *[_type == "video" && defined(publishedAt) && publishedAt <= now()] | order(publishedAt desc)[0...3]{
    ${videoCardProjection}
  }
`;

export const featuredVideoQuery = groq`
  *[_type == "video" && featured == true && defined(publishedAt) && publishedAt <= now()] | order(publishedAt desc)[0]{
    ${videoCardProjection}
  }
`;

export const publishedVideosPageQuery = groq`
  *[
    _type == "video" &&
    defined(publishedAt) &&
    publishedAt <= now() &&
    ($excludeId == "" || _id != $excludeId)
  ] | order(publishedAt desc) [$start...$end]{
    ${videoCardProjection}
  }
`;

export const publishedVideosCountQuery = groq`
  count(*[
    _type == "video" &&
    defined(publishedAt) &&
    publishedAt <= now() &&
    ($excludeId == "" || _id != $excludeId)
  ])
`;

export const publishedVideoSlugsQuery = groq`
  *[_type == "video" && defined(publishedAt) && publishedAt <= now() && defined(slug.current)]{
    "slug": slug.current
  }
`;

export const videoBySlugQuery = groq`
  *[
    _type == "video" &&
    slug.current == $slug &&
    defined(publishedAt) &&
    publishedAt <= now()
  ][0]{
    ${videoCardProjection}
  }
`;

export const relatedVideosQuery = groq`
  *[
    _type == "video" &&
    defined(publishedAt) &&
    publishedAt <= now() &&
    _id != $videoId &&
    (
      $specialityId == "" ||
      speciality->_id == $specialityId
    )
  ] | order(publishedAt desc)[0...3]{
    ${videoCardProjection}
  }
`;

export const portfolioItemsQuery = groq`
  *[_type == "portfolio"] | order(completedAt desc){
    _id,
    title,
    slug,
    summary,
    images,
    featured,
    completedAt,
    speciality->{
      _id,
      title,
      slug
    }
  }
`;

export const portfolioBySlugQuery = groq`
  *[_type == "portfolio" && slug.current == $slug][0]{
    _id,
    title,
    slug,
    summary,
    description,
    images,
    featured,
    completedAt,
    speciality->{
      _id,
      title,
      slug
    },
    seo
  }
`;

export const faqsQuery = groq`
  *[_type == "faq" && published == true] | order(order asc){
    _id,
    question,
    answer,
    category,
    order
  }
`;

/** Published service page by slug (approved routes still gated in config). */
export const serviceBySlugQuery = groq`
  *[_type == "service" && slug.current == $slug && published == true][0]{
    _id,
    title,
    "slug": slug.current,
    summary,
    overview,
    image{
      publicId,
      secureUrl,
      alt,
      width,
      height,
      format,
      version,
      folder
    },
    faqs[]{ question, answer },
    seo,
    relatedSpeciality->{
      title,
      "slug": slug.current
    },
    published
  }
`;

/** Published service docs for approved directory slugs only. */
export const publishedServicesBySlugsQuery = groq`
  *[_type == "service" && published == true && slug.current in $slugs]{
    _id,
    title,
    "slug": slug.current,
    summary,
    image{
      publicId,
      secureUrl,
      alt,
      width,
      height,
      format,
      version,
      folder
    },
    relatedSpeciality->{
      title,
      "slug": slug.current
    },
    published
  }
`;
