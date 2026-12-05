const PILLARS = [
  {
    title: "Exterior first",
    text: "Houses, roofs, boundary walls, townhouses, and estates. No furniture to move, and tenants stay inside their units.",
  },
  {
    title: "Empty properties too",
    text: "We paint inside when a unit is vacant after move-out, or when a new build is still unoccupied.",
  },
  {
    title: "Owner-managed",
    text: "Rico quotes the job, runs the crew, and walks the snags with you. One phone number.",
  },
] as const;

export function HomeWhySection() {
  return (
    <section className="kgp-lp-why" aria-labelledby="home-why-heading">
      <div className="container">
        <header className="kgp-lp-section-head kgp-lp-section-head--left">
          <p className="kgp-lp-eyebrow">Why us</p>
          <h2 id="home-why-heading">Why Krugersdorp owners call Rico</h2>
        </header>

        <ul className="kgp-lp-why__grid">
          {PILLARS.map((item, index) => (
            <li key={item.title}>
              <span className="kgp-lp-why__num">0{index + 1}</span>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </li>
          ))}
        </ul>

        <div className="kgp-lp-honest">
          <p className="kgp-lp-honest__label">The honest part</p>
          <p className="kgp-lp-honest__text">
            We&apos;re rarely the cheapest quote on the table. Proper prep and
            the right coatings cost more upfront — and years less in redos.
            And if something isn&apos;t right at handover, we come back and
            sort it.
          </p>
        </div>
      </div>
    </section>
  );
}
