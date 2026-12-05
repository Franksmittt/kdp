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
          heading: "Signs the wall needs prep before paint",
          paragraphs: [
            "Paint over a wet wall fails again. Look for bubbling plaster at lawn level, white salt on the surface, a missing coping that lets rain in from the top, and open hairline cracks.",
          ],
        },
        {
          heading: "Gates, palisades, and precast walls",
          paragraphs: [
            "Steel gates and palisade fencing can be degreased, primed, and painted in the same visit as the wall. Precast and vibracrete panels are coated only when the face is sound: loose panels and failed joints are pointed out first, then primed and painted. That is still a painting job, not a new wall.",
            "Rising or lateral damp is handled inside that same repaint when the quote includes it: failed plaster comes off, the wall is checked, and a damp primer goes on after the water source is stopped. We are not a standalone structural waterproofing company, and we do not warrant a topcoat over a running sprinkler or a saturated retaining wall.",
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
      extraFaqs={[
        {
          question: "Do you paint precast and vibracrete boundary walls?",
          answer:
            "Yes, when the panels are sound. We treat plastered walls and precast walls differently, and we say so on the quote. Loose panels and open joints are flagged before any coating. Active leaks and irrigation have to be stopped first.",
        },
      ]}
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
