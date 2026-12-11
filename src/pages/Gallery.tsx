import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Layout from "@/components/Layout";
import Seo from "@/components/Seo";
import PageHeader from "@/components/PageHeader";
import { gallery } from "@/data/images";
import sizes from "@/data/gallery-sizes.json";

// Small copies and pixel sizes, written by scripts/gallery-thumbs.mjs.
const thumbs = sizes as Record<string, { thumb: string; w: number; h: number }>;

const TILTS = [-1.2, 0.8, -0.5, 1.4, 0.4, -0.9];

export default function Gallery() {
  const [lightbox, setLightbox] = useState<{ src: string; alt: string } | null>(null);

  useEffect(() => {
    if (!lightbox) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setLightbox(null);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [lightbox]);

  return (
    <Layout>
      <Seo
        title="Photo Gallery | Paul Cody and The Erie Riders"
        description="Live performance photos of Paul Cody and The Erie Riders on stage across Northeast Ohio."
        path="/gallery"
      />
      <PageHeader eyebrow="Gallery" title="On the road" subtitle="Live shots of Paul Cody and The Erie Riders, tacked up as they came in." />

      <section className="container pb-20 md:pb-28">
        <div className="columns-2 md:columns-3 lg:columns-4 gap-5">
          {gallery.map((photo, i) => (
            <button
              type="button"
              key={photo.src}
              className="bill bill--one bill--news snapshot mb-6 block w-full break-inside-avoid cursor-pointer p-2 pt-6 sm:p-2.5 sm:pt-6"
              style={{ "--tilt": `${TILTS[i % TILTS.length]}deg` } as React.CSSProperties}
              onClick={() => setLightbox(photo)}
              aria-label={`View photo: ${photo.alt}`}
            >
              <img
                src={thumbs[photo.src]?.thumb ?? photo.src}
                width={thumbs[photo.src]?.w}
                height={thumbs[photo.src]?.h}
                alt={photo.alt}
                loading={i < 8 ? "eager" : "lazy"}
                className="w-full h-auto bg-[var(--color-ink)]"
              />
            </button>
          ))}
        </div>
      </section>

      <AnimatePresence>
        {lightbox && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={lightbox.alt}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-[var(--color-beam)]/95 flex items-center justify-center p-4"
            onClick={() => setLightbox(null)}
          >
            <button type="button" aria-label="Close" autoFocus className="btn btn--paint btn--sm absolute top-4 right-5" onClick={() => setLightbox(null)}>
              Close
            </button>
            <motion.img
              initial={{ scale: 1.06, rotate: 2 }}
              animate={{ scale: 1, rotate: 0 }}
              exit={{ scale: 0.96 }}
              transition={{ duration: 0.35, ease: [0.2, 0.9, 0.25, 1] }}
              src={lightbox.src}
              alt={lightbox.alt}
              className="max-w-full max-h-[86vh] object-contain border-[10px] border-[var(--color-newsprint)] shadow-[0_30px_60px_rgba(0,0,0,0.7)]"
              onClick={(e) => e.stopPropagation()}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </Layout>
  );
}
