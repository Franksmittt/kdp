import { BUSINESS, SITE_URL } from "@/config/site";
import type { AeoItem } from "@/content/aeo";

function abs(path: string) {
  return `${SITE_URL}${path.startsWith("/") ? path : `/${path}`}`;
}

const AREAS = [
  "Krugersdorp",
  "Noordheuwel",
  "Rangeview",
  "Kenmare",
  "Monument",
  "Chancliff Ridge",
  "Homes Haven",
  "Featherbrooke Estate",
  "Krugersdorp North",
  "Krugersdorp West",
  "Mindalore",
  "Dan Pienaarville",
  "Rant en Dal",
  "Pinehaven",
  "Silverfields",
  "Muldersdrift",
  "West Rand",
];

export function businessGraph() {
  return [
    {
      "@context": "https://schema.org",
      "@type": "HousePainter",
      "@id": `${SITE_URL}/#business`,
      name: BUSINESS.name,
      url: SITE_URL,
      telephone: BUSINESS.phone,
      email: BUSINESS.email,
      image: abs("/images/logo.svg"),
      logo: {
        "@type": "ImageObject",
        url: abs("/images/logo.svg"),
      },
      founder: { "@id": `${SITE_URL}/#rico` },
      priceRange: "$$",
      address: {
        "@type": "PostalAddress",
        addressLocality: "Krugersdorp",
        addressRegion: "Gauteng",
        addressCountry: "ZA",
      },
      areaServed: AREAS.map((name) => ({
        "@type": "AdministrativeArea",
        name,
      })),
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Krugersdorp painting services",
        itemListElement: [
          "House exterior painting",
          "Roof painting",
          "Boundary wall painting",
          "Complex and estate exterior painting",
          "Body corporate painting programmes",
          "Vacant unit painting",
          "New-build painting",
        ].map((name) => ({
          "@type": "Offer",
          itemOffered: { "@type": "Service", name },
        })),
      },
      description:
        "Owner-managed painters in Krugersdorp for house, roof, boundary wall and complex exteriors, plus interior painting only when a property is empty.",
    },
    {
      "@context": "https://schema.org",
      "@type": "Person",
      "@id": `${SITE_URL}/#rico`,
      name: "Rico",
      jobTitle: "Owner",
      telephone: BUSINESS.phone,
      worksFor: { "@id": `${SITE_URL}/#business` },
    },
    {
      "@context": "https://schema.org",
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: BUSINESS.name,
      publisher: { "@id": `${SITE_URL}/#business` },
      inLanguage: "en-ZA",
    },
  ];
}

export function faqSchema(items: AeoItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: { "@type": "Answer", text: item.answer },
    })),
  };
}

export function breadcrumbSchema(crumbs: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: crumbs.map((crumb, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: crumb.name,
      item: abs(crumb.path),
    })),
  };
}

export function serviceSchema(name: string, description: string, path: string) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name,
    description,
    url: abs(path),
    areaServed: "Krugersdorp",
    provider: { "@id": `${SITE_URL}/#business` },
  };
}
