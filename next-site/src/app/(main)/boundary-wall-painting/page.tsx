import type { Metadata } from "next";
import { ServicePage } from "@/components/marketing/ServicePage";
import { SITE_URL } from "@/config/site";

const path = "/boundary-wall-painting";
const title = "Boundary Wall Painting Krugersdorp | Damp & Crack Prep";
const description =
  "Boundary wall painting in Krugersdorp with damp and crack preparation. Peeling garden walls, sloped stands, and complex perimeters. Call Rico on 076 471 9933.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: `${SITE_URL}${path}` },
  openGraph: { title, description, url: `${SITE_URL}${path}` },
};

export default function BoundaryWallPage() {
  return (
    <ServicePage
      path={path}
      h1="Boundary wall painting and damp preparation in Krugersdorp"
      serviceName="Boundary wall painting in Krugersdorp"
      description={description}
      crumbs={[
        { name: "Home", path: "/" },
        { name: "Services", path: "/services" },
        { name: "Boundary walls", path },
      ]}
      intro={[
        "Krugersdorp boundary walls peel when garden beds, irrigation, or a slope keep the plaster wet. A new colour over that plaster fails again.",
        "On a sectional-title scheme, the outer half of a common boundary wall is usually the body corporate's responsibility. The detail of that rule sits on the body corporate page.",
      ]}
      blocks={[
        {
          heading: "What we do to a failing wall",
          paragraphs: ["The sequence depends on how wet and how soft the plaster is."],
          bullets: [
            "Strip bubbling plaster back to sound masonry",
            "Moisture test before any primer",
            "Damp or alkali primer, or cementitious tanking where the quote includes it",
            "Crack sealing and a textured or weatherproof topcoat",
            "Steel gates and palisade painted in the same visit when you want them included",
          ],
        },
        {
          heading: "What paint will not fix",
          paragraphs: [
            "A leaking irrigation line, soil piled against the wall, or water sitting on a retaining wall has to be dealt with first. We will not warrant a topcoat over an active leak.",
          ],
        },
      ]}
      faqIds={[10, 17, 7]}
      links={[
        { href: "/exterior-painting", label: "Exterior house walls" },
        { href: "/body-corporate-painters", label: "Complex boundary walls" },
        { href: "/service-areas/krugersdorp/chancliff-ridge", label: "Chancliff Ridge" },
        { href: "/service-areas/krugersdorp/homes-haven", label: "Homes Haven" },
      ]}
      whatsappText="Hi Rico, I need a boundary wall painting quote in Krugersdorp. Suburb: "
    />
  );
}
