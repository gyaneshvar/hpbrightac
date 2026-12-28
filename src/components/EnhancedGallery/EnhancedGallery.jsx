import React, { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { FaChevronLeft, FaChevronRight, FaTimes } from 'react-icons/fa';
import { GALLERY_ITEMS } from '../../data/site';
import Reveal from '../shared/Reveal';

const categories = ['All', ...new Set(GALLERY_ITEMS.map((item) => item.category))];

const EnhancedGallery = () => {
  const [activeCategory, setActiveCategory] = useState('All');
  const [lightboxIndex, setLightboxIndex] = useState(null);

  const items = activeCategory === 'All'
    ? GALLERY_ITEMS
    : GALLERY_ITEMS.filter((item) => item.category === activeCategory);

  const showPrev = useCallback(() => {
    setLightboxIndex((i) => (i - 1 + items.length) % items.length);
  }, [items.length]);

  const showNext = useCallback(() => {
    setLightboxIndex((i) => (i + 1) % items.length);
  }, [items.length]);

  useEffect(() => {
    if (lightboxIndex === null) return;
    const onKey = (e) => {
      if (e.key === 'Escape') setLightboxIndex(null);
      if (e.key === 'ArrowLeft') showPrev();
      if (e.key === 'ArrowRight') showNext();
    };
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [lightboxIndex, showPrev, showNext]);

  return (
    <div className="w-full">
      <section className="container-site py-14 text-center lg:py-20">
        <Reveal>
          <span className="eyebrow eyebrow-gold">Campus Moments</span>
          <h1 className="mt-6 font-display text-4xl font-extrabold leading-[1.08] text-brand-900 sm:text-5xl lg:text-6xl">
            Life at
            <span className="relative ml-3 inline-block text-brand-600">
              H.P. Bright Academy.
              <svg className="absolute -bottom-2 left-0 h-3.5 w-full text-gold-300" preserveAspectRatio="none" viewBox="0 0 100 12">
                <path d="M2 9 Q 50 1 98 8" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
              </svg>
            </span>
          </h1>
          <p className="mx-auto mt-7 max-w-2xl text-lg leading-9 text-ink-soft">
            Where curiosity thrives and every corner is a new adventure — explore our vibrant
            campus, activities, events, and achievements.
          </p>
        </Reveal>

        <Reveal delay={0.2} className="mt-10 flex flex-wrap justify-center gap-3">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`relative rounded-full px-6 py-2.5 font-display text-sm font-semibold transition-colors duration-300 ${
                activeCategory === category ? 'text-cream-50' : 'bg-white text-brand-800 shadow-soft hover:bg-brand-50'
              }`}
            >
              {activeCategory === category && (
                <motion.span
                  layoutId="gallery-filter"
                  className="absolute inset-0 rounded-full bg-brand-700 shadow-lift"
                  transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                />
              )}
              <span className="relative z-10">{category}</span>
            </button>
          ))}
        </Reveal>
      </section>

      <section className="container-site pb-24">
        <motion.div layout className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {items.map((item, index) => (
              <motion.button
                key={item.src}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4, ease: [0.21, 0.55, 0.3, 1] }}
                onClick={() => setLightboxIndex(index)}
                className="group relative block aspect-[4/3] overflow-hidden rounded-3xl border-4 border-white shadow-soft"
              >
                <img
                  src={item.src}
                  alt={item.alt}
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                  loading="lazy"
                />
                <div className="absolute inset-0 flex items-end bg-gradient-to-t from-brand-950/70 via-transparent to-transparent opacity-0 transition-opacity duration-400 group-hover:opacity-100">
                  <div className="w-full p-5 text-left">
                    <p className="font-display text-sm font-bold text-white">{item.alt}</p>
                    <p className="mt-0.5 text-xs font-semibold uppercase tracking-wider text-gold-200">{item.category}</p>
                  </div>
                </div>
              </motion.button>
            ))}
          </AnimatePresence>
        </motion.div>
      </section>

      <AnimatePresence>
        {lightboxIndex !== null && items[lightboxIndex] && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-brand-950/95 p-4 backdrop-blur-md"
            onClick={() => setLightboxIndex(null)}
          >
            <button
              onClick={() => setLightboxIndex(null)}
              className="absolute right-5 top-5 flex h-12 w-12 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/25"
              aria-label="Close"
            >
              <FaTimes />
            </button>
            <button
              onClick={(e) => { e.stopPropagation(); showPrev(); }}
              className="absolute left-3 top-1/2 z-10 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/25 sm:left-6"
              aria-label="Previous image"
            >
              <FaChevronLeft />
            </button>
            <button
              onClick={(e) => { e.stopPropagation(); showNext(); }}
              className="absolute right-3 top-1/2 z-10 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/25 sm:right-6"
              aria-label="Next image"
            >
              <FaChevronRight />
            </button>

            <motion.figure
              key={items[lightboxIndex].src}
              initial={{ opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.35 }}
              className="max-h-[85vh] max-w-5xl"
              onClick={(e) => e.stopPropagation()}
            >
              <img
                src={items[lightboxIndex].src}
                alt={items[lightboxIndex].alt}
                className="max-h-[75vh] w-auto rounded-2xl object-contain shadow-lift"
              />
              <figcaption className="mt-4 text-center">
                <p className="font-display font-bold text-white">{items[lightboxIndex].alt}</p>
                <p className="mt-1 text-xs uppercase tracking-[0.2em] text-gold-200">
                  {items[lightboxIndex].category} · {lightboxIndex + 1} / {items.length}
                </p>
              </figcaption>
            </motion.figure>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default EnhancedGallery;
