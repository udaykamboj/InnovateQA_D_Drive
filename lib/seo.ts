import { Metadata } from "next";
import siteMetadata from "@/data/siteMetadata";

interface PageSEOProps {
  title: string;
  description?: string;
  image?: string;
  canonical?: string;
  keywords?: string[];
  authors?: Array<{ name: string; url?: string }>;
  publishedTime?: string;
  modifiedTime?: string;
  type?: "website" | "article";
  [key: string]: any;
}

export function genPageMetadata({
  title,
  description,
  image,
  canonical,
  keywords,
  authors,
  publishedTime,
  modifiedTime,
  type = "website",
  ...rest
}: PageSEOProps): Metadata {
  const mapImage = (img?: string) => {
    if (!img) return siteMetadata.socialBanner;
    if (img.includes("http")) return img;
    return `${siteMetadata.siteUrl}${img.startsWith("/") ? img : `/${img}`}`;
  };

  const seoImage = mapImage(image);
  const canonicalUrl = canonical || siteMetadata.siteUrl;
  const fullTitle =
    title === siteMetadata.title ? title : `${title} | ${siteMetadata.title}`;

  const metadata: Metadata = {
    title,
    description: description || siteMetadata.description,
    keywords: keywords || [],
    authors: authors || [{ name: siteMetadata.author }],
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title: fullTitle,
      description: description || siteMetadata.description,
      url: canonicalUrl,
      siteName: siteMetadata.title,
      images: [
        {
          url: seoImage,
          width: 1200,
          height: 630,
          alt: title,
        },
      ],
      locale: siteMetadata.locale,
      type: type,
    },
    twitter: {
      title: fullTitle,
      description: description || siteMetadata.description,
      card: "summary_large_image",
      images: [seoImage],
      creator: siteMetadata.twitterHandle,
      site: siteMetadata.twitterSite,
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-video-preview": -1,
        "max-image-preview": "large",
        "max-snippet": -1,
      },
    },
    ...rest,
  };

  if (type === "article" && publishedTime) {
    metadata.openGraph = {
      ...metadata.openGraph,
      type: "article",
      publishedTime,
      modifiedTime: modifiedTime || publishedTime,
      authors: authors?.map((a) => a.name) || [siteMetadata.author],
    };
  }

  return metadata;
}

export function genJSONLDPage({
  title,
  description,
  url,
  image,
}: {
  title: string;
  description?: string;
  url: string;
  image?: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: title,
    description: description || siteMetadata.description,
    url,
    image: image || siteMetadata.socialBanner,
    publisher: {
      "@type": "Organization",
      name: siteMetadata.title,
      url: siteMetadata.siteUrl,
      logo: {
        "@type": "ImageObject",
        url: `${siteMetadata.siteUrl}${siteMetadata.siteLogo}`,
      },
    },
  };
}

export function genJSONLDArticle({
  title,
  description,
  url,
  image,
  datePublished,
  dateModified,
  authorName,
  authorUrl,
  tags,
}: {
  title: string;
  description: string;
  url: string;
  image: string;
  datePublished: string;
  dateModified?: string;
  authorName: string;
  authorUrl?: string;
  tags?: string[];
}) {
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: title,
    description,
    image: image.includes("http") ? image : `${siteMetadata.siteUrl}${image}`,
    url,
    datePublished,
    dateModified: dateModified || datePublished,
    author: {
      "@type": "Person",
      name: authorName,
      url: authorUrl || siteMetadata.siteUrl,
    },
    publisher: {
      "@type": "Organization",
      name: siteMetadata.title,
      url: siteMetadata.siteUrl,
      logo: {
        "@type": "ImageObject",
        url: `${siteMetadata.siteUrl}${siteMetadata.siteLogo}`,
      },
    },
    keywords: tags?.join(", "),
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": url,
    },
  };
}

export function genJSONLDBreadcrumb(items: Array<{ name: string; url: string }>) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: item.url,
    })),
  };
}

export function genJSONLDOrganization() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: siteMetadata.title,
    url: siteMetadata.siteUrl,
    logo: `${siteMetadata.siteUrl}${siteMetadata.siteLogo}`,
    description: siteMetadata.description,
    sameAs: [siteMetadata.twitter, siteMetadata.facebook, siteMetadata.linkedin, siteMetadata.github].filter(Boolean),
    contactPoint: {
      "@type": "ContactPoint",
      email: siteMetadata.email,
      contactType: "Customer Service",
    },
  };
}
