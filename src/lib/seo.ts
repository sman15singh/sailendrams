import type { Metadata } from "next";

const siteUrl = "https://sailendrametaads.com";
const siteName = "Sailendra Meta Ads";

type MetadataInput = {
  title: string;
  description: string;
  path?: string;
  image?: string;
};

export function createMetadata({
  title,
  description,
  path = "/",
  image = "/og-image.svg",
}: MetadataInput): Metadata {
  const url = new URL(path, siteUrl).toString();

  return {
    title,
    description,
    metadataBase: new URL(siteUrl),
    icons: {
      icon: [{ url: "/icon.png?v=2", type: "image/png" }],
      shortcut: [{ url: "/icon.png?v=2", type: "image/png" }],
      apple: [{ url: "/icon.png?v=2", type: "image/png" }],
    },
    alternates: {
      canonical: url,
    },
    openGraph: {
      title,
      description,
      url,
      siteName,
      images: [
        {
          url: image,
          width: 1200,
          height: 630,
          alt: "Meta ads growth dashboard for Nepali businesses",
        },
      ],
      locale: "en_US",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [image],
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-image-preview": "large",
        "max-snippet": -1,
      },
    },
    keywords: [
      "Meta Ads Nepal",
      "Facebook Ads Expert Nepal",
      "Instagram Ads Consultant",
      "Lead Generation Nepal",
      "Digital Marketing Consultant Nepal",
      "Facebook ads for Nepali business",
    ],
  };
}
