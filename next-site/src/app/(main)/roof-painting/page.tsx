import type { Metadata } from "next";
import { ServicePage } from "@/components/marketing/ServicePage";
import { SITE_URL } from "@/config/site";

const path = "/roof-painting";
const title = "Roof Painting Krugersdorp | Tile & Metal Roof Coatings";
const description =
  "Roof painting in Krugersdorp for concrete and clay tiles and for IBR or corrugated metal. Leaks and broken tiles are repaired before any coating. Call 076 471 9933.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: `${SITE_URL}${path}` },
  openGraph: { title, description, url: `${SITE_URL}${path}` },
};

export default function RoofPaintingPage() {
  return (
    <ServicePage
      path={path}
      h1="Roof painting in Krugersdorp for tile and metal roofs"
      serviceName="Roof painting in Krugersdorp"
      description={description}
      crumbs={[
        { name: "Home", path: "/" },
        { name: "Services", path: "/services" },
        { name: "Roof painting", path },
      ]}
      intro={[
        "A roof coating protects a sound roof against Highveld sun and weather. It does not fix a leak, a broken tile, a lifted sheet, or a failed torch-on membrane. Those repairs happen before any coating, and we do not sell standalone waterproofing.",
        "Send ground-level photos. Do not climb a steep roof to take them.",
      ]}
      blocks={[
        {
          heading: "Concrete and clay tiles",
          paragraphs: ["Tile roofs need a clean, stable surface before a roof acrylic will stay on."],
          bullets: [
            "High-pressure cleaning of dirt, lichen, and loose granules",
            "Check ridge caps and obviously broken tiles",
            "Bonding primer where the tile is porous",
            "Two coats of acrylic roof coating suited to the tile",
          ],
        },
        {
          heading: "IBR and corrugated metal",
          paragraphs: ["Metal fails at rust, fasteners, and laps. Paint over active rust comes off."],
          bullets: [
            "Degrease and wash",
            "Wire-brush rust and treat it",
            "Check fasteners and sheet laps",
            "Zinc or rust-inhibiting primer, then a UV-rated roof topcoat",
          ],
        },
      ]}
      faqIds={[4, 11, 12, 3]}
      links={[
        { href: "/exterior-painting", label: "Exterior walls" },
        { href: "/boundary-wall-painting", label: "Boundary walls" },
        { href: "/body-corporate-painters", label: "Complex roofs" },
        { href: "/service-areas/krugersdorp", label: "Krugersdorp areas" },
      ]}
      whatsappText="Hi Rico, I need a roof painting quote in Krugersdorp. Suburb: "
    />
  );
}
