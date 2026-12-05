import type { Metadata } from "next";
import { ServicePage } from "@/components/marketing/ServicePage";
import { SITE_URL } from "@/config/site";

const path = "/vacant-unit-painting";
const title = "Vacant Unit Painters Krugersdorp | Move-Out & Rental Repaints";
const description =
  "Vacant unit and end-of-tenancy painting in Krugersdorp for landlords and letting agents. The unit must be empty. Walls, ceilings, doors, and skirtings. 076 471 9933.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: `${SITE_URL}${path}` },
  openGraph: { title, description, url: `${SITE_URL}${path}` },
};

export default function VacantUnitPage() {
  return (
    <ServicePage
      path={path}
      h1="Vacant unit and end-of-tenancy painting in Krugersdorp"
      serviceName="Vacant unit painting in Krugersdorp"
      description={description}
      quoteJob="empty"
      crumbs={[
        { name: "Home", path: "/" },
        { name: "Services", path: "/services" },
        { name: "Vacant units", path },
      ]}
      intro={[
        "The unit must be completely empty before we paint inside. No residents. No furniture. No boxes in the rooms. That is what makes a rental turnaround fast: there is nothing to move and nothing to tape around.",
        "Landlords and letting agents use this for an end-of-lease repaint, a turnaround between tenants, or a pre-sale empty house. We do not repaint a home while a family is living in it.",
      ]}
      blocks={[
        {
          heading: "What the turnaround includes",
          paragraphs: ["A standard empty townhouse, flat, or house, ready for the next keys."],
          bullets: [
            "Interior walls and ceilings",
            "Standard doors, frames, and skirtings",
            "Patching nail holes, picture hooks, and scuffs",
            "Neutral, rental-ready colours unless you specify otherwise",
            "Scheduling around your move-out date and key handover",
          ],
        },
        {
          heading: "What to send",
          paragraphs: [
            "WhatsApp the suburb, how many rooms, and the date the tenant leaves. Photos of the empty rooms help. If someone is still sleeping there, we will decline the interior.",
          ],
        },
      ]}
      faqIds={[1, 5, 9, 13]}
      links={[
        { href: "/new-build-painting", label: "New builds" },
        { href: "/exterior-painting", label: "Exterior painting" },
        { href: "/service-areas/krugersdorp/homes-haven", label: "Homes Haven" },
        { href: "/service-areas/krugersdorp/noordheuwel", label: "Noordheuwel" },
      ]}
      whatsappText="Hi Rico, I need a quote to paint a vacant empty unit in Krugersdorp. Suburb: "
    />
  );
}
