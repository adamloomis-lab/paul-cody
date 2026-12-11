import { useRef, useState } from "react";
import { Link } from "wouter";
import { useInView } from "framer-motion";
import Layout from "@/components/Layout";
import Seo from "@/components/Seo";
import Bill, { Arrow } from "@/components/Bill";
import { images, videos } from "@/data/images";
import { site } from "@/data/site";
import { press } from "@/data/press";
import { splitShows } from "@/data/shows";

// Cleveland Music Awards 2026. Paul asked for the nomination at the very top of
// the home page (Dec 3 2026): it is a bill in the first screen, and the full
// flyer he supplied hangs directly below. The flyer's QR code can't be scanned
// from the phone it is shown on, so the flyer and both buttons link to the page
// the QR points at. Take the bill and the flyer down after January 31, 2027.
const CMA_VOTE_URL = "https://nocover.com/cma/nominee/paul-cody-and-the-erie-riders";

function Hero() {
  const { upcoming } = splitShows();
  const next = upcoming[0];

  return (
    <section className="container pt-8 pb-16 md:pt-12 md:pb-24">
      <div className="grid gap-10 lg:grid-cols-12 lg:gap-8 items-start">
        {/* The bill. Paul's own "Wanted: you at my shows" poster, set in type,
            around the hero shot he asked for (green guitar against the planks). */}
        <Bill ruled tilt={-1.1} mount className="lg:col-span-5 px-7 pt-10 pb-8 sm:px-10 lg:pt-9 lg:pb-7 text-center">
          <p className="wanted text-[clamp(3.1rem,15.5vw,5.6rem)] lg:text-[clamp(3.4rem,6.3vw,5.9rem)]">Wanted</p>
          <p className="rule font-[family-name:var(--font-display)] italic font-semibold text-xl sm:text-2xl mt-1">
            you at my shows
          </p>
          <div className="plate mt-4 overflow-hidden aspect-[5/4] sm:aspect-[4/3]">
            <img
              src="/images/hero-guitar-900.webp"
              srcSet="/images/hero-guitar-640.webp 640w, /images/hero-guitar-900.webp 900w, /images/hero-guitar-1400.webp 1400w"
              sizes="(max-width: 1024px) 82vw, 460px"
              width={900}
              height={1329}
              fetchPriority="high"
              alt="Paul Cody in a black hat, holding a green guitar against weathered barn boards"
              className="w-full h-full object-cover object-[50%_16%] scale-[1.22] origin-[52%_30%]"
            />
          </div>
          <h1 className="mt-4">
            <span className="gothic block whitespace-nowrap text-[clamp(4.4rem,23vw,8.5rem)] lg:text-[clamp(4.4rem,7.2vw,6.5rem)]">Paul Cody</span>
            <span className="slab block whitespace-nowrap text-[clamp(1.05rem,5.3vw,2rem)] lg:text-[clamp(1rem,1.78vw,1.6rem)] tracking-[0.04em] mt-1">
              &amp; The Erie Riders
            </span>
          </h1>
          <p className="rule label mt-3 text-base sm:text-lg text-[var(--color-rust-deep)]">Country · Folk · Southern rock</p>
          <div className="mt-5 flex flex-wrap justify-center gap-4 pr-1">
            <Link href="/music" className="btn btn--rust">Hear the new album</Link>
            <Link href="/live" className="btn">See live dates</Link>
          </div>
        </Bill>

        <div className="lg:col-span-7 lg:pl-6 xl:pl-10">
          <p className="slab painted text-[clamp(2rem,6.6vw,4.4rem)] lg:mt-6 max-w-[13ch]">
            Story songs, <span className="text-[var(--color-amber)]">sung loud</span> across Northeast Ohio.
          </p>
          <p className="painted mt-5 max-w-md text-lg">
            Old-school storytelling, '70s southern rock and today's country, from Paul Cody and a band of the
            region's finest players.
          </p>

          <div className="mt-10 grid gap-8 sm:grid-cols-2 sm:gap-6 items-start">
            {next && (
              <Bill as="article" one tilt={1.4} i={2} mount className="px-6 pt-9 pb-6 text-center">
                <p className="label text-[var(--color-rust-deep)]">Next show</p>
                <p className="gothic text-6xl mt-2">{next.date.replace(/^(\w+), /, "$1 ")}</p>
                <p className="label text-base text-[var(--color-ink-soft)]">{next.on.slice(0, 4)}{next.time ? ` · ${next.time}` : ""}</p>
                <p className="slab text-xl mt-3 normal-case tracking-normal leading-tight">{next.venue}</p>
                {next.city && <p className="mt-1 text-sm text-[var(--color-ink-soft)]">{next.city}</p>}
                <Link href="/live" className="go mt-3 text-[var(--color-ink)]">
                  All dates <Arrow className="w-5 h-5" />
                </Link>
              </Bill>
            )}

            <Bill as="article" stock="news" tilt={-1.8} i={3} mount className="px-6 pt-9 pb-6 text-center sm:mt-10">
              <p className="label text-[var(--color-rust-deep)]">Official nominee</p>
              <h2 className="slab text-[1.7rem] mt-2">Best Country</h2>
              <p className="mt-2 text-sm leading-snug">
                Cleveland Music Awards 2026.
                <br />
                Sunday, January 31, 2027, Encore Event Center, Strongsville.
              </p>
              <a href={CMA_VOTE_URL} target="_blank" rel="noopener noreferrer" className="btn btn--sm mt-4">
                Vote for Paul<span className="sr-only"> (opens in a new tab)</span>
              </a>
            </Bill>
          </div>
        </div>
      </div>
    </section>
  );
}

