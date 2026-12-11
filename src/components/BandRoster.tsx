import Bill, { Arrow } from "@/components/Bill";
import { players, liveBand, type Member } from "@/data/members";

const TILTS = [-0.9, 0.7, -0.4, 1.1, -0.7, 0.5];

// One rider, one bill: portrait, name, what they play, their story.
function MemberBill({ m, index }: { m: Member; index: number }) {
  return (
    <li>
      <Bill as="article" tilt={TILTS[index % TILTS.length]} i={index % 3} className="h-full flex flex-col px-5 pt-8 pb-6">
        {m.photo && (
          <img src={m.photo} alt={m.name} loading="lazy" width={800} height={600} className="plate aspect-[4/3] object-cover object-top mb-4" />
        )}
        <p className="label text-[var(--color-rust-deep)]">{m.role}</p>
        <h4 className="slab text-[1.7rem] mt-1">{m.name}</h4>
        <p className="mt-3 text-[0.95rem] leading-relaxed flex-1">{m.bio}</p>
        {m.links && m.links.length > 0 && (
          <div className="flex flex-wrap gap-x-5 mt-3 pt-2 border-t-[3px] border-double border-[var(--color-ink)]/70">
            {m.links.map((l) => (
              <a key={l.url} href={l.url} target="_blank" rel="noopener noreferrer" className="go text-xl !min-h-[40px]">
                {l.label} <Arrow className="w-4 h-4" />
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            ))}
          </div>
        )}
      </Bill>
    </li>
  );
}

function RosterGroup({ title, intro, members, className = "" }: { title: string; intro?: string; members: Member[]; className?: string }) {
  return (
    <div className={className}>
      <h3 className="gothic painted text-6xl md:text-7xl">{title}</h3>
      {intro && <p className="painted text-lg mt-3 max-w-2xl">{intro}</p>}
      <ul className={`mt-9 grid grid-cols-1 md:grid-cols-2 gap-x-7 gap-y-10 items-stretch ${members.length % 3 === 1 ? "lg:grid-cols-2" : "lg:grid-cols-3"}`}>
        {members.map((m, i) => (
          <MemberBill key={m.name} m={m} index={i} />
        ))}
      </ul>
    </div>
  );
}

export default function BandRoster() {
  return (
    <section className="container pb-20 md:pb-28">
      <p className="label text-[var(--color-amber)]">The lineup</p>
      <h2 className="slab painted text-[clamp(2.6rem,8vw,5rem)] mt-2 mb-12">The Erie Riders</h2>

      <RosterGroup title="Live band" members={liveBand} />
      <RosterGroup
        title="Studio band"
        intro="Some of the finest players in Northeast Ohio and beyond brought these story songs to life."
        members={players}
        className="mt-20 md:mt-24"
      />
    </section>
  );
}
