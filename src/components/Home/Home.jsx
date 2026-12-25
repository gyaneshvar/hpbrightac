import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  FaArrowRight, FaBookOpen, FaBus, FaChevronLeft, FaChevronRight, FaFlask,
  FaHeart, FaLaptopCode, FaMusic, FaQuoteLeft, FaShieldAlt, FaStar,
} from 'react-icons/fa';
import { FACILITIES, SITE, STATS, TESTIMONIALS, img } from '../../data/site';
import Reveal from '../shared/Reveal';
import SectionHeading from '../shared/SectionHeading';
import CountUp from '../shared/CountUp';
import HeroScene from './HeroScene';
import JourneyScene from './JourneyScene';
import GalleryWall from './GalleryWall';

const facilityIcons = {
  laptop: FaLaptopCode,
  book: FaBookOpen,
  flask: FaFlask,
  music: FaMusic,
  bus: FaBus,
  shield: FaShieldAlt,
};

const ValuesTicker = () => {
  const values = ['Curiosity', 'Character', 'Confidence', 'Creativity', 'Community', 'Excellence'];
  const row = [...values, ...values];
  return (
    <div className="relative overflow-hidden border-y border-brand-100 bg-cream-50 py-5">
      <div className="flex w-max animate-marquee items-center">
        {row.map((value, i) => (
          <span key={i} className="flex items-center gap-10 pr-10 font-display text-lg font-bold uppercase tracking-[0.25em] text-brand-800/70">
            {value}
            <FaStar className="text-sm text-gold-400" />
          </span>
        ))}
      </div>
    </div>
  );
};

const Stats = () => (
  <section className="container-site py-16 lg:py-20">
    <div className="grid grid-cols-2 gap-5 lg:grid-cols-4">
      {STATS.map((stat, i) => (
        <Reveal key={stat.label} delay={i * 0.1}>
          <div className="card card-hover px-6 py-8 text-center">
            <div className="font-display text-4xl font-extrabold text-brand-700 sm:text-5xl">
              <CountUp value={stat.value} suffix={stat.suffix} />
            </div>
            <p className="mt-3 text-xs font-bold uppercase tracking-[0.18em] text-ink-mute sm:text-sm">
              {stat.label}
            </p>
          </div>
        </Reveal>
      ))}
    </div>
  </section>
);

