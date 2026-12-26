import type { Metadata } from "next";

export const siteUrl = "https://dazzletechsolutions.com";
export const siteName = "Dazzle Tech Solutions";

export const defaultDescription =
  "SEO, web design, software development and graphic design services from Dazzle Tech Solutions in Coimbatore, Tamil Nadu.";

export const baseMetadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${siteName} | Digital Marketing Company in Coimbatore`,
    template: `%s | ${siteName}`,
  },
  description: defaultDescription,
  alternates: { canonical: "/" },
  applicationName: siteName,
  openGraph: {
    type: "website",
    siteName,
    title: `${siteName} | Digital Marketing Company in Coimbatore`,
    description: defaultDescription,
    url: siteUrl,
    locale: "en_IN",
  },
  twitter: {
    card: "summary_large_image",
    title: `${siteName} | Digital Marketing Company in Coimbatore`,
    description: defaultDescription,
  },
};

export const pageMetadata = (
  title: string,
  description: string,
  canonicalPath: string,
): Metadata => ({
  title,
  description,
  alternates: { canonical: canonicalPath },
  openGraph: {
    type: "website",
    title,
    description,
    url: new URL(canonicalPath, siteUrl).toString(),
  },
});
