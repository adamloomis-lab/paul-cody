import { Link } from "wouter";
import Layout from "@/components/Layout";
import Seo from "@/components/Seo";
import PageHeader from "@/components/PageHeader";
import Bill, { Arrow } from "@/components/Bill";
import { splitShows, type Show } from "@/data/shows";

// How crooked each bill hangs. Neighbours never share a tilt.
const TILTS = [-1.3, 0.9, -0.5, 1.5, -1, 0.6, -1.7, 1.2];

/** "Sat, May 22" -> { day: "Sat", month: "May", num: "22" } */
function splitDate(date: string) {
  const [day, rest = ""] = date.split(", ");
  const [month, num = ""] = rest.split(" ");
  return { day, month, num };
}

function directions(show: Show) {
  return show.address
    ? `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(show.address)}`
    : null;
}

// A show that is still to come: a fresh bill. Every bill on this page uses
// `mount`, never scroll-triggered reveal: the show list is the page's whole
// point, so it must not depend on an observer firing.
function UpcomingBill({ show, index }: { show: Show; index: number }) {
  const { day, month, num } = splitDate(show.date);
  const first = index === 0;
  const url = directions(show);

  return (
    <li className={first ? "sm:col-span-2 lg:col-span-6 lg:row-span-2" : "lg:col-span-3"}>
      <Bill
        as="article"
        ruled={first}
        one={!first}
        mount
        i={index}
        tilt={TILTS[index % TILTS.length]}
        className={`h-full text-center flex flex-col items-center ${first ? "justify-center" : "justify-start"} ${first ? "px-8 pt-12 pb-10 sm:px-12" : "px-5 pt-10 pb-7"}`}
      >
        {first && (
          <span className="stamp stamp--posted absolute right-5 top-7 sm:right-9 sm:top-9" style={{ rotate: "8deg" }}>
            Next up
          </span>
        )}
        {first && (
          <p className="slab text-xl sm:text-2xl mb-5 hidden lg:block">
            Paul Cody <span className="text-[var(--color-rust-deep)]">&amp;</span> The Erie Riders
            <span className="rule label block text-base mt-2 text-[var(--color-ink-soft)]">Live · in person</span>
          </p>
        )}
        <p className="label text-[var(--color-rust-deep)]">
          {day} · {show.on.slice(0, 4)}
        </p>
        <h3 className="gothic mt-1">
          <span className={`block ${first ? "text-[clamp(3.6rem,15vw,7rem)]" : "text-[3.1rem]"}`}>{month}</span>
          <span className={`block ${first ? "text-[clamp(8rem,34vw,15rem)] lg:text-[17rem] -mt-[0.04em]" : "text-[6.5rem]"}`}>{num}</span>
        </h3>
        <div aria-hidden="true" className={`rule w-full text-xs mt-2 ${first ? "max-w-md" : ""}`}>◆</div>
        <p className={`slab normal-case tracking-normal leading-[1.05] mt-3 text-balance ${first ? "text-3xl sm:text-[2.6rem]" : "text-xl"}`}>
          {show.venue}
        </p>
        {show.note && <p className="mt-3 italic font-semibold text-[var(--color-rust-deep)]">{show.note}</p>}
        <p className="label text-base mt-3 text-[var(--color-ink-soft)]">
          {show.time && <span className="block">{show.time}</span>}
          {show.city && <span className="block">{show.city}</span>}
        </p>
        {url && (
          <a href={url} target="_blank" rel="noopener noreferrer" className={`btn mt-5 ${first ? "btn--rust" : "btn--sm"}`}>
            Directions<span className="sr-only"> to {show.venue} (opens in a new tab)</span>
          </a>
        )}
      </Bill>
    </li>
  );
}

