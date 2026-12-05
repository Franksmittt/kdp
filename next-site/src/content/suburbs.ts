export type Suburb = {
  slug: string;
  name: string;
  region: "krugersdorp" | "muldersdrift";
  path: string;
  title: string;
  description: string;
  h1: string;
  intro: string[];
  local: { heading: string; paragraphs: string[] };
  extraFaq: { question: string; answer: string };
  neighbours: { href: string; label: string }[];
  serviceNotes?: Partial<
    Record<"exterior" | "roof" | "wall" | "vacant" | "new" | "complex", string>
  >;
};

export const SUBURBS: Suburb[] = [
  {
    slug: "noordheuwel",
    name: "Noordheuwel",
    region: "krugersdorp",
    path: "/service-areas/krugersdorp/noordheuwel",
    title: "Painters Noordheuwel | Exterior, Roof & Empty Units",
    description:
      "House exteriors, tiled roofs, boundary walls, and vacant-unit repaints in Noordheuwel, Krugersdorp. Owner-managed by Rico. Call 076 471 9933.",
    h1: "Exterior and empty-unit painters in Noordheuwel, Krugersdorp",
    intro: [
      "Noordheuwel is one of the busiest residential painting areas we work in: freestanding family homes, tiled roofs, street boundary walls, and older townhouse blocks between tenants.",
      "Rico quotes the outside of the house first. If a unit is empty after a move-out, or a new house is still unoccupied, we paint inside as well. We do not repaint rooms people are living in.",
    ],
    local: {
      heading: "Noordheuwel houses, roofs, and townhouses",
      paragraphs: [
        "Most Noordheuwel jobs are plastered face-brick-trim homes with concrete tile roofs that have chalked in the Highveld sun. We wash, scrape failed paint, fill cracks, prime, and coat walls and, where asked, the roof.",
        "Townhouse blocks here often need a facade and perimeter-wall refresh while residents stay in their units. Interior work waits until a unit is vacant and the furniture is out.",
      ],
    },
    extraFaq: {
      question: "Do you paint occupied houses in Noordheuwel?",
      answer:
        "We paint the outside of occupied houses. We only paint inside when the house or townhouse is empty, such as after a tenant moves out or on a new build before anyone moves in.",
    },
    neighbours: [
      { href: "/service-areas/krugersdorp/rangeview", label: "Rangeview" },
      { href: "/service-areas/krugersdorp/kenmare", label: "Kenmare" },
      { href: "/service-areas/krugersdorp/monument", label: "Monument" },
    ],
  },
  {
    slug: "rangeview",
    name: "Rangeview",
    region: "krugersdorp",
    path: "/service-areas/krugersdorp/rangeview",
    title: "Painters Rangeview | Exterior Houses & Roofs",
    description:
      "Exterior house painting, sloped-site roofs, and boundary walls in Rangeview, Krugersdorp. Highveld prep, owner-managed by Rico. 076 471 9933.",
    h1: "Exterior and empty-unit painters in Rangeview, Krugersdorp",
    intro: [
      "Rangeview stands sit on higher ground. North-facing plaster and roofs take more sun, and the daily temperature swing opens hairline cracks in rigid paint.",
      "We schedule exterior work around weather, wash and scrape before any topcoat, and plan access on sloped plots so ladders and wash water stay off gardens and paving.",
    ],
    local: {
      heading: "Sun, slope, and Rangeview roofs",
      paragraphs: [
        "Quartzite ridges around Rangeview mean many stands step down the slope. Retaining edges and lower boundary walls hold damp even when the upper walls look dry. We check moisture before we prime those walls.",
        "Roof coatings here are for sound tiles and metal sheets. If a valley or flashing is leaking, that repair happens before any coating. Empty houses for sale or between tenants can be painted inside once they are clear of furniture.",
      ],
    },
    extraFaq: {
      question: "Can you paint a Rangeview house on a steep stand?",
      answer:
        "Yes. We plan ladder and wash access for sloped Rangeview stands and we do not coat exterior walls or roofs when rain is about to hit. Rico includes the access plan in the written quote.",
    },
    neighbours: [
      { href: "/service-areas/krugersdorp/noordheuwel", label: "Noordheuwel" },
      { href: "/service-areas/krugersdorp/chancliff-ridge", label: "Chancliff Ridge" },
      { href: "/service-areas/krugersdorp/monument", label: "Monument" },
    ],
  },
  {
    slug: "chancliff-ridge",
    name: "Chancliff Ridge",
    region: "krugersdorp",
    path: "/service-areas/krugersdorp/chancliff-ridge",
    title: "Painters Chancliff Ridge | Walls, Roofs & Boundaries",
    description:
      "Exterior painting for Chancliff Ridge homes and townhouses in Krugersdorp, including boundary walls on clay stands. Call Rico on 076 471 9933.",
    h1: "Exterior and empty-unit painters in Chancliff Ridge, Krugersdorp",
    intro: [
      "Chancliff Ridge mixes freestanding homes and townhouse clusters on terraced stands. The painting that fails first is usually the boundary or retaining wall, not the front door.",
      "We strip failed plaster where damp has pushed it off, prime what is sound, and coat the exterior. Interior painting is only for a unit that is empty.",
    ],
    local: {
      heading: "Clay stands and retaining walls",
      paragraphs: [
        "Expansive clay and garden beds banked against plaster hold water against the wall. Paint over that damp peels again after the first wet season. We look for efflorescence and soft plaster before we quote a colour.",
        "Townhouse clusters need one block finished and left tidy before the next block starts, so parking and visitor access stay open. Send photos of the wall and the facade and Rico will say whether a site visit is needed.",
      ],
    },
    extraFaq: {
      question: "Why does Chancliff Ridge boundary paint peel?",
      answer:
        "Garden irrigation, soil against the plaster, and lateral damp on sloped stands push moisture through the wall. We strip the failed coat, check the wall is dry enough, and prime before the topcoat. A leaking sprinkler has to be fixed first.",
    },
    neighbours: [
      { href: "/service-areas/krugersdorp/rangeview", label: "Rangeview" },
      { href: "/service-areas/krugersdorp/homes-haven", label: "Homes Haven" },
      { href: "/service-areas/krugersdorp/featherbrooke-estate", label: "Featherbrooke Estate" },
    ],
  },
  {
    slug: "homes-haven",
    name: "Homes Haven",
    region: "krugersdorp",
    path: "/service-areas/krugersdorp/homes-haven",
    title: "Painters Homes Haven | Complex Exteriors & Vacant Units",
    description:
      "Townhouse exteriors, perimeter walls, and vacant-unit turnarounds in Homes Haven, Krugersdorp. Rico on 076 471 9933.",
    h1: "Exterior and empty-unit painters in Homes Haven, Krugersdorp",
    intro: [
      "Homes Haven is mostly security complexes and townhouses. The work is perimeter walls, facades, and the occasional empty unit between tenants.",
      "Crews stay outside occupied units. When a landlord has the keys and the furniture is gone, we repaint the inside for the next tenant.",
    ],
    local: {
      heading: "Tight access and rental turnarounds",
      paragraphs: [
        "Visitor parking and narrow internal roads mean we stage one area at a time and pack wash equipment away at the end of the day. Perimeter walls are the street face of the scheme, so colour is matched to what the complex already uses.",
        "Letting agents usually need a vacant townhouse back on the market quickly. Send the unit size, the suburb, and the date the tenant leaves. We do not start interior work while anyone is still living there.",
      ],
    },
    extraFaq: {
      question: "Can you repaint a Homes Haven townhouse between tenants?",
      answer:
        "Yes, once the outgoing tenant has moved out and the furniture is gone. We paint walls, ceilings, doors, frames, and skirtings so the unit is ready for key handover.",
    },
    neighbours: [
      { href: "/service-areas/krugersdorp/chancliff-ridge", label: "Chancliff Ridge" },
      { href: "/service-areas/krugersdorp/noordheuwel", label: "Noordheuwel" },
      { href: "/service-areas/krugersdorp/featherbrooke-estate", label: "Featherbrooke Estate" },
    ],
  },
  {
    slug: "featherbrooke-estate",
    name: "Featherbrooke Estate",
    region: "krugersdorp",
    path: "/service-areas/krugersdorp/featherbrooke-estate",
    title: "Painters Featherbrooke Estate | Exteriors & New Builds",
    description:
      "Featherbrooke Estate exteriors with HOA colours and weekday contractor hours. Empty homes painted before move-in. 076 471 9933.",
    h1: "Exterior and empty-unit painters in Featherbrooke Estate",
    intro: [
      "Featherbrooke painting has to follow estate rules: agreed colours, contractor access, and working hours that the estate actually allows.",
      "We paint roofs, facades, and boundary walls without asking residents for house keys. New builds and vacant homes can be painted inside before anyone moves in.",
    ],
    local: {
      heading: "Estate hours and colour rules",
      paragraphs: [
        "Contractor access on Featherbrooke is typically weekdays 07:00 to 17:00, with a December and January builder halt that we schedule around. Biometric or security sign-in is arranged before the crew arrives.",
        "North-facing plaster on the estate fades faster than shaded walls. We prime chalky surfaces instead of coating over them, and we match colours the aesthetics committee has already approved. Send the elevation photos and the estate rules you were given.",
      ],
    },
    extraFaq: {
      question: "Do you follow Featherbrooke contractor hours?",
      answer:
        "Yes. We work inside the estate's weekday contractor window, usually 07:00 to 17:00, and we plan around the December and January builder halt. Those hours are estate access rules, not a promise that the phone is only answered then.",
    },
    neighbours: [
      { href: "/service-areas/krugersdorp/homes-haven", label: "Homes Haven" },
      { href: "/service-areas/muldersdrift/avianto-estate", label: "Avianto Estate" },
      { href: "/service-areas/krugersdorp/chancliff-ridge", label: "Chancliff Ridge" },
    ],
  },
  {
    slug: "monument",
    name: "Monument",
    region: "krugersdorp",
    path: "/service-areas/krugersdorp/monument",
    title: "Painters Monument Krugersdorp | Houses, Roofs & Walls",
    description:
      "Exterior painting for older Monument homes: plaster, facebrick trim, parapets, and roofs. Empty-house repaints before a sale. Call 076 471 9933.",
    h1: "Exterior and empty-unit painters in Monument, Krugersdorp",
    intro: [
      "Monument's older houses need more prep than a new plaster wall. Failed coats, parapet cracks, and tired tile roofs are the usual brief.",
      "We also paint the inside of a Monument house when it is empty for a sale or after the owners have moved out. Lived-in room repaints are not part of the work.",
    ],
    local: {
      heading: "Older plaster, facebrick, and parapets",
      paragraphs: [
        "Many Monument streetscapes mix painted plaster with facebrick. We coat the plaster and trim that was painted before, and we do not paint facebrick that was meant to stay bare unless you ask for that in writing.",
        "Parapet cracks and open ridges let water in behind a fresh coat. On a Monument house we check the parapet flashing and the facebrick-to-plaster joints before any topcoat, and we look at tile-roof ridges before a roof coating is quoted. Those items are listed separately from paint.",
        "A pre-sale repaint is timed for when the house is empty. Exterior work can start while you still have access. Interior rooms wait until the furniture is out, which is usually the week of occupation or transfer.",
      ],
    },
    serviceNotes: {
      exterior: "Older plaster and the facebrick-to-plaster joints, not a new-estate brief.",
      roof: "Check parapets and tile ridges before any coating.",
      wall: "Boundary walls with failed coping or open cracks.",
      vacant: "Pre-sale interior only once the house is empty.",
      new: "Infill builds in Monument, painted before occupation.",
      complex: "Smaller townhouse blocks, one section at a time.",
    },
    extraFaq: {
      question: "Can you refresh a Monument house before it is sold?",
      answer:
        "Yes. We paint the exterior while you still have access, and we paint interior rooms only after the house is empty of furniture. Rico walks the finished work with you before handover.",
    },
    neighbours: [
      { href: "/service-areas/krugersdorp/kenmare", label: "Kenmare" },
      { href: "/service-areas/krugersdorp/noordheuwel", label: "Noordheuwel" },
      { href: "/service-areas/krugersdorp/rangeview", label: "Rangeview" },
    ],
  },
  {
    slug: "kenmare",
    name: "Kenmare",
    region: "krugersdorp",
    path: "/service-areas/krugersdorp/kenmare",
    title: "Painters Kenmare | Exterior Houses & Roofs",
    description:
      "Exterior wall and roof painting for established Kenmare homes in Krugersdorp, including shaded walls under mature trees. 076 471 9933.",
    h1: "Exterior and empty-unit painters in Kenmare, Krugersdorp",
    intro: [
      "Kenmare is established houses on leafy streets. Shade, moss on shaded plaster, and older colour schemes are the local conditions, not a new-estate brief.",
      "We wash shaded walls properly, scrape what is loose, and prime before colour. If the house is empty, we can repaint the interior in the same visit plan.",
    ],
    local: {
      heading: "Mature trees and shaded walls",
      paragraphs: [
        "Trees close to the house keep walls damp after rain and drop debris onto roofs. Shaded plaster often grows algae. We wash that off and let the wall dry before primer, and we clear leaf litter from valleys before a roof coating. High-pressure washing has to lift the growth without driving water into open cracks.",
        "Boundary walls under garden irrigation and tree roots are checked for damp before they are coated. Beds and pools are covered so wash water does not run into them. We do not cut trees or redo the garden.",
        "Owners here often want a colour close to the original streetscape. We can brush out samples on the boundary wall before drums are tinted. Empty-home turnarounds cover walls, ceilings, doors, and skirtings once furniture is out.",
      ],
    },
    serviceNotes: {
      exterior: "Shaded walls washed and dried before primer.",
      roof: "Leaf litter cleared from valleys before coating.",
      wall: "Irrigation and tree-root damp checked first.",
      vacant: "Empty-house turnaround, rooms clear of furniture.",
      new: "New work only while the house is still unoccupied.",
      complex: "Street-facing walls on established complexes.",
    },
    extraFaq: {
      question: "Will washing a Kenmare wall damage the garden?",
      answer:
        "We protect beds and paving and we control where the wash water runs. Tell Rico about delicate plants or a pool on the site visit so the setup keeps them clear.",
    },
    neighbours: [
      { href: "/service-areas/krugersdorp/monument", label: "Monument" },
      { href: "/service-areas/krugersdorp/noordheuwel", label: "Noordheuwel" },
      { href: "/service-areas/krugersdorp/homes-haven", label: "Homes Haven" },
    ],
  },
  {
    slug: "avianto-estate",
    name: "Avianto Estate",
    region: "muldersdrift",
    path: "/service-areas/muldersdrift/avianto-estate",
    title: "Avianto Estate Painters Muldersdrift | Exteriors & New Builds",
    description:
      "Exterior and new-build painting at Avianto Estate, Muldersdrift. Plaster, stone, and timber kept to the estate guidelines. Rico: 076 471 9933.",
    h1: "Exterior and new-build painting in Avianto Estate, Muldersdrift",
    intro: [
      "Avianto Estate is in Muldersdrift, off the R114 northeast of Krugersdorp, not inside Krugersdorp itself. We still quote it from the West Rand.",
      "The houses combine plaster, stone, and exterior timber. New phases need first-coat systems while the house is empty. We do not come back for room-by-room touch-ups after furniture is in.",
    ],
    local: {
      heading: "New builds and estate finishes",
      paragraphs: [
        "Active residential releases on the estate, including phases such as San Donato, Verona, and Le Jardin, need paint on dry new plaster before occupation. We moisture-check fresh plaster and use an alkali-resistant primer before topcoat.",
        "Stone and timber are not painted the same way as plaster. We coat what the specification says to coat and leave stone that is meant to stay natural. Estate quiet hours and contractor sign-in are part of the programme.",
      ],
    },
    extraFaq: {
      question: "Do you paint new houses at Avianto before the owner moves in?",
      answer:
        "Yes. New-build exterior and interior painting is done while the house is unoccupied. Once furniture is moved in, we do not return for occupied room repaints.",
    },
    neighbours: [
      { href: "/service-areas/krugersdorp/featherbrooke-estate", label: "Featherbrooke Estate" },
      { href: "/service-areas/krugersdorp", label: "Krugersdorp areas" },
      { href: "/new-build-painting", label: "New-build painting" },
    ],
  },
];

export function krugersdorpSuburbs() {
  return SUBURBS.filter((suburb) => suburb.region === "krugersdorp");
}

export function getSuburb(region: Suburb["region"], slug: string) {
  return SUBURBS.find((suburb) => suburb.region === region && suburb.slug === slug);
}

export const HUB_ALSO = [
  "Krugersdorp North",
  "Krugersdorp West",
  "Mindalore",
  "Dan Pienaarville",
  "Rant en Dal",
  "Pinehaven",
  "Silverfields",
];
