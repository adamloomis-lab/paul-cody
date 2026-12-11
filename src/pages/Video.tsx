import Layout from "@/components/Layout";
import Seo from "@/components/Seo";
import PageHeader from "@/components/PageHeader";
import Bill from "@/components/Bill";
import { images, videos } from "@/data/images";
import { youtubeIds, youtubeChannel, videoNotes } from "@/data/videos";

const TILTS = [-0.7, 0.5, -0.3, 0.8, -0.5, 0.4];

export default function Video() {
  return (
    <Layout>
      <Seo
        title="Videos | Paul Cody and The Erie Riders"
        description="Music videos and live performances from Paul Cody and The Erie Riders, including the One Man One Guitar single and clips from the New Beginning album."
        path="/video"
      />
      <PageHeader eyebrow="Video" title="Now showing" subtitle="Music videos, live performances, and more from Paul Cody." />

      <section className="container pb-16 md:pb-20">
        <div className="grid gap-10 md:grid-cols-12 md:gap-8 items-start">
          <Bill tilt={-1} mount className="md:col-span-5 lg:col-span-4 p-3 pt-7 sm:p-4 sm:pt-8 max-w-sm md:max-w-none mx-auto w-full">
            {/* The feature is portrait (576 x 720), so its frame is too. */}
            <video controls preload="none" poster={images.heroWanted} className="block w-full aspect-[4/5] object-cover bg-black border-2 border-[var(--color-ink)]">
              <source src={videos.oneManOneGuitar} type="video/mp4" />
            </video>
            <p className="label text-center text-base mt-3">Feature · One Man, One Guitar</p>
          </Bill>

          <div className="md:col-span-7 lg:col-span-8 grid gap-8 sm:grid-cols-2 md:grid-cols-1 lg:grid-cols-2">
            {[videos.clip17, videos.clip15].map((src, i) => (
              <Bill key={src} tilt={i ? -0.6 : 0.9} mount i={i + 1} className="p-3 pt-7">
                <video controls preload="none" poster={images.heroPoster} className="block w-full aspect-video bg-black border-2 border-[var(--color-ink)]">
                  <source src={src} type="video/mp4" />
                </video>
                <p className="label text-center text-base mt-3">Short reel {i + 1}</p>
              </Bill>
            ))}
          </div>
        </div>
      </section>

      <section className="container pb-20 md:pb-28">
        <h2 className="gothic painted text-6xl md:text-7xl">From the channel</h2>
        <ul className="mt-9 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-7 gap-y-10">
          {youtubeIds.map((id, i) => (
            <li key={id} className="self-start">
              <Bill stock="news" tilt={TILTS[i % TILTS.length]} className="p-3 pt-7">
                <iframe
                  className="block w-full aspect-video border-2 border-[var(--color-ink)] bg-black"
                  src={`https://www.youtube-nocookie.com/embed/${id}`}
                  title={`Paul Cody video ${i + 1}`}
                  loading="lazy"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
                {videoNotes[id] && (
                  <p className="mt-3 text-sm leading-relaxed">
                    <span className="label text-base text-[var(--color-rust-deep)]">{videoNotes[id].label}</span>{" "}
                    {videoNotes[id].text}
                  </p>
                )}
              </Bill>
            </li>
          ))}
        </ul>

        <div className="mt-14">
          <a href={youtubeChannel} target="_blank" rel="noopener noreferrer" className="btn btn--paint">
            Subscribe on YouTube<span className="sr-only"> (opens in a new tab)</span>
          </a>
        </div>
      </section>
    </Layout>
  );
}
