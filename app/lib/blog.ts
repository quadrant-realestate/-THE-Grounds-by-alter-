// Blog posts. Facts here must match the rest of the site (see lib/faqs.ts):
// prices from the developer brief, handover Q2 2030, launch first week of December.
export type Block =
  | { type: "h2"; text: string }
  | { type: "p"; text: string }
  | { type: "ul"; items: string[] };

export type Post = {
  slug: string;
  title: string;
  metaDescription: string;
  excerpt: string;
  img: string;
  date: string; // ISO yyyy-mm-dd
  readMins: number;
  tag: string;
  /** One-paragraph direct answer, shown first so search and AI tools can quote it. */
  answer: string;
  faqs: { q: string; a: string }[];
  related: { href: string; label: string }[];
  body: Block[];
};

export const POSTS: Post[] = [
  {
    slug: "living-in-dubai-silicon-oasis",
    title: "Living in Dubai Silicon Oasis: what to expect",
    metaDescription:
      "A guide to living in Dubai Silicon Oasis: schools, healthcare, retail, getting around and the planned Blue Line Metro, and how The Grounds fits in.",
    excerpt:
      "Schools, healthcare, retail and the road and metro links that make Dubai Silicon Oasis an established place to live.",
    img: "location-hero",
    date: "2026-11-28",
    readMins: 4,
    tag: "Area guide",
    answer:
      "Dubai Silicon Oasis is an established master-planned district in Dubai, about 5 minutes from Dubai International Academic City and around 20 minutes from DXB. The Grounds, a gated community of 1,081 townhouses and villas in its first phase, sits here, with handover expected in Q2 2030.",
    faqs: [
      { q: "How far is Dubai Silicon Oasis from the airport?", a: "Dubai International Airport (DXB) is around 20 minutes from The Grounds in Dubai Silicon Oasis." },
      { q: "Are there schools near Dubai Silicon Oasis?", a: "Yes. Dubai International Academic City is about 5 minutes away and GEMS Wellington Academy is within roughly 5 to 7 minutes of The Grounds." },
      { q: "Will there be a metro near The Grounds?", a: "The Grounds is on the route of the planned Dubai Metro Blue Line, which is designed to link Dubai Silicon Oasis to the wider metro network." },
    ],
    related: [
      { href: "/location", label: "Location and travel times" },
      { href: "/off-plan-near-dubai-academic-city", label: "Off-plan homes near Academic City" },
      { href: "/amenities", label: "Community amenities" },
    ],
    body: [
      {
        type: "p",
        text: "Dubai Silicon Oasis is an established master-planned district in Dubai. It is the setting for The Grounds, a gated community of 1,081 townhouses and villas in its first phase. Here is what daily life around it looks like.",
      },
      { type: "h2", text: "Schools and education" },
      {
        type: "p",
        text: "Dubai International Academic City is about 5 minutes from the community, and GEMS Wellington Academy is within roughly 5 to 7 minutes. For families, that keeps the school run short.",
      },
      { type: "h2", text: "Healthcare and shopping" },
      {
        type: "p",
        text: "Fakeeh University Hospital is within roughly 5 to 7 minutes, and Dubai Outlet Mall is about 15 minutes away.",
      },
      { type: "h2", text: "Getting around" },
      {
        type: "p",
        text: "Dubai International Airport (DXB) is around 20 minutes away. The community is also on the route of the planned Dubai Metro Blue Line, which is designed to link Dubai Silicon Oasis to the wider metro network.",
      },
      { type: "h2", text: "Where The Grounds fits" },
      {
        type: "p",
        text: "The Grounds is designed around private gardens, parks and walking trails, so the day-to-day setting is green and walkable. Handover is expected in Q2 2030.",
      },
    ],
  },
  {
    slug: "townhouse-or-villa-which-suits-you",
    title: "Townhouse or villa: which suits you?",
    metaDescription:
      "Compare the 3 and 4-bedroom townhouses, 4-bedroom twin villas and 3 and 4-bedroom standalone villas at The Grounds in Dubai Silicon Oasis.",
    excerpt:
      "Three home types, one thing in common: a private garden. How to think about which one fits your household.",
    img: "villa-living",
    date: "2026-11-28",
    readMins: 3,
    tag: "Buying guide",
    answer:
      "The Grounds offers three home types: 3 and 4-bedroom townhouses, 4-bedroom twin villas and 3 and 4-bedroom standalone villas. Every home has a private garden. Starting prices run from AED 2.65M for a 3-bedroom townhouse to an average of AED 5.0M for a 4-bedroom standalone villa.",
    faqs: [
      { q: "What is the difference between a twin villa and a standalone villa?", a: "A twin villa shares one wall with its neighbour, while a standalone villa stands on its own. The Grounds offers 4-bedroom twin villas and 3 and 4-bedroom standalone villas." },
      { q: "Do all homes at The Grounds have a private garden?", a: "Yes. Every townhouse and villa at The Grounds comes with a private garden." },
      { q: "When are floor plans and prices released?", a: "Starting prices are from AED 2.65M (3-bedroom townhouse), AED 3.40M (4-bedroom townhouse) and AED 4.50M (4-bedroom twin villa); standalone villas average AED 4.2M to 5.0M. Floor plans are shared on registration." },
    ],
    related: [
      { href: "/homes", label: "All home types" },
      { href: "/townhouses-dubai-silicon-oasis", label: "Townhouses in Dubai Silicon Oasis" },
      { href: "/villas-dubai-silicon-oasis", label: "Villas in Dubai Silicon Oasis" },
    ],
    body: [
      {
        type: "p",
        text: "The Grounds offers 1,081 homes in its first phase, in three types. Every one comes with a private garden, so the choice comes down to space, privacy and how you live.",
      },
      { type: "h2", text: "The three home types" },
      {
        type: "ul",
        items: [
          "3 and 4-bedroom townhouses",
          "4-bedroom twin villas",
          "3 and 4-bedroom standalone villas",
        ],
      },
      { type: "h2", text: "How they compare on price and space" },
      {
        type: "ul",
        items: [
          "3-bedroom townhouse: from AED 2.65M, about 2,121 sq. ft. built-up on average (roughly AED 1,250 per sq. ft.)",
          "4-bedroom townhouse: from AED 3.40M, about 2,642 sq. ft. (roughly AED 1,290 per sq. ft.)",
          "4-bedroom twin villa: from AED 4.50M, about 3,232 sq. ft. (roughly AED 1,390 per sq. ft.)",
          "3-bedroom standalone villa: average AED 4.20M, about 3,039 sq. ft. (roughly AED 1,380 per sq. ft.)",
          "4-bedroom standalone villa: average AED 5.00M, about 3,553 sq. ft. (roughly AED 1,410 per sq. ft.)",
        ],
      },
      {
        type: "p",
        text: "Townhouses are the most affordable way into The Grounds and make up 946 of the 1,081 homes in phase one. Villas cost more per square foot, and only 39 are standalone, so they are the scarce option. The payment plan is the same for all of them: 60/40 with a 5% down payment, with handover expected in Q2 2030. Figures are indicative until the official price list is released.",
      },
      { type: "h2", text: "Questions worth asking yourself" },
      {
        type: "ul",
        items: [
          "How many bedrooms do you need today, and in five years?",
          "Do you want a standalone home, or are you happy sharing a wall?",
          "How much garden and outdoor space matters to you?",
        ],
      },
      { type: "h2", text: "Sizes and prices" },
      {
        type: "p",
        text: "Average built-up areas run from 2,121 sq. ft. for a 3-bedroom townhouse to 3,553 sq. ft. for a 4-bedroom standalone villa. Starting prices are AED 2.65M (3-bedroom townhouse), AED 3.40M (4-bedroom townhouse) and AED 4.50M (4-bedroom twin villa); standalone villas average AED 4.2M and AED 5.0M. Register your interest to receive the full price list and floor plans.",
      },
    ],
  },
  {
    slug: "buying-off-plan-in-dubai-checklist",
    title: "Buying off-plan in Dubai: a short checklist",
    metaDescription:
      "A practical checklist for buying an off-plan home in Dubai: payment plan, handover date, financing, Golden Visa eligibility and buying from overseas.",
    excerpt:
      "Payment plan, handover, financing and the Golden Visa: what to confirm before you reserve an off-plan home.",
    img: "homes-hero",
    date: "2026-11-28",
    readMins: 4,
    tag: "Buying guide",
    answer:
      "Before buying off-plan in Dubai, confirm the payment plan, the handover date, your financing, whether the purchase may qualify for the Golden Visa, and how reservation works if you are overseas. At The Grounds, handover is expected in Q2 2030 and the payment plan is 60/40 with a 5% down payment.",
    faqs: [
      { q: "When is handover at The Grounds?", a: "Handover is expected in Q2 2030. Dates are indicative and subject to change." },
      { q: "Can I get a mortgage on an off-plan home?", a: "Mortgage options are typically available for eligible buyers. Once pricing is announced, an advisor can connect you with banking partners to compare rates." },
      { q: "Can overseas buyers buy off-plan in Dubai?", a: "Yes. International buyers can purchase in Dubai, and reservation and payment can be handled remotely." },
    ],
    related: [
      { href: "/faq", label: "Full FAQ" },
      { href: "/off-plan-near-dubai-academic-city", label: "Off-plan homes near Academic City" },
      { href: "/register", label: "Register your interest" },
    ],
    body: [
      {
        type: "p",
        text: "Off-plan means buying a home before it is complete. The questions below apply to any off-plan purchase, and we have noted where The Grounds stands on each.",
      },
      { type: "h2", text: "1. The payment plan" },
      {
        type: "p",
        text: "Ask how much is due on booking, how instalments are scheduled and what is due at handover. The Grounds payment plan is 60/40, with a 5% initial down payment.",
      },
      { type: "h2", text: "2. The handover date" },
      {
        type: "p",
        text: "Handover at The Grounds is expected in Q2 2030. Treat dates as indicative and subject to change.",
      },
      { type: "h2", text: "3. Financing" },
      {
        type: "p",
        text: "Mortgage options are typically available for eligible buyers. Once pricing is announced, an advisor can connect you with banking partners to compare rates.",
      },
      { type: "h2", text: "4. Golden Visa" },
      {
        type: "p",
        text: "Eligible UAE property purchases may qualify for the UAE Golden Visa. Eligibility depends on the latest criteria, so confirm with an advisor before you buy.",
      },
      { type: "h2", text: "5. Buying from overseas" },
      {
        type: "p",
        text: "International buyers can purchase in Dubai, and reservation and payment can be handled remotely.",
      },
    ],
  },
  {
    slug: "what-is-a-vitality-community",
    title: "What is a vitality community?",
    metaDescription:
      "What a vitality community is, and how The Grounds in Dubai Silicon Oasis is designed around parks, walking trails, private gardens and wellness.",
    excerpt:
      "A community designed so that moving outdoors, resting and meeting neighbours are part of the everyday layout.",
    img: "wellness",
    date: "2026-11-28",
    readMins: 3,
    tag: "Lifestyle",
    answer:
      "A vitality community is planned so outdoor living and wellness are part of daily routines. The Grounds, in Dubai Silicon Oasis, is described as Dubai's first: a gated community of 1,081 townhouses and villas in its first phase with private gardens, parks and walking trails.",
    faqs: [
      { q: "What is The Grounds?", a: "The Grounds is a gated community of 1,081 townhouses and villas in its first phase in Dubai Silicon Oasis, designed around private gardens, parks, walking trails and wellness." },
      { q: "Does every home have outdoor space?", a: "Yes. Every home at The Grounds comes with a private garden, and parks and walking trails run through the community." },
    ],
    related: [
      { href: "/amenities", label: "Community amenities" },
      { href: "/why", label: "Why The Grounds" },
      { href: "/homes", label: "The homes" },
    ],
    body: [
      {
        type: "p",
        text: "The Grounds is described as Dubai's first vitality community: a place planned so that outdoor living and wellness are built into daily routines, not added on afterwards.",
      },
      { type: "h2", text: "What that looks like here" },
      {
        type: "ul",
        items: [
          "A private garden with every home",
          "Parks and walking trails across the community",
          "A gated setting of 1,081 townhouses and villas in its first phase",
          "Wellness as a design theme, not an afterthought",
        ],
      },
      { type: "h2", text: "Explore the details" },
      {
        type: "p",
        text: "See the amenities page for the full picture of parks, trails and wellness spaces, and register your interest to receive the brochure at launch.",
      },
    ],
  },
];

export function getPost(slug: string): Post | undefined {
  return POSTS.find((p) => p.slug === slug);
}

export function formatDate(iso: string): string {
  return new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
}