const WhyChooseUs = () => {
  const points = [
    {
      title: 'Small classes, personal attention',
      description: 'Focused groups where every child is seen, heard, and supported individually.',
    },
    {
      title: 'Values woven into every day',
      description: 'Academics, activity, and character grow together — rigorous without feeling rigid.',
    },
    {
      title: 'A campus families can trust',
      description: 'Safe, supervised, and cared for — from the first visit to the final bell.',
    },
  ];

  return (
    <section className="overflow-hidden bg-brand-950 py-16 lg:py-24">
      <div className="container-site grid items-center gap-12 lg:grid-cols-2">
        <Reveal direction="right" className="relative">
          <div className="absolute -inset-4 rotate-3 rounded-[2.5rem] bg-gold-300/15" />
          <img
            src={img('Campus/1.jpg')}
            alt="Students in orange building a human pyramid"
            className="relative h-[420px] w-full rounded-[2.5rem] border-4 border-white/10 object-cover shadow-lift lg:h-[500px]"
            loading="lazy"
          />
          <motion.div
            animate={{ y: [0, -12, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute -bottom-5 -right-3 flex items-center gap-3 rounded-2xl bg-white px-5 py-4 shadow-lift sm:right-8"
          >
            <span className="flex h-11 w-11 items-center justify-center rounded-full bg-gold-100 text-gold-600">
              <FaHeart />
            </span>
            <div>
              <p className="font-display text-sm font-bold text-brand-900">Loved by parents</p>
              <p className="text-xs text-ink-mute">4.8 ★ community rating</p>
            </div>
          </motion.div>
        </Reveal>

        <div>
          <SectionHeading
            align="left"
            light
            eyebrow="Why H.P. Bright Academy"
            title="A calmer, warmer way"
            highlight="to grow"
            description="We built this school around individual growth instead of crowd management — and families feel the difference."
          />
          <div className="mt-10 space-y-5">
            {points.map((point, i) => (
              <Reveal key={point.title} delay={0.15 + i * 0.12}>
                <div className="group flex gap-5 rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur-sm transition-colors duration-300 hover:bg-white/10">
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gold-300 font-display text-lg font-extrabold text-brand-950 transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-110">
                    {i + 1}
                  </span>
                  <div>
                    <h3 className="font-display text-lg font-bold text-white">{point.title}</h3>
                    <p className="mt-1.5 text-sm leading-7 text-white/70">{point.description}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

const Facilities = () => (
  <section className="container-site py-16 lg:py-24">
    <SectionHeading
      eyebrow="Our Campus"
      title="Facilities built for"
      highlight="real learning"
      description="Well-organized, well-kept spaces deliberately built around teaching quality, child safety, and daily comfort."
    />
    <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {FACILITIES.map((facility, i) => {
        const Icon = facilityIcons[facility.icon];
        return (
          <Reveal key={facility.title} delay={(i % 3) * 0.1}>
            <div className="card card-hover group h-full p-7">
              <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-700 text-xl text-gold-200 shadow-soft transition-all duration-500 group-hover:rotate-6 group-hover:bg-gold-300 group-hover:text-brand-950">
                <Icon />
              </span>
              <h3 className="mt-6 font-display text-xl font-bold text-brand-900">{facility.title}</h3>
              <p className="mt-2.5 text-sm leading-7 text-ink-soft">{facility.description}</p>
            </div>
          </Reveal>
        );
      })}
    </div>
  </section>
);

const Testimonials = () => {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => setIndex((i) => (i + 1) % TESTIMONIALS.length), 6000);
    return () => clearInterval(timer);
  }, []);

  const current = TESTIMONIALS[index];

  return (
    <section className="container-site overflow-hidden py-16 lg:py-24">
      <div className="grid items-center gap-12 lg:grid-cols-[0.9fr_1.1fr]">
        <SectionHeading
          align="left"
          eyebrow="Community Voice"
          title="Families talk about"
          highlight="trust"
          description="Parents and students describe the school in terms of care, discipline, and confidence — the reputation we work for every day."
        />

        <Reveal direction="left">
          <div className="card relative overflow-hidden p-8 sm:p-10">
            <FaQuoteLeft className="absolute -top-2 right-8 text-7xl text-brand-100" />
            <div className="flex gap-1.5 text-gold-400">
              {[...Array(5)].map((_, i) => <FaStar key={i} />)}
            </div>
            <AnimatePresence mode="wait">
              <motion.blockquote
                key={current.name}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.45 }}
                className="relative z-10 mt-6 min-h-[150px]"
              >
                <p className="text-lg leading-9 text-ink-soft sm:text-xl">“{current.content}”</p>
                <footer className="mt-6">
                  <p className="font-display text-lg font-bold text-brand-900">{current.name}</p>
                  <p className="mt-0.5 text-xs font-semibold uppercase tracking-[0.18em] text-ink-mute">{current.role}</p>
                </footer>
              </motion.blockquote>
            </AnimatePresence>

            <div className="mt-8 flex items-center justify-between border-t border-cream-300 pt-6">
              <div className="flex gap-2">
                {TESTIMONIALS.map((t, i) => (
                  <button
                    key={t.name}
                    onClick={() => setIndex(i)}
                    aria-label={`Show testimonial ${i + 1}`}
                    className={`h-2.5 rounded-full transition-all duration-300 ${
                      i === index ? 'w-9 bg-brand-700' : 'w-2.5 bg-cream-300 hover:bg-brand-300'
                    }`}
                  />
                ))}
              </div>
              <div className="flex gap-2">
                <button
                  onClick={() => setIndex((i) => (i - 1 + TESTIMONIALS.length) % TESTIMONIALS.length)}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-cream-300 text-brand-800 transition-all hover:border-brand-400 hover:bg-brand-50 active:scale-90"
                  aria-label="Previous testimonial"
                >
                  <FaChevronLeft className="text-sm" />
                </button>
                <button
                  onClick={() => setIndex((i) => (i + 1) % TESTIMONIALS.length)}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-cream-300 text-brand-800 transition-all hover:border-brand-400 hover:bg-brand-50 active:scale-90"
                  aria-label="Next testimonial"
                >
                  <FaChevronRight className="text-sm" />
                </button>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
};

const Home = () => (
  <div className="w-full">
    <HeroScene />
    <ValuesTicker />
    <Stats />
    <JourneyScene />
    <WhyChooseUs />
    <Facilities />
    <GalleryWall />
    <Testimonials />
  </div>
);

export default Home;
