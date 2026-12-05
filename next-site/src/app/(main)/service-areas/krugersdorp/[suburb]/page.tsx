import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { AreaPage } from "@/components/marketing/AreaPage";
import { getSuburb, krugersdorpSuburbs } from "@/content/suburbs";
import { SITE_URL } from "@/config/site";

type Props = { params: Promise<{ suburb: string }> };

export function generateStaticParams() {
  return krugersdorpSuburbs().map((suburb) => ({ suburb: suburb.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { suburb: slug } = await params;
  const suburb = getSuburb("krugersdorp", slug);
  if (!suburb) return {};
  return {
    title: suburb.title,
    description: suburb.description,
    alternates: { canonical: `${SITE_URL}${suburb.path}` },
    openGraph: { title: suburb.title, description: suburb.description, url: `${SITE_URL}${suburb.path}` },
  };
}

export default async function KrugersdorpSuburbPage({ params }: Props) {
  const { suburb: slug } = await params;
  const suburb = getSuburb("krugersdorp", slug);
  if (!suburb) notFound();
  return <AreaPage suburb={suburb} />;
}
