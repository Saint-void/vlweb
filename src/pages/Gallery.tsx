import { useState } from 'react';
import { motion } from 'motion/react';
import { ChevronDown, Sparkles } from 'lucide-react';
import Navigation from '../components/Navigation';
import Footer from '../components/Footer';
import { GALLERY_HERO_IMAGE, GALLERY_SECTIONS } from '../data/serviceContent';

const INITIAL_SECTIONS = GALLERY_SECTIONS.slice(0, 3);
const MORE_SECTIONS = GALLERY_SECTIONS.slice(3);

export default function Gallery() {
  const [showMoreSections, setShowMoreSections] = useState(false);
  const displayedSections = showMoreSections
    ? [...INITIAL_SECTIONS, ...MORE_SECTIONS]
    : INITIAL_SECTIONS;

  return (
    <div className="min-h-screen overflow-x-hidden bg-[#faf6f7] text-[#2e1c22] selection:bg-[#f7d0db] selection:text-[#b8435f]">
      <Navigation />

      <section className="relative flex h-[35vh] items-center justify-center sm:h-[45vh] md:h-[60vh]">
        <div className="absolute inset-0 z-0">
          <img
            src={GALLERY_HERO_IMAGE.src}
            alt={GALLERY_HERO_IMAGE.alt}
            className="h-full w-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-[#faf6f7]" />
        </div>

        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative z-10 mt-12 px-4 text-center sm:mt-16"
        >
          <span className="mb-2 block text-[10px] font-semibold uppercase tracking-[0.3em] text-[#f3c6d0] sm:mb-3 sm:text-xs">
            VL Medspa Sanctuary
          </span>
          <h1 className="flex items-center justify-center gap-2 font-serif text-3xl uppercase tracking-wider text-white drop-shadow-sm sm:gap-4 sm:text-5xl lg:text-6xl">
            VL Medspa <span className="font-sans text-[#f3c6d0] italic lowercase">Gallery</span>
          </h1>
          <p className="mx-auto mt-2 max-w-md text-xs font-light text-white/90 drop-shadow-sm sm:mt-3 sm:text-sm">
            Browse real photos from our clinic and the services we offer.
          </p>
        </motion.div>
      </section>

      <div className="mx-auto max-w-[1800px] space-y-12 px-3 py-8 sm:space-y-20 sm:px-8 sm:py-16 lg:px-12">
        {displayedSections.map((section, sectionIdx) => (
          <motion.section
            key={section.id}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.6, delay: sectionIdx * 0.1 }}
            className="relative"
          >
            <div className="mb-6 flex flex-col justify-between gap-2 border-b border-[#f0d5dd] pb-3 sm:mb-10 sm:flex-row sm:items-end sm:pb-4">
              <div>
                <div className="mb-1 flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#d8617c]" />
                  <span className="text-[10px] font-semibold uppercase tracking-[0.25em] text-[#d8617c] sm:text-xs">
                    Section {String(sectionIdx + 1).padStart(2, '0')}
                  </span>
                </div>
                <h2 className="font-serif text-xl font-medium text-[#2e1c22] sm:text-2xl md:text-3xl">
                  {section.title}
                </h2>
              </div>
              <p className="max-w-md text-xs font-light text-[#5c4a50] sm:text-sm">
                {section.subtitle}
              </p>
            </div>

            <div className="columns-2 gap-3.5 space-y-3.5 md:columns-3 sm:gap-6 sm:space-y-6">
              {section.images.map((image) => (
                <figure
                  key={image.id}
                  className="break-inside-avoid overflow-hidden rounded-xl border border-[#f0d5dd] bg-white shadow-sm transition-shadow hover:shadow-md sm:rounded-2xl"
                >
                  <img
                    src={image.src}
                    alt={image.alt}
                    loading="lazy"
                    decoding="async"
                    className="block h-auto w-full object-cover"
                  />
                </figure>
              ))}
            </div>
          </motion.section>
        ))}

        {!showMoreSections && MORE_SECTIONS.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="pt-6 text-center sm:pt-10"
          >
            <button
              onClick={() => setShowMoreSections(true)}
              className="group inline-flex cursor-pointer items-center gap-3 rounded-full border border-[#f0d5dd] bg-white px-8 py-3.5 text-xs font-medium uppercase tracking-widest text-[#2e1c22] shadow-sm transition-all hover:border-[#d8617c] hover:bg-[#d8617c] hover:text-white hover:shadow-md active:scale-95 sm:text-sm"
            >
              <Sparkles className="h-4 w-4 text-[#d8617c] transition-colors group-hover:text-white" />
              <span>Load More Sections</span>
              <ChevronDown className="h-4 w-4 transition-transform group-hover:translate-y-0.5" />
            </button>
          </motion.div>
        )}
      </div>

      <Footer />
    </div>
  );
}
