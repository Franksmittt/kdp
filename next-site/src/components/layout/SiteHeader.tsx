"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useState } from "react";
import { HEADER_ASSESSMENT_CTA, NAV_LINKS } from "@/lib/navigation";
import { LeadAssessmentTrigger } from "@/components/b2b/LeadAssessmentTrigger";
import { BUSINESS } from "@/config/site";
import { whatsappHref } from "@/lib/lead";

export function SiteHeader() {
  const pathname = usePathname();
  const [navOpen, setNavOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [openMenu, setOpenMenu] = useState<string | null>(null);

  const closeNav = useCallback(() => {
    setNavOpen(false);
    setOpenMenu(null);
  }, []);

  useEffect(() => {
    document.body.classList.toggle("kgp-nav-open", navOpen);
    return () => document.body.classList.remove("kgp-nav-open");
  }, [navOpen]);

  useEffect(() => {
    closeNav();
  }, [pathname, closeNav]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY >= 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname.startsWith(href);
  };

  const isGroupActive = (link: (typeof NAV_LINKS)[number]) => {
    if (isActive(link.href)) return true;
    return Boolean(link.children?.some((child) => isActive(child.href)));
  };

  const headerClass = [
    "main-header",
    "kgp-nav",
    "kgp-nav--c",
    navOpen ? "kgp-nav--open" : "",
    scrolled ? "kgp-nav--scrolled" : "",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <header className={headerClass}>
      <div className="kgp-nav__utility">
        <div className="container kgp-nav__utility-inner">
          <p className="kgp-nav__utility-text">
            <span className="kgp-nav__pulse" aria-hidden="true" />
            Painters in Krugersdorp · exteriors, roofs, and empty units
          </p>
          <div className="kgp-nav__utility-links">
            <a href={`tel:${BUSINESS.phone}`}>
              <i className="fa-solid fa-phone" aria-hidden="true" />
              {BUSINESS.phoneDisplay}
            </a>
            <a
              href={whatsappHref("Hi Rico, I need a painting quote in Krugersdorp. Suburb: ")}
              target="_blank"
              rel="noopener noreferrer"
            >
              <i className="fa-brands fa-whatsapp" aria-hidden="true" />
              WhatsApp
            </a>
            <a href={`mailto:${BUSINESS.email}`} className="d-none d-xl-inline-flex">
              <i className="fa-solid fa-envelope" aria-hidden="true" />
              {BUSINESS.email}
            </a>
          </div>
        </div>
      </div>

      <div className="kgp-nav__bar">
        <nav className="navbar navbar-expand-lg" aria-label="Main navigation">
          <div className="container kgp-nav__container">
            <Link className="kgp-nav__brand" href="/" onClick={closeNav}>
              <span className="kgp-nav__mark" aria-hidden="true">
                K
              </span>
              <span className="kgp-nav__brand-text">
                <span className="kgp-nav__brand-name">{BUSINESS.name}</span>
                <span className="kgp-nav__brand-sub">Exteriors · Roofs · Empty Units</span>
              </span>
            </Link>

            <div
              className={`kgp-nav__panel${navOpen ? " is-open" : ""}`}
              id="kgp-main-menu"
            >
              <ul className="kgp-nav__links">
                {NAV_LINKS.map((link) => {
                  const hasChildren = Boolean(link.children?.length);
                  const itemOpen = openMenu === link.label;
                  const active = isGroupActive(link);

                  return (
                    <li
                      key={link.href + link.label}
                      className={[
                        hasChildren ? "kgp-nav__item--has-menu" : "",
                        itemOpen ? "is-open" : "",
                        link.mobileOnly ? "d-lg-none" : "",
                        link.desktopHidden ? "d-lg-none" : "",
                      ]
                        .filter(Boolean)
                        .join(" ")}
                      onMouseEnter={() => {
                        if (hasChildren && window.matchMedia("(min-width: 992px)").matches) {
                          setOpenMenu(link.label);
                        }
                      }}
                      onMouseLeave={() => {
                        if (hasChildren && window.matchMedia("(min-width: 992px)").matches) {
                          setOpenMenu(null);
                        }
                      }}
                    >
                      {hasChildren ? (
                        <>
                          <button
                            type="button"
                            className={`kgp-nav__link-btn${active ? " is-active" : ""}`}
                            aria-expanded={itemOpen}
                            aria-haspopup="true"
                            onClick={() =>
                              setOpenMenu((current) =>
                                current === link.label ? null : link.label,
                              )
                            }
                          >
                            {link.label}
                            <i className="fa-solid fa-chevron-down" aria-hidden="true" />
                          </button>
                          <div
                            className={`kgp-nav__dropdown${itemOpen ? " is-open" : ""}`}
                            role="menu"
                          >
                            {link.children!.map((child) => (
                              <Link
                                key={child.href}
                                href={child.href}
                                role="menuitem"
                                className={isActive(child.href) ? "is-active" : undefined}
                                onClick={closeNav}
                              >
                                <span className="kgp-nav__dropdown-label">{child.label}</span>
                                {child.hint ? (
                                  <span className="kgp-nav__dropdown-hint">{child.hint}</span>
                                ) : null}
                              </Link>
                            ))}
                          </div>
                        </>
                      ) : (
                        <Link
                          href={link.href}
                          className={active ? "is-active" : undefined}
                          onClick={closeNav}
                          aria-current={active ? "page" : undefined}
                        >
                          {link.label}
                        </Link>
                      )}
                    </li>
                  );
                })}
              </ul>

              <div className="kgp-nav__actions">
                <LeadAssessmentTrigger
                  variant="header"
                  className="kgp-nav__cta kgp-nav__cta--ghost d-none d-xl-inline-flex"
                  onActivate={closeNav}
                >
                  {HEADER_ASSESSMENT_CTA.label}
                </LeadAssessmentTrigger>
                <Link
                  href="/contact"
                  className="kgp-nav__cta kgp-nav__cta--solid"
                  onClick={closeNav}
                >
                  Contact
                  <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>

              <div className="kgp-nav__mobile-actions d-lg-none">
                <LeadAssessmentTrigger
                  variant="header"
                  className="kgp-nav__cta kgp-nav__cta--ghost"
                  onActivate={closeNav}
                >
                  {HEADER_ASSESSMENT_CTA.label}
                </LeadAssessmentTrigger>
                <Link
                  href="/contact"
                  className="kgp-nav__cta kgp-nav__cta--solid"
                  onClick={closeNav}
                >
                  Contact
                  <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>

            <button
              type="button"
              className="kgp-nav__toggle"
              aria-expanded={navOpen}
              aria-controls="kgp-main-menu"
              aria-label={navOpen ? "Close menu" : "Open menu"}
              onClick={() => setNavOpen((o) => !o)}
            >
              <span />
              <span />
              <span />
            </button>
          </div>
        </nav>
      </div>
    </header>
  );
}
