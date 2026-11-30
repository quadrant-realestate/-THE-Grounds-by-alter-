// Search landing pages. Facts here must match the rest of the site (see lib/faqs.ts).
export type Landing = {
  path: string;
  hero: string;
  metaTitle: string;
  metaDescription: string;
  eyebrow: string;
  h1: string;
  subtitle: string;
  intro: string[];
  facts: [string, string][];
  highlights: { t: string; d: string }[];
  faqs: { q: string; a: string }[];
};

export const LANDINGS: Landing[] = [
  {
    path: "/villas-dubai-silicon-oasis",
    hero: "villa",
    metaTitle: "Villas in Dubai Silicon Oasis",
    metaDescription:
      "Twin villas and standalone villas in Dubai Silicon Oasis at The Grounds: 4-bedroom twin villas and 3 & 4-bedroom standalone villas with private gardens. Handover Q2 2030.",
    eyebrow: "Villas",
    h1: "Villas in Dubai Silicon Oasis",
    subtitle: "4-bedroom twin villas and 3 & 4-bedroom standalone villas, each with a private garden.",
    intro: [
      "The Grounds is a gated community of 1,800 townhouses and villas in Dubai Silicon Oasis, an established master-planned district in Dubai. The villa collection includes 4-bedroom twin villas and 3 and 4-bedroom standalone villas.",
      "Every villa comes with a private garden, set around parks and walking trails. Register your interest to receive the brochure, floor plans and price list first.",
    ],
    facts: [
      ["Villa types", "4-bedroom twin villas; 3 & 4-bedroom standalone villas"],
      ["Community", "1,800 homes in a gated, green master plan"],
      ["Location", "Dubai Silicon Oasis, Dubai"],
      ["Handover", "Expected Q2 2030"],
      ["Launch", "Expected first week of December"],
      ["Prices", "Announced at launch"],
    ],
    highlights: [
      { t: "Private gardens", d: "Each villa has its own garden, with parks and walking trails across the community." },
      { t: "Established district", d: "Dubai Silicon Oasis sits near Dubai International Academic City and Dubai Outlet Mall." },
      { t: "Close to schools and healthcare", d: "GEMS Wellington Academy and Fakeeh University Hospital are within roughly 5 to 7 minutes." },
      { t: "Connected", d: "Around 20 minutes from DXB, and on the route of the planned Dubai Metro Blue Line." },
    ],
    faqs: [
      {
        q: "Are there villas in Dubai Silicon Oasis at The Grounds?",
        a: "Yes. The Grounds offers 4-bedroom twin villas and 3 and 4-bedroom standalone villas in Dubai Silicon Oasis, as part of a community of 1,800 homes.",
      },
      {
        q: "Do the villas have private gardens?",
        a: "Yes. Every home at The Grounds comes with a private garden.",
      },
      {
        q: "When will the villas be handed over?",
        a: "Handover is expected in Q2 2030. The payment plan is released at launch.",
      },
    ],
  },
  {
    path: "/townhouses-dubai-silicon-oasis",
    hero: "townhouse",
    metaTitle: "Townhouses in Dubai Silicon Oasis",
    metaDescription:
      "3 & 4-bedroom townhouses in Dubai Silicon Oasis at The Grounds, a gated community with private gardens, parks and trails. Handover Q2 2030. Register for priority access.",
    eyebrow: "Townhouses",
    h1: "Townhouses in Dubai Silicon Oasis",
    subtitle: "3 & 4-bedroom townhouses with private gardens, on green, walkable streets.",
    intro: [
      "The Grounds offers 3 and 4-bedroom townhouses in Dubai Silicon Oasis, part of a gated community of 1,800 homes designed around parks, walking trails and outdoor living.",
      "Each townhouse comes with a private garden. Register your interest to be first to receive the price list, floor plans and payment plan when they are released at launch.",
    ],
    facts: [
      ["Townhouse types", "3 & 4-bedroom townhouses"],
      ["Community", "1,800 homes in a gated, green master plan"],
      ["Location", "Dubai Silicon Oasis, Dubai"],
      ["Handover", "Expected Q2 2030"],
      ["Launch", "Expected first week of December"],
      ["Prices", "Announced at launch"],
    ],
    highlights: [
      { t: "Private gardens", d: "A garden of your own, with shared parks and trails just outside." },
      { t: "Walkable community", d: "Green, walkable streets and open spaces run through the master plan." },
      { t: "Near education and retail", d: "Dubai International Academic City is about 5 minutes away and Dubai Outlet Mall about 15." },
      { t: "Connected", d: "Around 20 minutes from DXB, and on the route of the planned Dubai Metro Blue Line." },
    ],
    faqs: [
      {
        q: "What townhouses are available at The Grounds?",
        a: "The Grounds offers 3 and 4-bedroom townhouses in Dubai Silicon Oasis, within a community of 1,800 homes.",
      },
      {
        q: "How much do the townhouses cost?",
        a: "Prices are released at launch. Register your interest and our advisor will share the price list as soon as it is announced.",
      },
      {
        q: "Is financing available for townhouses?",
        a: "Mortgage options are typically available for eligible buyers. Once pricing is announced, our advisor can connect you with banking partners to compare rates.",
      },
    ],
  },
  {
    path: "/off-plan-near-dubai-academic-city",
    hero: "location-hero",
    metaTitle: "Off-Plan Homes near Dubai Academic City",
    metaDescription:
      "Off-plan townhouses and villas near Dubai International Academic City. The Grounds in Dubai Silicon Oasis: 1,800 homes, handover Q2 2030, about 20 minutes from DXB.",
    eyebrow: "Off-plan",
    h1: "Off-plan homes near Dubai International Academic City",
    subtitle: "Townhouses and villas in Dubai Silicon Oasis, about 5 minutes from Academic City.",
    intro: [
      "The Grounds is an off-plan community of 1,800 townhouses and villas in Dubai Silicon Oasis, about 5 minutes from Dubai International Academic City. Handover is expected in Q2 2030.",
      "The area is already established, with schools, a university hospital, retail and major roads nearby, and the planned Dubai Metro Blue Line is designed to serve Dubai Silicon Oasis.",
    ],
    facts: [
      ["Location", "Dubai Silicon Oasis, Dubai"],
      ["Dubai Int'l Academic City", "About 5 minutes"],
      ["Dubai Outlet Mall", "About 15 minutes"],
      ["DXB airport", "About 20 minutes"],
      ["Handover", "Expected Q2 2030"],
      ["Launch", "Expected first week of December"],
    ],
    highlights: [
      { t: "Established surroundings", d: "An existing master-planned district rather than an empty site." },
      { t: "Schools and healthcare", d: "GEMS Wellington Academy and Fakeeh University Hospital are within roughly 5 to 7 minutes." },
      { t: "Metro on the way", d: "On the route of the planned Dubai Metro Blue Line." },
      { t: "Priority access", d: "Register your interest ahead of the public launch for the brochure, floor plans and price list." },
    ],
    faqs: [
      {
        q: "Is The Grounds close to Dubai International Academic City?",
        a: "Yes. The Grounds is in Dubai Silicon Oasis, about 5 minutes from Dubai International Academic City.",
      },
      {
        q: "Is The Grounds off-plan?",
        a: "Yes. The Grounds is a new launch with handover expected in Q2 2030. Prices and the payment plan are released at launch.",
      },
      {
        q: "How far is The Grounds from the airport?",
        a: "The Grounds is around 20 minutes from Dubai International Airport (DXB).",
      },
    ],
  },
  {
    path: "/off-plan-villas-dubai",
    hero: "villa",
    metaTitle: "Off-Plan Villas in Dubai",
    metaDescription:
      "Off-plan villas in Dubai at The Grounds, Dubai Silicon Oasis: 4-bedroom twin villas and 3 & 4-bedroom standalone villas with private gardens. 1,800 homes, handover Q2 2030.",
    eyebrow: "Off-plan villas",
    h1: "Off-plan villas in Dubai",
    subtitle: "Twin and standalone villas with private gardens, in a gated community in Dubai Silicon Oasis.",
    intro: [
      "The Grounds is a new off-plan launch in Dubai Silicon Oasis: a gated community of 1,800 townhouses and villas. The villa collection has 4-bedroom twin villas and 3 and 4-bedroom standalone villas, each with a private garden.",
      "Handover is expected in Q2 2030. Prices, floor plans and the payment plan are released at launch, and anyone who registers their interest receives them first.",
    ],
    facts: [
      ["Villa types", "4-bedroom twin villas; 3 & 4-bedroom standalone villas"],
      ["Status", "Off-plan, new launch"],
      ["Community", "1,800 homes in a gated, green master plan"],
      ["Location", "Dubai Silicon Oasis, Dubai"],
      ["Handover", "Expected Q2 2030"],
      ["Launch", "Expected first week of December"],
    ],
    highlights: [
      { t: "Private gardens", d: "Every villa has its own garden, with parks and walking trails across the community." },
      { t: "Established district", d: "Dubai Silicon Oasis is already built up, with Dubai International Academic City about 5 minutes away." },
      { t: "Everyday needs nearby", d: "GEMS Wellington Academy and Fakeeh University Hospital are within roughly 5 to 7 minutes." },
      { t: "Connected", d: "Around 20 minutes from DXB, and on the route of the planned Dubai Metro Blue Line." },
    ],
    faqs: [
      {
        q: "Can I buy an off-plan villa at The Grounds?",
        a: "Yes. The Grounds offers 4-bedroom twin villas and 3 and 4-bedroom standalone villas in Dubai Silicon Oasis. Register your interest to get the brochure, floor plans and price list when they are released at launch.",
      },
      {
        q: "When will the off-plan villas be handed over?",
        a: "Handover is expected in Q2 2030.",
      },
      {
        q: "What is the payment plan for the villas?",
        a: "The payment plan is released at launch. Register your interest and our advisor will send it to you as soon as it is announced.",
      },
    ],
  },
  {
    path: "/off-plan-townhouses-dubai",
    hero: "townhouse",
    metaTitle: "Off-Plan Townhouses in Dubai",
    metaDescription:
      "Off-plan townhouses in Dubai at The Grounds, Dubai Silicon Oasis: 3 & 4-bedroom townhouses with private gardens in a gated community of 1,800 homes. Handover Q2 2030.",
    eyebrow: "Off-plan townhouses",
    h1: "Off-plan townhouses in Dubai",
    subtitle: "3 & 4-bedroom townhouses with private gardens, in a gated community in Dubai Silicon Oasis.",
    intro: [
      "The Grounds is a new off-plan launch in Dubai Silicon Oasis: a gated community of 1,800 townhouses and villas around parks and walking trails. The townhouses have 3 and 4 bedrooms and each comes with a private garden.",
      "Handover is expected in Q2 2030. Prices, floor plans and the payment plan are released at launch, and anyone who registers their interest receives them first.",
    ],
    facts: [
      ["Townhouse types", "3 & 4-bedroom townhouses"],
      ["Status", "Off-plan, new launch"],
      ["Community", "1,800 homes in a gated, green master plan"],
      ["Location", "Dubai Silicon Oasis, Dubai"],
      ["Handover", "Expected Q2 2030"],
      ["Launch", "Expected first week of December"],
    ],
    highlights: [
      { t: "Private gardens", d: "A garden of your own, with shared parks and trails just outside." },
      { t: "Walkable streets", d: "Green, walkable streets and open spaces run through the master plan." },
      { t: "Near education and retail", d: "Dubai International Academic City is about 5 minutes away and Dubai Outlet Mall about 15." },
      { t: "Connected", d: "Around 20 minutes from DXB, and on the route of the planned Dubai Metro Blue Line." },
    ],
    faqs: [
      {
        q: "Are there off-plan townhouses at The Grounds?",
        a: "Yes. The Grounds offers 3 and 4-bedroom townhouses in Dubai Silicon Oasis, within a community of 1,800 homes.",
      },
      {
        q: "When will the off-plan townhouses be handed over?",
        a: "Handover is expected in Q2 2030.",
      },
      {
        q: "How do I get the price list for the townhouses?",
        a: "Prices are released at launch. Register your interest and our advisor will send the price list and payment plan as soon as they are announced.",
      },
    ],
  },
  {
    path: "/dubai-silicon-oasis",
    hero: "location-hero",
    metaTitle: "Dubai Silicon Oasis: Area Guide for Homebuyers",
    metaDescription:
      "A guide to Dubai Silicon Oasis for homebuyers: schools, healthcare, retail, airport and the planned Blue Line Metro, and how The Grounds fits in. Handover Q2 2030.",
    eyebrow: "Area guide",
    h1: "Dubai Silicon Oasis: an area guide for homebuyers",
    subtitle: "Schools, healthcare, retail and the road and metro links around The Grounds.",
    intro: [
      "Dubai Silicon Oasis is an established master-planned district in Dubai. It is the setting for The Grounds, a gated community of 1,800 townhouses and villas with private gardens, parks and walking trails.",
      "Dubai International Academic City is about 5 minutes away, Dubai International Airport (DXB) is around 20 minutes, and the planned Dubai Metro Blue Line is designed to link the area to the wider metro network.",
    ],
    facts: [
      ["Dubai Int'l Academic City", "About 5 minutes"],
      ["GEMS Wellington Academy", "Roughly 5 to 7 minutes"],
      ["Fakeeh University Hospital", "Roughly 5 to 7 minutes"],
      ["Dubai Outlet Mall", "About 15 minutes"],
      ["DXB airport", "About 20 minutes"],
      ["Metro", "On the route of the planned Blue Line"],
    ],
    highlights: [
      { t: "Schools and education", d: "Dubai International Academic City and GEMS Wellington Academy keep the school run short." },
      { t: "Healthcare and shopping", d: "Fakeeh University Hospital is within roughly 5 to 7 minutes, and Dubai Outlet Mall about 15." },
      { t: "Getting around", d: "Around 20 minutes from DXB, with the planned Dubai Metro Blue Line on the way." },
      { t: "Where The Grounds fits", d: "A green, walkable community of 1,800 homes with private gardens. Handover is expected in Q2 2030." },
    ],
    faqs: [
      {
        q: "How far is Dubai Silicon Oasis from the airport?",
        a: "Dubai International Airport (DXB) is around 20 minutes from The Grounds in Dubai Silicon Oasis.",
      },
      {
        q: "Are there schools near Dubai Silicon Oasis?",
        a: "Yes. Dubai International Academic City is about 5 minutes away and GEMS Wellington Academy is within roughly 5 to 7 minutes of The Grounds.",
      },
      {
        q: "Will there be a metro near The Grounds?",
        a: "The Grounds is on the route of the planned Dubai Metro Blue Line, which is designed to link Dubai Silicon Oasis to the wider metro network.",
      },
    ],
  },
];

export const getLanding = (path: string) => LANDINGS.find((l) => l.path === path)!;
