import type { Metadata } from "next";
import { ServicePage } from "@/components/marketing/ServicePage";
import { SITE_URL } from "@/config/site";

const path = "/new-build-painting";
const title = "New-Build Painters Krugersdorp | Homes & Complexes";
const description =
  "New-build and developer painting in Krugersdorp and the West Rand. Exterior and interior first coats on unoccupied houses and townhouses. Call Rico on 076 471 9933.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: `${SITE_URL}${path}` },
  openGraph: { title, description, url: `${SITE_URL}${path}` },
};

export default function NewBuildPage() {
  return (
    <ServicePage
      path={path}
      h1="New-build and developer painting in Krugersdorp and the West Rand"
      serviceName="New-build painting in Krugersdorp"
      description={description}
      quoteJob="empty"
      crumbs={[
        { name: "Home", path: "/" },
        { name: "Services", path: "/services" },
        { name: "New builds", path },
      ]}
      intro={[
        "Builders, small developers, and owner-builders use this when the house or townhouse block is still empty. We paint outside and inside before occupation, including pre-handover snags.",
        "We do not return after buyers have moved furniture in to paint one room at a time.",
      ]}
      blocks={[
        {
          heading: "First coats on new plaster",
          paragraphs: [
            "Fresh plaster has to be dry enough. Painting green plaster traps moisture and the film fails.",
          ],
          bullets: [
            "Moisture check before primer",
            "Alkali-resistant plaster primer",
            "Undercoats and the specified topcoats",
            "Weatherproof exterior finishes on walls and, where scoped, roofs",
            "Interior walls, ceilings, and trims while the building is empty",
            "Snag touch-ups before handover, still before occupation",
          ],
        },
        {
          heading: "What we need to quote a new build",
          paragraphs: [
            "Send plans or elevations if you have them, or wide site photos. Tell us the suburb or estate, the date plastering should be finished, any architect or HOA paint specification, and the handover date.",
          ],
          bullets: [
            "Moisture check on fresh plaster before any primer",
            "Alkali-resistant primer and the exterior topcoats",
            "Interior ceilings, walls, and trims while the building is still empty",
            "A snag walk-through before anyone moves furniture in",
          ],
        },
        {
          heading: "Estates",
          paragraphs: [
            "New houses at Avianto in Muldersdrift and at Featherbrooke follow that estate's access rules and colour guidelines. Send the specification if an architect or HOA has named a product.",
          ],
        },
      ]}
      faqIds={[6, 7, 14]}
      extraFaqs={[
        {
          question: "Can you quote a new build from plans, or do you have to walk the site?",
          answer:
            "Plans and site photos are enough to say whether the job fits and to book a visit. The written quote follows a walk-through, because plaster moisture and access are not visible on a drawing. We do not price a flat rate per square metre from a plan alone.",
        },
      ]}
      links={[
        { href: "/vacant-unit-painting", label: "Vacant units" },
        { href: "/exterior-painting", label: "Exterior walls" },
        { href: "/roof-painting", label: "Roofs" },
        { href: "/service-areas/muldersdrift/avianto-estate", label: "Avianto Estate" },
        { href: "/service-areas/krugersdorp/featherbrooke-estate", label: "Featherbrooke Estate" },
      ]}
      whatsappText="Hi Rico, I need a new-build painting quote in Krugersdorp or the West Rand. Suburb: "
    />
  );
}
