import { Link } from "wouter";
import Layout from "@/components/Layout";
import Seo from "@/components/Seo";
import PageHeader from "@/components/PageHeader";
import Bill from "@/components/Bill";
import BandRoster from "@/components/BandRoster";
import { images } from "@/data/images";

export default function Band() {
  return (
    <Layout>
      <Seo
        title="The Band | Paul Cody and The Erie Riders"
        description="Meet Paul Cody and The Erie Riders, the Northeast Ohio players behind the New Beginning album, from bass and drums to violin, harmonica, and vocals."
        path="/band"
      />
      <PageHeader eyebrow="The band" title="Paul Cody & The Erie Riders" />

      <section className="container pb-20 md:pb-28">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-10 items-start">
          <Bill tilt={-1.4} mount className="lg:col-span-5 p-3 pt-7 sm:p-4 sm:pt-8 max-w-md lg:max-w-none mx-auto w-full">
            <img src={images.heroWanted} width={1140} height={1294} alt="Paul Cody in a black hat against barn boards" className="plate" />
            <p className="label text-center mt-3">Paul Cody · Strongsville, Ohio</p>
          </Bill>

          <Bill ruled tilt={0.5} mount i={1} className="lg:col-span-7 px-8 pt-12 pb-10 sm:px-12">
            <p className="label text-[var(--color-rust-deep)]">The story</p>
            <p className="font-[family-name:var(--font-display)] font-extrabold text-2xl md:text-[1.75rem] leading-[1.2] mt-3">
              Paul has been writing, recording, and performing country, folk, and rock music since his teens.
            </p>
            <div className="mt-5 space-y-4">
              <p>
                He has led several bands in the Midwest, opening for national acts at outdoor venues with over 20,000
                attendees, as well as at more intimate indoor concert clubs.
              </p>
              <p>
                With a sound that blends old-school storytelling with '70s southern rock and today's modern country,
                Paul's music grabs you and doesn't let go. His style and voice have been compared to country icons like
                John Denver, Garth Brooks, and Clint Black.
              </p>
              <p>
                His band, The Erie Riders, is made up of some of the industry's finest. Together they bring those story
                songs to life on stage, taking audiences on a western country-rock journey from the very first note.
              </p>
              <p>
                Paul's highly anticipated 17-song double album, <em>New Beginning</em>, is now available.
              </p>
            </div>
            <div className="mt-7 flex flex-wrap gap-4 pr-1">
              <Link href="/music" className="btn btn--rust">The music</Link>
              <Link href="/live" className="btn">Live dates</Link>
            </div>
          </Bill>
        </div>
      </section>

      <BandRoster />
    </Layout>
  );
}
