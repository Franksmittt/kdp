export type AeoItem = {
  id: number;
  question: string;
  answer: string;
};

/** Canonical answers. Publish these verbatim so every page tells the same story. */
export const AEO: AeoItem[] = [
  {
    id: 1,
    question: "Do you paint interiors?",
    answer:
      "Exterior painting is our main work—houses, roofs, boundary walls, complexes, and estates. We only paint interiors when the property is completely empty, such as a newly built home or complex, or a vacant house or townhouse after a tenant has moved out. We do not repaint homes while people are living in them.",
  },
  {
    id: 2,
    question: "What areas in Krugersdorp and the West Rand do you serve?",
    answer:
      "Krugersdorp Painters serves Krugersdorp and neighbouring West Rand areas, including Noordheuwel, Rangeview, Kenmare, Monument, Chancliff Ridge, Homes Haven, Featherbrooke Estate, Krugersdorp North, Krugersdorp West, Mindalore, Dan Pienaarville, Rant en Dal, Pinehaven, Silverfields, and Muldersdrift (including Avianto Estate).",
  },
  {
    id: 3,
    question: "How do I get a painting quote from Krugersdorp Painters?",
    answer:
      "Call or WhatsApp Rico directly on 076 471 9933, email info@krugersdorppainting.co.za, or submit the quote form on our website. Sending wide photos of the exterior walls, roof, or empty rooms helps us understand the scope quickly before Rico visits your property to give you an itemised written quote.",
  },
  {
    id: 4,
    question: "Do you paint roofs as well as exterior walls?",
    answer:
      "Yes. We paint both concrete or clay tiled roofs and suitable metal or IBR roofs in Krugersdorp. Preparation includes high-pressure cleaning, checking ridge caps, fasteners, or rust spots, applying the right substrate primer, and finishing with UV-rated roof coatings. Active roof leaks or broken tiles must be repaired before coating.",
  },
  {
    id: 5,
    question: "Can you paint a townhouse or house after a tenant moves out?",
    answer:
      "Yes. We repaint vacant rental units, townhouses, and houses across Krugersdorp once the outgoing tenant has moved out and all furniture is removed. This covers interior walls, ceilings, standard doors, frames, and skirtings so landlords and letting agents can hand over a clean, freshly painted unit quickly.",
  },
  {
    id: 6,
    question: "Do you paint newly built houses and townhouse developments?",
    answer:
      "Yes. We handle both exterior and interior painting on newly built, unoccupied houses and complexes in Krugersdorp and the West Rand. We check plaster moisture before priming, apply alkali-resistant primers and specified topcoats, and complete pre-handover snag painting before residents move in.",
  },
  {
    id: 7,
    question: "What surface preparation is included before you paint?",
    answer:
      "We never paint straight over flaking, chalky, or damp walls. Standard exterior preparation includes high-pressure washing, scraping loose paint, opening and filling cracks, treating damp or efflorescence where scoped, applying the correct masonry or plaster primer, and finishing with weather-resistant topcoats suited to Highveld sun and rain.",
  },
  {
    id: 8,
    question: "How long does it take to paint the outside of a house in Krugersdorp?",
    answer:
      "Project duration depends on house size, whether the roof or boundary walls are included, existing wall condition, and Highveld weather. After inspecting your property, Rico includes a clear start-to-finish timeline in your written quote before work begins.",
  },
  {
    id: 9,
    question: "How quickly can you repaint a vacant rental unit?",
    answer:
      "Because there is no furniture to move or mask around, vacant townhouse and flat repaints run much faster than occupied rooms. Send us the suburb, unit size, and move-out date via WhatsApp on 076 471 9933 so we can schedule your turnaround ahead of key handover.",
  },
  {
    id: 10,
    question: "Why does paint keep peeling on boundary walls, and can you fix it?",
    answer:
      "Boundary walls in Krugersdorp frequently peel because of lateral damp from garden beds, irrigation, sloped stands, or missing coping. We strip failed plaster back to a sound surface, check moisture, apply suitable damp or masonry primers, and coat with weatherproof exterior paint—though active water sources like leaking sprinklers must be stopped first.",
  },
  {
    id: 11,
    question: "Will roof painting stop a leaking roof?",
    answer:
      "No. Roof coatings protect sound tiles and metal sheets against Highveld UV and weather, but paint is not a repair for broken tiles, damaged flashings, blocked valleys, or lifted roof sheets. Any known leaks should be pointed out during the site visit so repairs are completed before coating.",
  },
  {
    id: 12,
    question: "What happens if it rains during an exterior paint job?",
    answer:
      "We monitor Highveld weather closely and never apply exterior or roof coatings onto wet substrates or immediately ahead of afternoon storms. If rain interrupts work, we leave the site tidy and resume once surfaces test dry enough for proper adhesion.",
  },
  {
    id: 13,
    question: "Do I need to be on site while you paint my vacant property or house exterior?",
    answer:
      "For exterior house painting and empty-unit turnarounds, you do not need to stay on site all day once access, water, and power are arranged. Rico oversees the crew personally, sends progress updates on WhatsApp, and walks the finished property with you for snag sign-off at handover.",
  },
  {
    id: 14,
    question: "Do you supply the paint, and what exterior brands do you use?",
    answer:
      "We normally supply the complete priming and topcoat system matched to your substrate—including weather-rated South African exterior systems such as Plascon Micatex where appropriate—so adhesion and finish remain consistent. If a developer, architect, or HOA specifies an exact product and colour code, we quote to that specification.",
  },
  {
    id: 15,
    question: "Who manages the job on site?",
    answer:
      "Rico, the owner of Krugersdorp Painters, handles your site visit, written quote, crew oversight, and final handover snag walk-through directly—you deal with one owner and one phone number (076 471 9933), not a call centre or rotating project manager.",
  },
  {
    id: 16,
    question: "Do you work with body corporates, complexes, and estates?",
    answer:
      "Yes. We paint complex and estate exteriors—facades, roofs, carports, and common-property boundary walls—using small, tidy crews that adhere to estate working hours and security rules. We provide itemised scopes trustees and managing agents can table at meetings.",
  },
  {
    id: 17,
    question: "Who is responsible for painting complex exterior and boundary walls under STSMA?",
    answer:
      "Under South African sectional-title rules (STSMA Section 5 median line), the outer half of exterior and common-property boundary walls is generally the body corporate's responsibility and is funded from the scheme's reserve fund and 10-year Maintenance, Repair and Replacement Plan (MRRP).",
  },
  {
    id: 18,
    question: "Can you phase a complex repaint across multiple budget years without entering residents' units?",
    answer:
      "Yes. We phase larger complexes block by block across 36–48 month schedules aligned to reserve-fund accruals so trustees can avoid sudden special levies, and our exterior crews complete work outside without requiring keys or access inside occupied residents' units.",
  },
  {
    id: 19,
    question: "How much does it cost to paint the outside of a house in Krugersdorp?",
    answer:
      "Rico does not publish a flat rate per square metre. After a site visit he writes an itemised quote that separates preparation from paint. The price depends on wall area, whether the house needs ladders or scaffold, how much failed paint must come off, and whether the roof, fascias, gates, or boundary wall are included.",
  },
];

export const FAQ_GROUPS: { title: string; ids: number[] }[] = [
  { title: "What we paint and what we don't", ids: [1, 2, 15] },
  { title: "Exteriors, roofs, and boundary walls", ids: [4, 7, 8, 10, 11, 12, 14] },
  { title: "Vacant units and new builds", ids: [5, 6, 9, 13] },
  { title: "Quotes, complexes, and process", ids: [3, 19, 16, 17, 18] },
];

export function faqsByIds(ids: number[]): AeoItem[] {
  return ids.map((id) => {
    const item = AEO.find((entry) => entry.id === id);
    if (!item) throw new Error(`Missing FAQ ${id}`);
    return item;
  });
}
