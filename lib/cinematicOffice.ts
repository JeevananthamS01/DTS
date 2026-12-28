export type OfficeCabin = {
  id: "01" | "02" | "03" | "04";
  title: string;
  description: string;
  href: string;
  work?: {
    title: string;
    image: string;
    teamMember?: string;
    liveUrl?: string;
    status?: "Live" | "Demo";
  }[];
};
export const officeCabins: OfficeCabin[] = [
  {
    id: "01",
    title: "Digital Marketing",
    description: "We plan and execute search, social and performance campaigns that connect brands with the right audience and turn attention into measurable enquiries.",
    href: "/digital-marketing",
  },
  {
    id: "02",
    title: "Graphic Designing",
    description:
      "Brand identities, campaign creatives, posters and visual systems designed to make businesses recognisable and memorable.",
    href: "/graphic-design",
    work: [
      {
        title: "Logo Design",
        image: "/logo/logo-2.webp",
        teamMember: "Bala Vignesh",
      },
      {
        title: "Broucher design",
        image: "/flyers/flyers.webp",
        teamMember: "Subhash",
      },
      {
        title: "Poster design",
        image: "/flyers/poster.webp",
        teamMember: "Member Name 3",
      },
      {
        title: "Packaging design",
        image: "/packages/package-1.webp",
        teamMember: "Member Name 4",
      },
      {
        title: "Visiting Card Design",
        image: "/visiting-card/card-1.webp",
        teamMember: "Member Name 4",
      },
    ],
  },
  {
    id: "03",
    title: "Website Development",
    description:
      "Responsive websites and digital platforms built with thoughtful user experience, reliable engineering and performance in mind.",
    href: "/web-design",
    work: [
      {
        title: "Sirukai",
        image: "/proj/proj-1.webp",
        liveUrl: "https://sirukai.com",
        status: "Live",
      },
      {
        title: "Abarnas Boutique",
        image: "/proj/proj-2.webp",
        liveUrl: "https://abarnasboutique.com",
        status: "Live",
      },
      {
        title: "M&M Construction",
        image: "/proj/proj-3.jpg",
        liveUrl: "https://mmconstructionandenterprises.com",
        status: "Live",
      },
      {
        title: "DPIXEL",
        image: "/proj/proj-4.webp",
        liveUrl: "https://dpixel.dazzletechsolution.in",
        status: "Demo",
      },
    ],
  },
  {
    id: "04",
    title: "Marketing",
    description: "Our outreach team builds meaningful first conversations, qualifies enquiries and helps move potential customers towards the right next step.",
    href: "/contact-us/",
  },
];

export const officeJourney = [
  { id: "entrance", progress: 0.00, position: [0, 1.68, 8.8], target: [0, 2.0, 1.5] },
  { id: "entry", progress: 0.10, position: [0, 1.68, 2.2], target: [0, 1.9, -4] },
  { id: "cabin-01-arrive", progress: 0.20, position: [-3.7, 1.62, -1.8], target: [-5.5, 1.8, -3.4] },
  { id: "cabin-01-pause", progress: 0.27, position: [-3.7, 1.62, -1.8], target: [-5.5, 1.8, -3.4] },
  { id: "cabin-02-arrive", progress: 0.36, position: [-3.7, 1.62, -9.2], target: [-5.5, 1.8, -10.8] },
  { id: "cabin-02-pause", progress: 0.43, position: [-3.7, 1.62, -9.2], target: [-5.5, 1.8, -10.8] },
  { id: "cabin-03-arrive", progress: 0.52, position: [3.7, 1.62, -16.6], target: [5.5, 1.8, -18.2] },
  { id: "cabin-03-pause", progress: 0.59, position: [3.7, 1.62, -16.6], target: [5.5, 1.8, -18.2] },
  { id: "cabin-04-arrive", progress: 0.68, position: [3.7, 1.62, -24], target: [5.5, 1.8, -25.6] },
  { id: "cabin-04-pause", progress: 0.75, position: [3.7, 1.62, -24], target: [5.5, 1.8, -25.6] },
  { id: "corridor-return", progress: 0.86, position: [0, 1.68, -28.5], target: [0, 2, -33] },
  { id: "logo-wall", progress: 1.00, position: [0, 1.7, -36.3], target: [0, 2.5, -41] },
] as const;
