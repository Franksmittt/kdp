import type { Metadata } from "next";
import { AreaPage } from "@/components/marketing/AreaPage";
import { getSuburb } from "@/content/suburbs";
import { SITE_URL } from "@/config/site";
import { notFound } from "next/navigation";

export const metadata: Metadata = {
  title: "Avianto Estate Painters Muldersdrift | Exteriors & New Builds",
  description:
    "Exterior and new-build painting at Avianto Estate, Muldersdrift. Plaster, stone, and timber kept to the estate guidelines. Rico: 076 471 9933.",
  alternates: { canonical: `${SITE_URL}/service-areas/muldersdrift/avianto-estate` },
};

export default function AviantoPage() {
  const suburb = getSuburb("muldersdrift", "avianto-estate");
  if (!suburb) notFound();
  return <AreaPage suburb={suburb} />;
}
