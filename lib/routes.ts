import { pages } from "@/lib/content";

export const siteRoutes = {
  home: "/",
  about: "/about-us/",
  contact: "/contact-us/",
  blog: "/blog/",
} as const;

export const pagePath = (slug: string): string => `/${slug}/`;

export const allPagePaths = (): string[] => [
  siteRoutes.home,
  ...pages.map((page) => pagePath(page.slug)),
];
