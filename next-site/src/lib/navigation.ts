export type NavLink = {
  label: string;
  href: string;
  mobileOnly?: boolean;
  desktopHidden?: boolean;
  children?: { label: string; href: string; hint?: string }[];
};

export const NAV_LINKS: NavLink[] = [
  { label: "Home", href: "/", desktopHidden: true },
  {
    label: "Services",
    href: "/services",
    children: [
      { label: "House exteriors", href: "/exterior-painting", hint: "Walls, facades and prep" },
      { label: "Roof painting", href: "/roof-painting", hint: "Tile and metal roofs" },
      { label: "Boundary walls", href: "/boundary-wall-painting", hint: "Damp and crack prep" },
      { label: "Vacant units", href: "/vacant-unit-painting", hint: "Empty after move-out" },
      { label: "New builds", href: "/new-build-painting", hint: "Unoccupied homes" },
      { label: "Body corporate", href: "/body-corporate-painters", hint: "Complex programmes" },
    ],
  },
  { label: "Projects", href: "/projects" },
  {
    label: "Areas",
    href: "/service-areas/krugersdorp",
    children: [
      { label: "All Krugersdorp areas", href: "/service-areas/krugersdorp" },
      { label: "Noordheuwel", href: "/service-areas/krugersdorp/noordheuwel" },
      { label: "Featherbrooke Estate", href: "/service-areas/krugersdorp/featherbrooke-estate" },
      { label: "Homes Haven", href: "/service-areas/krugersdorp/homes-haven" },
      { label: "Avianto, Muldersdrift", href: "/service-areas/muldersdrift/avianto-estate" },
    ],
  },
  { label: "About", href: "/about" },
  { label: "FAQs", href: "/faqs" },
  { label: "Contact", href: "/contact", mobileOnly: true },
];

export const HEADER_ASSESSMENT_CTA = {
  label: "Free quote",
} as const;

export type FooterTickerVariant = "full" | "compact";

export const FOOTER_TICKER: Record<FooterTickerVariant, string[]> = {
  full: [
    "Painters in Krugersdorp",
    "House exteriors and roofs",
    "Empty units and new builds",
    "Complexes and estates",
  ],
  compact: [
    "Exterior painting for estates",
    "Body corporates & complexes",
  ],
};

export const FOOTER_QUICK_LINKS = [
  { label: "Exteriors", href: "/exterior-painting" },
  { label: "Roofs", href: "/roof-painting" },
  { label: "Vacant units", href: "/vacant-unit-painting" },
  { label: "Areas", href: "/service-areas/krugersdorp" },
  { label: "FAQs", href: "/faqs" },
  { label: "Contact", href: "/contact" },
] as const;

export const COMPACT_FOOTER_PATHS = [
  "/projects",
  "/project-single",
  "/blog",
  "/blog-single",
  "/service-areas",
] as const;

export function footerVariantForPath(pathname: string): FooterTickerVariant {
  return COMPACT_FOOTER_PATHS.some((p) => pathname.startsWith(p))
    ? "compact"
    : "full";
}