// A show already played: the bill stays on the wall, stamped. Paul wants every
// show kept as a track record for venue owners.
function PlayedBill({ show, index }: { show: Show; index: number }) {
  const { month, num } = splitDate(show.date);
  return (
    <li>
      <Bill as="article" stock="deep" mount i={Math.min(index, 8) + 3} tilt={TILTS[(index + 3) % TILTS.length] * 0.8} className="h-full px-5 pt-9 pb-12">
        <span aria-hidden="true" className="stamp stamp--posted absolute right-3 bottom-3 text-lg" style={{ "--i": Math.min(index, 8) + 3 } as React.CSSProperties}>
          Played
        </span>
        <p className="label text-base text-[var(--color-ink-soft)]">{show.on.slice(0, 4)}</p>
        <h3 className="gothic text-5xl mt-0.5">{month} {num}</h3>
        <p className="font-[family-name:var(--font-display)] font-extrabold leading-tight mt-2">{show.venue}</p>
        {show.note && <p className="text-sm italic mt-1">{show.note}</p>}
        {show.city && <p className="text-sm mt-1 text-[var(--color-ink-soft)]">{show.city}</p>}
        <span className="sr-only">Played.</span>
      </Bill>
    </li>
  );
}

export default function Live() {
  const { upcoming, past } = splitShows();

  return (
    <Layout>
      <Seo
        title="Live Shows | Paul Cody and The Erie Riders"
        description="Upcoming and past live shows from Paul Cody and The Erie Riders across Northeast Ohio, plus booking information for festivals, clubs, fairs, and private events."
        path="/live"
      />
      <PageHeader eyebrow="On stage" title="Live shows" subtitle="Catch Paul Cody and The Erie Riders live across Northeast Ohio." />

      <section className="container pb-20 md:pb-28">
        {upcoming.length > 0 ? (
          <>
            <h2 className="label painted text-2xl mb-7">Upcoming · {upcoming.length} {upcoming.length === 1 ? "date" : "dates"}</h2>
            <ul className="grid gap-x-7 gap-y-10 sm:grid-cols-2 lg:grid-cols-12 items-stretch">
              {upcoming.map((show, i) => (
                <UpcomingBill key={`${show.on}-${show.venue}`} show={show} index={i} />
              ))}
            </ul>
          </>
        ) : (
          <p className="painted text-xl max-w-xl">
            No dates on the calendar right now. Check back soon, or follow along on social for new show announcements.
          </p>
        )}

        {past.length > 0 && (
          <div className="mt-20 md:mt-28">
            <h2 className="label painted text-2xl mb-7">Previously played · every bill stays up</h2>
            <ul className="grid gap-x-6 gap-y-9 grid-cols-1 min-[480px]:grid-cols-2 lg:grid-cols-4 items-stretch">
              {past.map((show, i) => (
                <PlayedBill key={`${show.on}-${show.venue}`} show={show} index={i} />
              ))}
            </ul>
          </div>
        )}

        <div className="mt-20 md:mt-28 grid gap-12 md:grid-cols-12 md:gap-10 items-center">
          <div className="md:col-span-7">
            <h2 className="slab painted text-[clamp(2.2rem,6.4vw,4.2rem)] max-w-[13ch]">
              Want Paul at your <span className="text-[var(--color-amber)]">venue or event?</span>
            </h2>
            <p className="painted mt-4 text-lg">Booking for festivals, clubs, fairs, and private events.</p>
            <Link href="/contact" className="btn btn--paint mt-6">
              Booking information <Arrow className="w-5 h-5" />
            </Link>
          </div>
          {/* "WANTED — You at My Shows — LIVE!" poster, Paul's own, per the owner. */}
          <Bill tilt={1.6} one className="md:col-span-5 p-3 pt-7 max-w-sm md:max-w-none mx-auto">
            <img
              src="/images/wanted-live-poster.webp"
              width={1200}
              height={1358}
              alt="Paul's own poster. WANTED: you at my shows. Paul Cody LIVE"
              loading="lazy"
              className="plate"
            />
          </Bill>
        </div>
      </section>
    </Layout>
  );
}
