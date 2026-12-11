import Layout from "@/components/Layout";
import Seo from "@/components/Seo";
import PageHeader from "@/components/PageHeader";
import Bill, { Arrow } from "@/components/Bill";
import { images } from "@/data/images";
import { site } from "@/data/site";

const tracks = [
  { name: "New Beginning", note: "Title track" },
  { name: "Raise a Glass", note: "Featured single, live version included" },
  { name: "Thank You Mom", note: "Closing track" },
];

// A way to get the record, printed like an admission ticket: a stub on the
// left, the details on the right, a perforation between.
function Ticket({ href, stub, title, detail }: { href?: string; stub: string; title: string; detail: string }) {
  const body = (
    <>
      <span className="gothic flex items-center justify-center w-[5.2rem] shrink-0 text-2xl text-center border-r-2 border-dashed border-[var(--color-ink)]/60 px-2 py-4">
        {stub}
      </span>
      <span className="flex-1 px-4 py-3">
        <span className="block font-[family-name:var(--font-display)] font-extrabold text-lg leading-tight">{title}</span>
        <span className="block text-sm text-[var(--color-ink-soft)]">{detail}</span>
      </span>
      {href && <Arrow className="ticket-arrow w-6 h-6 mr-4 self-center shrink-0" />}
    </>
  );
  const cls = "bill bill--bare bill--deep flex items-stretch w-full text-left";
  return href ? (
    <a href={href} target={href.startsWith("mailto:") ? undefined : "_blank"} rel="noopener noreferrer" className={`${cls} ticket`}>
      {body}
    </a>
  ) : (
    <div className={cls}>{body}</div>
  );
}

export default function Music() {
  const { album, email } = site;
  return (
    <Layout>
      <Seo
        title="New Beginning Album | Paul Cody and The Erie Riders"
        description="New Beginning, the 17-song double album from Paul Cody and The Erie Riders. Stream or buy on Bandcamp, Amazon, and iTunes, or order a signed CD."
        path="/music"
      />
      <PageHeader eyebrow={`Out now · ${album.descriptor}`} title="New Beginning" subtitle="From Paul Cody and The Erie Riders." />

      <section className="container pb-20 md:pb-28">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-10 items-start">
          <div className="lg:col-span-5 lg:sticky lg:top-32">
            <div className="relative w-[80%] sm:w-[62%] lg:w-[84%] rotate-[-3deg]">
              <span
                aria-hidden="true"
                className="disc absolute top-[4%] left-[28%] h-[92%] aspect-square rounded-full shadow-[0_10px_24px_rgba(0,0,0,0.6)]"
              />
              <img
                src={images.album}
                width={1000}
                height={1000}
                alt="New Beginning album cover: Paul Cody in a black hat against barn boards"
                className="relative w-full border-2 border-[var(--color-ink)] shadow-[0_22px_34px_-12px_rgba(0,0,0,0.8)]"
              />
            </div>
          </div>

          <div className="lg:col-span-7 space-y-12">
            <Bill ruled tilt={0.6} mount className="px-8 pt-12 pb-10 sm:px-12">
              <p className="label text-[var(--color-rust-deep)]">About the record</p>
              <p className="font-[family-name:var(--font-display)] font-extrabold text-2xl md:text-[1.7rem] leading-[1.2] mt-3">
                Paul Cody leaves nothing on the table, baring his soul in the tradition of old country and '70s southern
                rock icons.
              </p>
              <div className="mt-5 space-y-4">
                <p>
                  He does it like today's modern country storytellers too, like Chris Stapleton and Luke Combs. His voice
                  is all his own, but will likely remind you at times of John Denver and Glen Campbell, and at others of
                  Johnny Cash or Glenn Frey with the harmonies of The Eagles.
                </p>
                <p>
                  With so many styles and characters in these story songs, you'll be transported on a western
                  country-rock journey from the title track, <em>New Beginning</em>, all the way to the ethereal ending
                  song, <em>Thank You Mom</em>.
                </p>
              </div>
            </Bill>

            <div>
              <h2 className="gothic painted text-6xl">Get the album</h2>
              <div className="mt-6 space-y-4">
                <Ticket href={album.bandcamp} stub="Band camp" title="Bandcamp" detail="Album, lyrics and artwork, or single songs" />
                <Ticket href={album.amazon} stub="Amazon" title="Amazon Music" detail="Stream and buy" />
                <Ticket stub="iTunes" title="iTunes / Apple Music" detail={album.itunesSearch} />
                <Ticket
                  href={`mailto:${email}?subject=Signed CD: New Beginning`}
                  stub={album.signedCdPrice}
                  title="Signed physical CD"
                  detail="Email Paul to order"
                />
              </div>
            </div>

            <Bill stock="news" tilt={-0.8} one className="px-8 pt-11 pb-8 sm:px-10 max-w-xl">
              <h2 className="label text-[var(--color-rust-deep)]">Track highlights</h2>
              <ul className="mt-3">
                {tracks.map((t) => (
                  <li key={t.name} className="flex items-baseline gap-3 py-2.5 border-b border-dotted border-[var(--color-ink)]/50 last:border-0">
                    <span className="font-[family-name:var(--font-display)] font-extrabold text-xl">{t.name}</span>
                    <span className="flex-1" />
                    <span className="text-sm text-right text-[var(--color-ink-soft)]">{t.note}</span>
                  </li>
                ))}
              </ul>
            </Bill>
          </div>
        </div>
      </section>
    </Layout>
  );
}
