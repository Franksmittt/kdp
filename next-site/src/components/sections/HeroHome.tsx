import { SiteImage } from "@/components/ui/SiteImage";
import Link from "next/link";
import { BUSINESS } from "@/config/site";
import { whatsappHref } from "@/lib/lead";

export function HeroHome() {
  return (
    <section className="kgp-hero kgp-hero--a" aria-label="Introduction">
      <div className="kgp-hero__media" aria-hidden="true">
        <SiteImage
          src="/images/hero-bg-image.jpg"
          alt=""
          fill
          className="kgp-hero__media-img"
          sizes="100vw"
          priority
        />
        <div className="kgp-hero__veil" />
      </div>
      <div className="container kgp-hero__content kgp-hero__content--a">
        <p className="kgp-hero__brand kgp-hero__brand--on-dark">{BUSINESS.name}</p>
        <h1 className="kgp-hero__title kgp-hero__title--on-dark">
          Exterior painters in Krugersdorp for houses, roofs, complexes, and empty-property repaints.
        </h1>
        <p className="kgp-hero__lead kgp-hero__lead--on-dark">
          Owner-managed by Rico. We paint the outside of homes and complexes, and we paint inside
          only when the property is empty.
        </p>
        <ul className="kgp-hero__meta">
          <li>Exteriors: houses, roofs, boundary walls, townhouses, complexes, and estates</li>
          <li>Empty interiors: vacant units after move-out, and new builds before anyone moves in</li>
          <li>We do not repaint occupied homes or move furniture</li>
        </ul>
        <div className="kgp-hero__actions">
          <Link href="/contact#quote" className="kgp-lp-btn">
            Get a free quote
          </Link>
          <a href={`tel:${BUSINESS.phone}`} className="kgp-lp-btn kgp-lp-btn--ghost">
            Call {BUSINESS.phoneDisplay}
          </a>
          <a
            href={whatsappHref("Hi Rico, I need a painting quote in Krugersdorp. Suburb: ")}
            className="kgp-lp-btn kgp-lp-btn--ghost"
          >
            WhatsApp photos
          </a>
        </div>
      </div>
    </section>
  );
}
