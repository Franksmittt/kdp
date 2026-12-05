import Link from "next/link";
import { SiteImage } from "@/components/ui/SiteImage";

const SERVICES = [
  {
    title: "House exteriors",
    href: "/exterior-painting",
    text: "Walls, facades, fascias, and eaves, prepped for Highveld sun and rain.",
    image: "/images/project-image-1.jpg",
  },
  {
    title: "Roof painting",
    href: "/roof-painting",
    text: "Tile and metal roofs. Leaks and broken tiles are fixed before any coating.",
    image: "/images/service-image-2.jpg",
  },
  {
    title: "Boundary walls",
    href: "/boundary-wall-painting",
    text: "Peeling garden and perimeter walls, with damp prep where the wall needs it.",
    image: "/images/project-image-6.jpg",
  },
  {
    title: "Vacant units",
    href: "/vacant-unit-painting",
    text: "Empty townhouses and houses after a tenant moves out. No furniture to work around.",
    image: "/images/project-image-3.jpg",
  },
  {
    title: "New builds",
    href: "/new-build-painting",
    text: "First coats on unoccupied new houses and complexes, inside and outside.",
    image: "/images/project-image-5.jpg",
  },
  {
    title: "Complexes",
    href: "/body-corporate-painters",
    text: "Facades, roofs, and common walls for body corporates and estates.",
    image: "/images/feature-item-image-1.jpg",
  },
] as const;

export function HomeServicesSection() {
  return (
    <section className="kgp-lp-services" aria-labelledby="home-services-heading">
      <div className="container">
        <header className="kgp-lp-section-head kgp-lp-section-head--left">
          <p className="kgp-lp-eyebrow">Services</p>
          <h2 id="home-services-heading">What we paint in Krugersdorp</h2>
          <p className="kgp-lp-section-head__lead">
            Exterior work is the main service. Interior painting is only for empty properties.
          </p>
        </header>
        <ul className="kgp-lp-services__grid">
          {SERVICES.map((service) => (
            <li key={service.title}>
              <Link href={service.href} className="kgp-lp-service-card">
                <div className="kgp-lp-service-card__media">
                  <SiteImage
                    src={service.image}
                    alt=""
                    fill
                    className="kgp-lp-service-card__img"
                    sizes="(max-width: 767px) 100vw, (max-width: 1099px) 50vw, 33vw"
                  />
                </div>
                <div className="kgp-lp-service-card__body">
                  <h3>{service.title}</h3>
                  <p>{service.text}</p>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
