import { Link } from "wouter";
import Layout from "@/components/Layout";

// A bare patch of wall: four nail holes and the corner of a bill that has been
// torn down.
export default function NotFound() {
  return (
    <Layout>
      <section className="container py-20 md:py-28">
        <div className="relative max-w-xl min-h-[26rem] p-8 sm:p-12 border-2 border-dashed border-[var(--color-cream)]/25">
          {["top-3 left-3", "top-3 right-3", "bottom-3 left-3", "bottom-3 right-3"].map((pos) => (
            <span key={pos} aria-hidden="true" className={`absolute ${pos} w-2.5 h-2.5 rounded-full bg-black shadow-[0_1px_0_rgba(255,255,255,0.15)]`} />
          ))}
          <div
            aria-hidden="true"
            className="bill bill--bare absolute top-0 left-0 w-24 h-20 sm:w-32 sm:h-24"
            style={{ clipPath: "polygon(0 0, 100% 0, 78% 22%, 60% 30%, 44% 58%, 20% 66%, 0 100%)" }}
          />
          <h1 className="relative pt-12 sm:pt-10">
            <span className="wanted painted block text-[clamp(5rem,22vw,9rem)] text-[var(--color-amber)]">404</span>
            <span className="slab painted block text-3xl md:text-4xl mt-2">This bill came down.</span>
          </h1>
          <p className="painted relative mt-4 text-lg max-w-sm">
            The page you were after isn't on the wall any more, or never was. The shows still are.
          </p>
          <div className="relative mt-7 flex flex-wrap gap-4">
            <Link href="/live" className="btn btn--paint">See live dates</Link>
            <Link href="/" className="btn btn--outline">Go home</Link>
          </div>
        </div>
      </section>
    </Layout>
  );
}
