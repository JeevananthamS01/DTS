export type PageKind =
  | "about"
  | "service"
  | "portfolio"
  | "blog"
  | "contact";

export type ContentItem = {
  title: string;
  description: string;
};

export type Page = {
  slug: string;
  nav: string;
  title: string;
  intro: string;
  kind: PageKind;
  items: ContentItem[];
};

const createItems = (entries: string): ContentItem[] =>
  entries.split("|").map((entry) => {
    const separator = entry.indexOf(":");

    if (separator === -1) {
      return { title: entry.trim(), description: "" };
    }

    return {
      title: entry.slice(0, separator).trim(),
      description: entry.slice(separator + 1).trim(),
    };
  });

const createPage = (
  slug: string,
  nav: string,
  kind: PageKind,
  title: string,
  intro: string,
  entries: string,
): Page => ({
  slug,
  nav,
  kind,
  title,
  intro,
  items: createItems(entries),
});

export const pages: Page[] = [
  createPage(
    "about-us",
    "About",
    "about",
    "The team behind the spark",
    "A full-service digital agency in Gandhipuram, Coimbatore.",
    "Experienced team:Strategists, designers and developers under one roof.|Focus on ROI:Work is planned around measurable business goals.|Full transparency:You know where time and money go.|No contracts:We keep clients by delivering.",
  ),
  createPage(
    "seo-company-in-coimbatore",
    "SEO",
    "service",
    "SEO company in Coimbatore",
    "Help the right people find you on Google.",
    "Site audit:Find what stops pages from ranking.|Keyword strategy:Target searches your buyers actually make.|On-page work:Fix content, structure and speed.|Reporting:Track rankings, traffic and enquiries.",
  ),
  createPage(
    "web-design-company-in-coimbatore",
    "Web design",
    "service",
    "Web design company in Coimbatore",
    "Fast, responsive websites built to win enquiries.",
    "Static websites:A clear online presence.|Dynamic websites:Content your team can update.|E-commerce:Catalogue, cart and secure checkout.|Redesign:A new look without losing search traffic.",
  ),
  createPage(
    "software-development-company-in-coimbatore",
    "Software",
    "service",
    "Software development company in Coimbatore",
    "Software shaped around how your business works.",
    "Web applications:Portals and dashboards.|Integrations:Connect the tools you already use.|Automation:Remove repetitive manual steps.|Support:Maintenance after launch.",
  ),
  createPage(
    "graphic-design-company-in-coimbatore",
    "Graphic design",
    "service",
    "Graphic design company in Coimbatore",
    "Visuals that look like you everywhere they appear.",
    "Brochures:Your offer, clearly laid out.|Posters and banners:Made for campaigns and events.|Packaging and labels:Designed to stand out on shelves.|Stationery:Business cards, letterheads and ID cards.",
  ),
  createPage(
    "logo-design-company-coimbatore",
    "Logo design",
    "service",
    "Logo design company in Coimbatore",
    "A mark people remember.",
    "Discovery:Your audience, values and competitors.|Concepts:Distinct directions to compare.|Refinement:Polish the chosen route.|Handover:Files for print and screen.",
  ),
  ...([
    ["landing-page-website-portfolio", "Landing pages"],
    ["dynamic-website-portfolio", "Dynamic websites"],
    ["e-commerce-website-portfolio", "E-commerce"],
    ["poster-portfolio", "Posters"],
    ["logo-portfolio", "Logos"],
    ["business-card-portfolio", "Business cards"],
    ["package-design-portfolio", "Packaging"],
  ] as const).map(([slug, nav]) =>
    createPage(
      slug,
      nav,
      "portfolio",
      `${nav} portfolio`,
      "Selected work. Sample tiles are shown until real project images are added.",
      [1, 2, 3, 4, 5, 6]
        .map((index) => `${nav} project ${index}:Add client name and result`)
        .join("|"),
    ),
  ),
  createPage(
    "blog",
    "Blog",
    "blog",
    "Notes on growing online",
    "Practical ideas on search, ads, websites and design.",
    "How local SEO works:What helps a Coimbatore business appear nearby.|Landing page or website?:Choosing what a campaign needs.|When to redesign:Signs your site is costing you leads.",
  ),
  createPage(
    "contact-us",
    "Contact",
    "contact",
    "Let’s talk about your project",
    "Send a message and we’ll take it from there.",
    "Office:2nd Floor, 41, 5th St Ext, Subbana Gounder Layout, Doctor’s Colony, Gandhipuram, Coimbatore 641012|Phone:+91 63818 64001|Email:info@dazzletechsolutions.com",
  ),
];

export const getPageBySlug = (slug: string): Page | undefined =>
  pages.find((page) => page.slug === slug);

export const homeHighlights =
  getPageBySlug("about-us")?.items ?? [];
