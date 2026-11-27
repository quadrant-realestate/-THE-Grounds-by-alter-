import { Eyebrow } from "./ui";

const groups = [
  {
    t: "Wellness & recreation",
    items: [
      "Swimming pools",
      "Fitness facilities",
      "Jogging & cycling trails",
      "Sports courts",
    ],
  },
  {
    t: "Green & outdoors",
    items: [
      "A central landscaped park",
      "Pocket parks & lawns",
      "Shaded walkways",
      "Community gardens",
    ],
  },
  {
    t: "Family & education",
    items: [
      "Schools close by",
      "Nurseries",
      "Children's play areas",
      "Safe, walkable streets",
    ],
  },
  {
    t: "Community & retail",
    items: [
      "Community centre",
      "Retail & dining",
      "Mosque",
      "Gathering & event spaces",
    ],
  },
];

export default function AmenitiesDetailSection() {
  return (
    <section className="bg-green text-green-soft">
      <div className="mx-auto max-w-6xl px-5 py-24 sm:px-8">
        <Eyebrow tone="dark">Everything on your doorstep</Eyebrow>
        <h2 className="mt-5 max-w-2xl font-display text-3xl leading-tight text-cream sm:text-5xl">
          A full life, close to home
        </h2>
        <div data-rvl className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {groups.map((g) => (
            <div key={g.t}>
              <h3 className="font-display text-xl text-gold-soft">{g.t}</h3>
              <ul className="mt-4 space-y-2.5">
                {g.items.map((i) => (
                  <li
                    key={i}
                    className="flex items-center gap-3 text-sm text-green-soft/85"
                  >
                    <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-gold" />
                    {i}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <p className="mt-10 text-xs text-green-soft/60">
          Amenities are indicative and confirmed in full at launch.
        </p>
      </div>
    </section>
  );
}
