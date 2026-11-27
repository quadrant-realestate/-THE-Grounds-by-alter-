import { Eyebrow } from "./ui";

const connect = [
  { t: "Dubai Metro Blue Line", d: "The Grounds sits on the route of the planned Blue Line, linking Silicon Oasis to the wider metro network." },
  { t: "Major road access", d: "Quick links to Sheikh Mohammed Bin Zayed Road and the Dubai–Al Ain Road reach the whole city." },
  { t: "20 minutes to DXB", d: "Dubai International Airport, Academic City and Downtown are all a short drive away." },
];

export default function ConnectivitySection() {
  return (
    <section className="bg-green text-green-soft">
      <div className="mx-auto max-w-6xl px-5 py-24 sm:px-8">
        <Eyebrow tone="dark">Connected</Eyebrow>
        <h2 className="mt-5 max-w-2xl font-display text-3xl leading-tight text-cream sm:text-5xl">
          Easy to reach, easy to leave
        </h2>
        <div data-rvl className="mt-14 grid gap-10 md:grid-cols-3">
          {connect.map((c) => (
            <div key={c.t}>
              <h3 className="font-display text-2xl text-gold-soft">{c.t}</h3>
              <p className="mt-3 text-sm leading-relaxed text-green-soft/80">{c.d}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