function NomineeFlyer() {
  return (
    <section aria-label="Cleveland Music Awards flyer" className="container pb-16 md:pb-24">
      <Bill as="a" stock="news" tilt={0.6} href={CMA_VOTE_URL} target="_blank" rel="noopener noreferrer" className="block max-w-4xl mx-auto p-3 pt-7 sm:p-4 sm:pt-8">
        <img
          src={images.cmaNominee}
          width={1640}
          height={624}
          loading="lazy"
          alt="Paul Cody and The Erie Riders, official nominee for Best Country at the Cleveland Music Awards 2026. Sunday, January 31, 2027, Encore Event Center, Strongsville. Opens the voting page in a new tab."
          className="w-full h-auto border-2 border-[var(--color-ink)]"
        />
      </Bill>
    </section>
  );
}

function AlbumFeature() {
  return (
    <section className="container pb-20 md:pb-28">
      <div className="grid gap-12 md:grid-cols-12 md:gap-8 items-center">
        {/* The sleeve, with the record easing out of it. */}
        <div className="md:col-span-6 lg:col-span-5 lg:col-start-2">
          <Link href="/music" aria-label={`${site.album.title}, the album`} className="sleeve group relative block w-[78%] sm:w-[70%] md:w-[80%] rotate-[-3deg]">
            <span
              aria-hidden="true"
              className="absolute top-[4%] left-[30%] h-[92%] aspect-square transition-[translate] duration-500 ease-[var(--ease-press)] group-hover:translate-x-[22%] group-focus-visible:translate-x-[22%]"
            >
              <span className="disc block w-full h-full rounded-full shadow-[0_10px_24px_rgba(0,0,0,0.6)]" />
            </span>
            <img
              src={images.album}
              width={1000}
              height={1000}
              loading="lazy"
              alt={`${site.album.title} album cover: Paul Cody in a black hat against barn boards`}
              className="relative w-full border-2 border-[var(--color-ink)] shadow-[0_22px_34px_-12px_rgba(0,0,0,0.8)] transition-[translate] duration-500 ease-[var(--ease-press)] group-hover:-translate-x-[4%]"
            />
          </Link>
        </div>

        <Bill ruled tilt={1} className="md:col-span-6 lg:col-span-5 px-8 pt-11 pb-9 sm:px-10">
          <p className="label text-[var(--color-rust-deep)]">Out now · {site.album.descriptor}</p>
          <h2 className="slab text-[clamp(2.2rem,9.5vw,3.4rem)] md:text-[clamp(2rem,3.7vw,3.2rem)] mt-2">{site.album.title}</h2>
          <p className="mt-4">
            Seventeen songs across two discs. Old-school storytelling, '70s southern rock and today's country, all on one
            record.
          </p>
          <Link href="/music" className="btn btn--rust mt-6">
            Get it / stream it <Arrow className="w-5 h-5" />
          </Link>
        </Bill>
      </div>
    </section>
  );
}

function TheSound() {
  return (
    <section className="container pb-20 md:pb-28">
      <Bill stock="deep" tilt={-0.5} className="px-7 pt-11 pb-9 sm:px-12 md:pt-14 md:pb-12">
        <div className="grid gap-8 md:grid-cols-12 md:gap-10 items-end">
          <div className="md:col-span-7">
            <h2 className="label text-[var(--color-rust-deep)]">The sound</h2>
            <p className="label text-base text-[var(--color-ink-soft)] mt-3">A voice compared to</p>
            <p className="mt-1" aria-label="John Denver, Garth Brooks and Clint Black">
              <span className="gothic block whitespace-nowrap text-[clamp(3.6rem,19vw,9rem)] md:text-[clamp(4rem,11.5vw,9rem)]">John Denver</span>
              <span className="slab block whitespace-nowrap text-[clamp(1.9rem,9.6vw,4.1rem)] md:text-[clamp(2rem,5.4vw,4.1rem)]">Garth Brooks</span>
              <span className="wanted block whitespace-nowrap text-[clamp(1.9rem,9.4vw,4.4rem)] md:text-[clamp(2rem,5.6vw,4.4rem)] mt-2 text-[var(--color-rust-deep)]">Clint Black</span>
            </p>
          </div>
          <div className="md:col-span-5">
            <p>
              Paul's music blends old-school storytelling with '70s southern rock and modern country, and it grabs you and
              doesn't let go. His band, The Erie Riders, is made up of some of the industry's finest.
            </p>
            <Link href="/band" className="go mt-4 text-[var(--color-ink)]">
              Read the full story <Arrow className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </Bill>
    </section>
  );
}

