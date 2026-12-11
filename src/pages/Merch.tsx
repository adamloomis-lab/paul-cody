import { Link } from "wouter";
import Layout from "@/components/Layout";
import Seo from "@/components/Seo";
import PageHeader from "@/components/PageHeader";
import Bill from "@/components/Bill";
import { site } from "@/data/site";
import { FacebookIcon, InstagramIcon } from "@/components/icons";

export default function Merch() {
  return (
    <Layout>
      <Seo
        title="Merch | Paul Cody and The Erie Riders"
        description="Paul Cody and The Erie Riders merchandise is coming soon. Grab the New Beginning album and follow along on social in the meantime."
        path="/merch"
      />
      <PageHeader eyebrow="Merch" title="Coming soon" />

      <section className="container pb-24 md:pb-32">
        <Bill ruled one tilt={-1.2} mount className="max-w-xl px-8 pt-12 pb-10 sm:px-12 text-center">
          <p className="label text-[var(--color-rust-deep)]">Notice</p>
          <h2 className="gothic text-[clamp(4rem,17vw,6.5rem)] mt-2">Merch is on the way</h2>
          <div aria-hidden="true" className="rule text-xs mt-3">◆</div>
          <p className="mt-4">
            Shirts, hats, and more are coming soon. In the meantime, the best way to support Paul is to grab the new album
            and follow along on social.
          </p>
          <div className="mt-7 flex flex-wrap justify-center gap-4 pr-1">
            <Link href="/music" className="btn btn--rust">Get the album</Link>
            <a href={site.social.facebook} target="_blank" rel="noopener noreferrer" className="btn">
              <FacebookIcon className="w-5 h-5" /> Facebook
            </a>
            <a href={site.social.instagram} target="_blank" rel="noopener noreferrer" className="btn">
              <InstagramIcon className="w-5 h-5" /> Instagram
            </a>
          </div>
        </Bill>
      </section>
    </Layout>
  );
}
