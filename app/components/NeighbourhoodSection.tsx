import { Eyebrow } from "./ui";

const nearby = [
  "Dubai International Academic City",
  "Silicon Central Mall",
  "GEMS Wellington Academy",
  "Fakeeh University Hospital",
  "Dubai Outlet Mall",
  "Dubai Digital Park",
];

export default function NeighbourhoodSection() {
  return (
    <section className="bg-cream-2">
      <div className="mx-auto max-w-6xl px-5 py-24 sm:px-8">
        <Eyebrow>The neighbourhood</Eyebrow>
        <h2 className="mt-5 max-w-2xl font-display text-3xl leading-tight text-ink sm:text-5xl">
          Life in Dubai Silicon Oasis
        </h2>
        <p className="mt-6 max-w-2xl text-ink-soft">
          Dubai Silicon Oasis is an established, master-planned district on the
          city&apos;s eastern growth corridor — a mixed-use tech and family hub
          with schools, retail, parks and business space already in place. The
          Grounds adds a new green residential community to it, set to be served
          by the planned Dubai Metro Blue Line.
        </p>
        <div className="mt-10">
          <p className="eyebrow text-[11px] text-gold-deep">Right nearby</p>
          <ul className="mt-5 grid gap-x-8 gap-y-3 sm:grid-cols-2 lg:grid-cols-3">
            {nearby.map((n) => (
              <li
                key={n}
                className="flex items-center gap-3 text-sm text-ink-soft"
              >
                <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-gold" />
                {n}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