function NowShowing() {
  const video = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);

  return (
    <section className="container pb-20 md:pb-28">
      <div className="grid gap-10 md:grid-cols-12 md:gap-8 items-center">
        <div className="md:col-span-6 md:order-2 lg:col-span-6 lg:col-start-7">
          <h2 className="slab painted text-[clamp(2.8rem,12vw,6.5rem)] md:text-[clamp(3rem,7.4vw,6.5rem)]">
            Now <span className="block text-[var(--color-amber)]">showing</span>
          </h2>
          <p className="painted mt-5 text-lg max-w-sm">One Man, One Guitar. The single, start to finish, filmed up close.</p>
          <Link href="/video" className="go painted mt-3">
            More videos <Arrow className="w-5 h-5" />
          </Link>
        </div>
        <Bill tilt={-1.2} className="md:col-span-6 lg:col-span-4 lg:col-start-2 p-3 pt-7 sm:p-4 sm:pt-8 max-w-sm md:max-w-none mx-auto w-full">
          <div className="relative border-2 border-[var(--color-ink)] bg-black">
            {/* The film is portrait (576 x 720), so the frame is too. */}
            <video ref={video} controls={playing} preload="none" poster={images.heroWanted} className="block w-full aspect-[4/5] object-cover bg-black">
              <source src={videos.oneManOneGuitar} type="video/mp4" />
            </video>
            {!playing && (
              <button
                type="button"
                onClick={() => {
                  setPlaying(true);
                  void video.current?.play();
                }}
                className="play group absolute inset-0 flex items-end justify-center pb-8"
                aria-label="Play the film: One Man, One Guitar"
              >
                <span className="btn btn--rust">
                  <svg viewBox="0 0 24 24" className="w-5 h-5" fill="currentColor" aria-hidden="true"><path d="M7 4v16l14-8z" /></svg>
                  Play the film
                </span>
              </button>
            )}
          </div>
          <p className="label text-center text-base mt-3">One Man, One Guitar · 3 min 42</p>
        </Bill>
      </div>
    </section>
  );
}

const CLIP_TILTS = [-1.6, 1.1, -0.6, 1.8, -1.2];

function Press() {
  return (
    <section className="container pb-20 md:pb-28">
      <h2 className="slab painted text-[clamp(2.4rem,8vw,4.4rem)]">In the press</h2>
      <ul className="mt-10 grid gap-x-6 gap-y-9 sm:grid-cols-2 lg:grid-cols-6">
        {press.map((p, i) => (
          <li key={p.url} className={i < 2 ? "lg:col-span-3" : "lg:col-span-2"}>
            <Bill
              as="a"
              stock="news"
              one
              tilt={CLIP_TILTS[i % CLIP_TILTS.length]}
              i={i}
              href={p.url}
              target="_blank"
              rel="noopener noreferrer"
              className="block h-full px-6 pt-9 pb-6"
            >
              <span className="label block text-[var(--color-rust-deep)]">{p.outlet}</span>
              <span className={`block font-[family-name:var(--font-display)] font-extrabold leading-[1.12] mt-2 ${i < 2 ? "text-2xl md:text-[1.75rem]" : "text-xl"}`}>
                {p.title}
              </span>
              <span className="label mt-4 inline-flex items-center gap-2 text-base">
                Read it <Arrow className="w-4 h-4" />
                <span className="sr-only"> (opens in a new tab)</span>
              </span>
            </Bill>
          </li>
        ))}
      </ul>
    </section>
  );
}

function CornfieldOutro() {
  // The cornfield-at-sunset title film ("Paul Cody & The Erie Riders" animates
  // in over the field). Sits just above the footer per the owner's request,
  // at its native 16:9 so the baked-in title never crops. The file only starts
  // downloading once the visitor scrolls near it.
  const titleVideo = useRef<HTMLVideoElement>(null);
  const nearTitleVideo = useInView(titleVideo, { once: true, margin: "800px 0px" });
  return (
    <section aria-label="Title film" className="border-t-[6px] border-[var(--color-beam)]">
      <video
        className="w-full aspect-video object-cover"
        ref={titleVideo}
        src={nearTitleVideo ? videos.hero : undefined}
        poster={images.heroPoster}
        autoPlay
        muted
        loop
        playsInline
        preload="none"
        aria-label="Paul Cody and The Erie Riders title film over a cornfield at sunset"
      />
    </section>
  );
}

export default function Home() {
  return (
    <Layout>
      <Seo
        title="Paul Cody and The Erie Riders | Country, Folk & Southern Rock"
        description="Paul Cody and The Erie Riders blend old-school storytelling, '70s southern rock and modern country. Hear the double album New Beginning and book the band."
        path="/"
      />
      <Hero />
      <NomineeFlyer />
      <AlbumFeature />
      <TheSound />
      <NowShowing />
      <Press />
      <CornfieldOutro />
    </Layout>
  );
}
