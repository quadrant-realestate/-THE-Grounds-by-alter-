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
      "The Grounds is a gated community of 1,081 townhouses and villas in its first phase in Dubai Silicon Oasis, an established master-planned district in Dubai. The villa collection includes 4-bedroom twin villas and 3 and 4-bedroom standalone villas.",
      "Every villa comes with a private garden, set around parks and walking trails. Register your interest to receive the brochure, floor plans and price list. Twin villas start from AED 4.5M.",
    ],
    facts: [
      ["Villa types", "4-bedroom twin villas; 3 & 4-bedroom standalone villas"],
      ["Community", "1,081 homes in phase 1 of a gated, green master plan"],
      ["Location", "Dubai Silicon Oasis, Dubai"],
      ["Handover", "Expected Q2 2030"],
      ["Launch", "Expected first week of December"],
      ["Prices", "Twin villas from AED 4.5M; standalone villas average AED 4.2M (3-bed) and AED 5.0M (4-bed)"],
      ["Payment plan", "60/40 with a 5% down payment"],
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
        a: "Yes. The Grounds offers 4-bedroom twin villas and 3 and 4-bedroom standalone villas in Dubai Silicon Oasis, as part of a community with 1,081 homes in its first phase.",
      },
      {
        q: "Do the villas have private gardens?",
        a: "Yes. Every home at The Grounds comes with a private garden.",
      },
      {
        q: "When will the villas be handed over?",
        a: "Handover is expected in Q2 2030. The payment plan is 60/40 with a 5% down payment.",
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
      "The Grounds offers 3 and 4-bedroom townhouses in Dubai Silicon Oasis, part of a gated community with 1,081 homes in its first phase designed around parks, walking trails and outdoor living.",
      "Each townhouse comes with a private garden. Register your interest to receive the price list, floor plans and payment schedule. 3-bedroom townhouses start from AED 2.65M and 4-bedroom townhouses from AED 3.40M.",
    ],
    facts: [
      ["Townhouse types", "3 & 4-bedroom townhouses"],
      ["Community", "1,081 homes in phase 1 of a gated, green master plan"],
      ["Location", "Dubai Silicon Oasis, Dubai"],
      ["Handover", "Expected Q2 2030"],
      ["Launch", "Expected first week of December"],
      ["Prices", "3-bed from AED 2.65M; 4-bed from AED 3.40M"],
      ["Payment plan", "60/40 with a 5% down payment"],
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
        a: "The Grounds offers 3 and 4-bedroom townhouses in Dubai Silicon Oasis, within a community with 1,081 homes in its first phase.",
      },
      {
        q: "How much do the townhouses cost?",
        a: "3-bedroom townhouses start from AED 2.65M (average built-up area 2,121 sq. ft.) and 4-bedroom townhouses from AED 3.40M (2,642 sq. ft.). Register your interest and our advisor will share the full price list.",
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
      "Off-plan townhouses and villas near Dubai International Academic City. The Grounds in Dubai Silicon Oasis: 1,081 homes in phase 1, handover Q2 2030, about 20 minutes from DXB.",
    eyebrow: "Off-plan",
    h1: "Off-plan homes near Dubai International Academic City",
    subtitle: "Townhouses and villas in Dubai Silicon Oasis, about 5 minutes from Academic City.",
    intro: [
      "The Grounds is an off-plan community of 1,081 townhouses and villas in its first phase in Dubai Silicon Oasis, about 5 minutes from Dubai International Academic City. Handover is expected in Q2 2030.",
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
        a: "Yes. The Grounds is a new launch with handover expected in Q2 2030. The payment plan is 60/40 with a 5% down payment.",
      },
      {
        q: "How far is The Grounds from the airport?",
        a: "The Grounds is around 20 minutes from Dubai International Airport (DXB).",
      },
    ],
  },
  {
    path: "/off-plan-villas-dubai",
    hero: "villa-pool",
    metaTitle: "Off-Plan Villas in Dubai",
    metaDescription:
      "Off-plan villas in Dubai at The Grounds, Dubai Silicon Oasis: 4-bedroom twin villas and 3 & 4-bedroom standalone villas with private gardens. 1,081 homes in phase 1, handover Q2 2030.",
    eyebrow: "Off-plan villas",
    h1: "Off-plan villas in Dubai",
    subtitle: "Twin and standalone villas with private gardens, in a gated community in Dubai Silicon Oasis.",
    intro: [
      "The Grounds is a new off-plan launch in Dubai Silicon Oasis: a gated community of 1,081 townhouses and villas in its first phase. The villa collection has 4-bedroom twin villas and 3 and 4-bedroom standalone villas, each with a private garden.",
      "Handover is expected in Q2 2030. Twin villas start from AED 4.5M and standalone villas average AED 4.2M to 5.0M, on a 60/40 payment plan with a 5% down payment.",
    ],
    facts: [
      ["Villa types", "4-bedroom twin villas; 3 & 4-bedroom standalone villas"],
      ["Status", "Off-plan, new launch"],
      ["Community", "1,081 homes in phase 1 of a gated, green master plan"],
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
        a: "Yes. The Grounds offers 4-bedroom twin villas and 3 and 4-bedroom standalone villas in Dubai Silicon Oasis. Twin villas start from AED 4.5M and standalone villas average AED 4.2M (3-bedroom) to AED 5.0M (4-bedroom). Register your interest to get the brochure, floor plans and price list.",
      },
      {
        q: "When will the off-plan villas be handed over?",
        a: "Handover is expected in Q2 2030.",
      },
      {
        q: "What is the payment plan for the villas?",
        a: "The payment plan is 60/40 with a 5% initial down payment. Register your interest and our advisor will send the full schedule.",
      },
    ],
  },
  {
    path: "/off-plan-townhouses-dubai",
    hero: "prices-hero",
    metaTitle: "Off-Plan Townhouses in Dubai",
    metaDescription:
      "Off-plan townhouses in Dubai at The Grounds, Dubai Silicon Oasis: 3 & 4-bedroom townhouses with private gardens in a gated community with 1,081 homes in its first phase. Handover Q2 2030.",
    eyebrow: "Off-plan townhouses",
    h1: "Off-plan townhouses in Dubai",
    subtitle: "3 & 4-bedroom townhouses with private gardens, in a gated community in Dubai Silicon Oasis.",
    intro: [
      "The Grounds is a new off-plan launch in Dubai Silicon Oasis: a gated community of 1,081 townhouses and villas in its first phase around parks and walking trails. The townhouses have 3 and 4 bedrooms and each comes with a private garden.",
      "Handover is expected in Q2 2030. Townhouses start from AED 2.65M (3-bedroom) and AED 3.40M (4-bedroom), on a 60/40 payment plan with a 5% down payment.",
    ],
    facts: [
      ["Townhouse types", "3 & 4-bedroom townhouses"],
      ["Status", "Off-plan, new launch"],
      ["Community", "1,081 homes in phase 1 of a gated, green master plan"],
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
        a: "Yes. The Grounds offers 3 and 4-bedroom townhouses in Dubai Silicon Oasis, within a community with 1,081 homes in its first phase.",
      },
      {
        q: "When will the off-plan townhouses be handed over?",
        a: "Handover is expected in Q2 2030.",
      },
      {
        q: "How do I get the price list for the townhouses?",
        a: "3-bedroom townhouses start from AED 2.65M and 4-bedroom townhouses from AED 3.40M, on a 60/40 payment plan with a 5% down payment. Register your interest and our advisor will send the full price list.",
      },
    ],
  },
  {
    path: "/dubai-silicon-oasis",
    hero: "skyline",
    metaTitle: "Dubai Silicon Oasis: Area Guide for Homebuyers",
    metaDescription:
      "A guide to Dubai Silicon Oasis for homebuyers: schools, healthcare, retail, airport and the planned Blue Line Metro, and how The Grounds fits in. Handover Q2 2030.",
    eyebrow: "Area guide",
    h1: "Dubai Silicon Oasis: an area guide for homebuyers",
    subtitle: "Schools, healthcare, retail and the road and metro links around The Grounds.",
    intro: [
      "Dubai Silicon Oasis is an established master-planned district in Dubai. It is the setting for The Grounds, a gated community of 1,081 townhouses and villas in its first phase with private gardens, parks and walking trails.",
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
      { t: "Where The Grounds fits", d: "A green, walkable community with 1,081 homes in its first phase with private gardens. Handover is expected in Q2 2030." },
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
  {
    path: "/new-townhouse-launches-dubai-2026",
    hero: "townhouse",
    metaTitle: "New Townhouse Launch in Dubai 2026",
    metaDescription:
      "New townhouse launch in Dubai: 3 & 4-bedroom townhouses at The Grounds, Dubai Silicon Oasis, from AED 2.65M on a 60/40 plan with 5% down. Launch expected first week of December.",
    eyebrow: "New launch",
    h1: "New townhouse launch in Dubai, 2026",
    subtitle: "946 townhouses in phase one, from AED 2.65M, with a 5% booking payment and handover in Q2 2030.",
    intro: [
      "The Grounds is a new off-plan community in Dubai Silicon Oasis, with its launch expected in the first week of December. Of the 1,081 homes in the first phase, 946 are townhouses: 634 three-bedroom and 312 four-bedroom homes, each with a private garden.",
      "Townhouses start from AED 2.65M for 3 bedrooms and AED 3.40M for 4 bedrooms. The payment plan is 60/40: 5% to book (AED 132,500 on a AED 2.65M home), 55% in instalments during construction and 40% on handover, expected in Q2 2030.",
    ],
    facts: [
      ["Launch", "Expected first week of December"],
      ["Townhouses in phase 1", "946 of 1,081 homes (634 three-bedroom, 312 four-bedroom)"],
      ["Starting prices", "3-bed from AED 2.65M; 4-bed from AED 3.40M"],
      ["Average built-up area", "About 2,121 sq. ft. (3-bed) and 2,642 sq. ft. (4-bed)"],
      ["Payment plan", "60/40 with a 5% down payment"],
      ["Handover", "Expected Q2 2030"],
      ["Location", "Dubai Silicon Oasis, Dubai"],
    ],
    highlights: [
      { t: "Early access", d: "Registering your interest gets you the price list, floor plans and payment schedule ahead of the public launch." },
      { t: "Low entry payment", d: "Booking takes 5% of the price, and only 40% falls due at handover." },
      { t: "Family-scale community", d: "Parks, 18 km of walking trails, 12 km of cycling tracks, two schools, two clubhouses and over 60 retail and dining outlets are planned." },
      { t: "Established district", d: "Dubai International Academic City is about 5 minutes away and DXB around 20 minutes." },
    ],
    faqs: [
      {
        q: "When is the new townhouse launch?",
        a: "The launch of The Grounds is expected in the first week of December. Register your interest to get the price list and floor plans first.",
      },
      {
        q: "How much do I pay to book a townhouse?",
        a: "Booking takes a 5% initial payment. On a AED 2.65M 3-bedroom townhouse that is AED 132,500, and on a AED 3.40M 4-bedroom townhouse AED 170,000. The rest follows the 60/40 plan.",
      },
      {
        q: "How many townhouses are in the first phase?",
        a: "Phase one has 946 townhouses out of 1,081 homes: 634 three-bedroom and 312 four-bedroom townhouses. The rest are twin and standalone villas.",
      },
    ],
  },
  {
    path: "/dubai-metro-blue-line-silicon-oasis",
    hero: "metro",
    metaTitle: "Blue Line Metro and Dubai Silicon Oasis",
    metaDescription:
      "The Grounds in Dubai Silicon Oasis is on the route of the planned Dubai Metro Blue Line. See drive times to Academic City, DXB, Dubai Outlet Mall and Downtown.",
    eyebrow: "Metro",
    h1: "Dubai Silicon Oasis and the Blue Line Metro",
    subtitle: "The Grounds sits on the route of the planned Dubai Metro Blue Line.",
    intro: [
      "The Grounds is a gated community of townhouses and villas in Dubai Silicon Oasis, on the route of the planned Dubai Metro Blue Line. The Blue Line is intended to connect the district to the wider city.",
      "Station locations and opening dates are set by the Roads and Transport Authority (RTA), so check its published plans for the latest. Until then, the area is well served by road: Dubai International Academic City is about 5 minutes away and DXB around 20 minutes.",
    ],
    facts: [
      ["Metro", "On the route of the planned Dubai Metro Blue Line"],
      ["Dubai International Academic City", "About 5 minutes by car"],
      ["GEMS Wellington Academy", "About 7 minutes by car"],
      ["Dubai Outlet Mall", "About 15 minutes by car"],
      ["DXB Airport", "About 20 minutes by car"],
      ["Downtown & The Dubai Mall", "About 25 minutes by car"],
      ["Dubai Marina", "About 35 minutes by car"],
    ],
    highlights: [
      { t: "Planned metro link", d: "The Blue Line is planned to serve the area, adding a rail option beside the road network." },
      { t: "Connected by road", d: "Drive times are approximate and depend on traffic." },
      { t: "Daily needs nearby", d: "Schools, Fakeeh University Hospital and retail are within roughly 5 to 15 minutes." },
      { t: "Built for walking and cycling", d: "Inside the community, 18 km of walking trails and 12 km of cycling tracks link the homes to parks and amenities." },
    ],
    faqs: [
      {
        q: "Is The Grounds on the Dubai Metro Blue Line route?",
        a: "Yes. The Grounds is on the route of the planned Dubai Metro Blue Line. Station locations and opening dates are set by the RTA, so confirm the latest plans with it.",
      },
      {
        q: "How far is The Grounds from Dubai airport?",
        a: "Dubai International Airport (DXB) is around 20 minutes away by car, depending on traffic.",
      },
      {
        q: "What is close to The Grounds in Dubai Silicon Oasis?",
        a: "Dubai International Academic City is about 5 minutes away, GEMS Wellington Academy and Fakeeh University Hospital roughly 5 to 7 minutes, and Dubai Outlet Mall about 15 minutes.",
      },
    ],
  },
];

export const getLanding = (path: string) => LANDINGS.find((l) => l.path === path)!;
