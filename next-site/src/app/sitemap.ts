import type { MetadataRoute } from "next";
import { krugersdorpSuburbs } from "@/content/suburbs";
import { SITE_URL } from "@/config/site";

const STATIC = [
  { path: "/", priority: 1 },
  { path: "/exterior-painting", priority: 0.9 },
  { path: "/roof-painting", priority: 0.9 },
  { path: "/boundary-wall-painting", priority: 0.9 },
  { path: "/vacant-unit-painting", priority: 0.9 },
  { path: "/new-build-painting", priority: 0.9 },
  { path: "/body-corporate-painters", priority: 0.85 },
  { path: "/body-corporate-painters/10-year-maintenance-plan", priority: 0.7 },
  { path: "/services", priority: 0.8 },
  { path: "/service-areas/krugersdorp", priority: 0.85 },
  { path: "/service-areas/muldersdrift/avianto-estate", priority: 0.8 },
  { path: "/contact", priority: 0.9 },
  { path: "/faqs", priority: 0.75 },
  { path: "/about", priority: 0.6 },
  { path: "/projects", priority: 0.5 },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const suburbs = krugersdorpSuburbs().map((suburb) => ({
    path: suburb.path,
    priority: 0.8,
  }));
  return [...STATIC, ...suburbs].map(({ path, priority }) => ({
    url: path === "/" ? SITE_URL : `${SITE_URL}${path}`,
    lastModified: new Date("2026-12-05"),
    changeFrequency: "monthly",
    priority,
  }));
}
