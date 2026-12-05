import type { Metadata } from "next";
import { ServicePage } from "@/components/marketing/ServicePage";
import { SITE_URL } from "@/config/site";

const path = "/exterior-painting";
const title = "Exterior House Painting Krugersdorp | Walls, Facades & Prep";
const description =
  "Exterior house painting in Krugersdorp: wash, scrape, crack repairs, damp checks, and weather-rated topcoats for walls, fascias, and eaves. Call Rico on 076 471 9933.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: `${SITE_URL}${path}` },
  openGraph: { title, description, url: `${SITE_URL}${path}` },
};

export default function ExteriorPaintingPage() {
  return (
    <ServicePage
      path={path}
      h1="Exterior house painting in Krugersdorp"
      serviceName="Exterior house painting in Krugersdorp"
      description={description}
      crumbs={[
        { name: "Home", path: "/" },
        { name: "Services", path: "/services" },
        { name: "Exterior house painting", path },
      ]}
      intro={[
        "This page is about outside walls: plaster, gables, fascias, eaves, and exterior trims on houses and townhouses in Krugersdorp. Roofs and boundary walls have their own pages so the quote stays clear.",
        "We do not paint occupied rooms inside the house. If the property is empty, or it is a new build, that work is quoted separately. Steel gates and palisades can be included with the house or the boundary wall.",
      ]}
      blocks={[
        {
          heading: "Preparation before colour",
          paragraphs: [
            "Highveld sun chalks cheap exterior paint. Rain then gets behind it. The job is the prep, not the last colour coat.",
          ],
          bullets: [
            "High-pressure wash to remove chalk, dust, and loose material",
            "Scrape failed coatings back to a sound edge",
            "Open and fill cracks instead of painting over them",
            "Moisture check before primer on damp or shaded walls",
            "Alkali-resistant primer on bare or patched plaster",
            "Weather-rated topcoats on facades, gables, fascias, eaves, and exterior trims",
          ],
        },
        {
          heading: "What shapes an exterior painting quote in Krugersdorp",
          paragraphs: [
            "Rico does not publish a flat rate per square metre. After he has seen the house, the written quote separates preparation from paint so you can compare it with a cheaper tender.",
            "The number moves with the wall area, whether the house is single or double storey and needs ladders or scaffold, how much chalking or peeling has to come off, and whether fascias, gates, or the boundary wall are included. Highveld weather can add days. None of that is guessed from a photo alone.",
          ],
        },
        {
          heading: "How to get a useful quote",
          paragraphs: [
            "WhatsApp wide photos of each elevation from the ground. Include peeling areas and anything above a single storey. Rico visits before the written quote, and the quote lists prep separately from paint so you can compare it with a cheaper one.",
          ],
        },
      ]}
      faqIds={[7, 8, 12, 14]}
      links={[
        { href: "/roof-painting", label: "Roof painting" },
        { href: "/boundary-wall-painting", label: "Boundary walls" },
        { href: "/body-corporate-painters", label: "Complex exteriors" },
        { href: "/service-areas/krugersdorp/noordheuwel", label: "Noordheuwel" },
        { href: "/service-areas/krugersdorp/rangeview", label: "Rangeview" },
        { href: "/service-areas/krugersdorp/monument", label: "Monument" },
        { href: "/service-areas/krugersdorp/kenmare", label: "Kenmare" },
      ]}
      whatsappText="Hi Rico, I need a quote to paint the outside of a house in Krugersdorp. Suburb: "
    />
  );
}
