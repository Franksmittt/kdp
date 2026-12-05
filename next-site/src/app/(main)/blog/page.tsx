import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/ui/PageHeader";

export const metadata: Metadata = {
  title: "Guides | Krugersdorp Painters",
  description: "Painting guides will be published when each article is a complete page of its own.",
  robots: { index: false, follow: true },
};

export default function BlogPage() {
  return (
    <>
      <PageHeader
        title="Guides"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Guides" },
        ]}
      />
      <section className="kgp-b2b-section">
        <div className="container">
          <p>
            Articles are offline until each one is a full guide with its own address. For a quote,
            use the <Link href="/contact#quote">quote form</Link> or read the{" "}
            <Link href="/faqs">FAQs</Link>.
          </p>
        </div>
      </section>
    </>
  );
}
