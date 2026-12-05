import Link from "next/link";
import { krugersdorpSuburbs } from "@/content/suburbs";

export function HomeEstatesStrip() {
  return (
    <section className="kgp-lp-estates" aria-labelledby="home-estates-heading">
      <div className="container">
        <div className="kgp-lp-estates__head">
          <p className="kgp-lp-eyebrow">Areas</p>
          <h2 id="home-estates-heading">Krugersdorp suburbs we paint</h2>
        </div>
        <ul className="kgp-lp-estates__list">
          {krugersdorpSuburbs().map((suburb) => (
            <li key={suburb.slug}>
              <Link href={suburb.path}>{suburb.name}</Link>
            </li>
          ))}
          <li>
            <Link href="/service-areas/muldersdrift/avianto-estate">Avianto, Muldersdrift</Link>
          </li>
        </ul>
        <p className="kgp-lp-estates__note">
          <Link href="/service-areas/krugersdorp">All Krugersdorp and West Rand areas</Link>
        </p>
      </div>
    </section>
  );
}
