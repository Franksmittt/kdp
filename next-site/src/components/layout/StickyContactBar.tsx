import { BUSINESS } from "@/config/site";
import { whatsappHref } from "@/lib/lead";

export function StickyContactBar() {
  return (
    <div className="kgp-sticky-bar" role="navigation" aria-label="Quick contact">
      <a href={`tel:${BUSINESS.phone}`} className="kgp-sticky-bar__btn kgp-sticky-bar__btn--call">
        <i className="fa-solid fa-phone" aria-hidden="true" />
        Call
      </a>
      <a
        href={whatsappHref("Hi Rico, I need a painting quote in Krugersdorp. Suburb: ")}
        target="_blank"
        rel="noopener noreferrer"
        className="kgp-sticky-bar__btn kgp-sticky-bar__btn--wa"
      >
        <i className="fa-brands fa-whatsapp" aria-hidden="true" />
        WhatsApp
      </a>
    </div>
  );
}
