import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  FaArrowRight, FaBookOpen, FaBus, FaChevronLeft, FaChevronRight, FaFlask,
  FaHeart, FaLaptopCode, FaMapMarkerAlt, FaMusic, FaQuoteLeft, FaShieldAlt, FaStar,
} from 'react-icons/fa';
import { FACILITIES, GALLERY_ITEMS, PROGRAMS, SITE, STATS, TESTIMONIALS, img } from '../../data/site';
import Reveal from '../shared/Reveal';
import SectionHeading from '../shared/SectionHeading';
import CountUp from '../shared/CountUp';

const heroImages = [
  { src: img('Campus/2.jpg'), caption: 'Our open playground' },
  { src: img('Activities/6.jpg'), caption: 'Reading corner moments' },
  { src: img('Events/2.jpg'), caption: 'Sports meet highlights' },
  { src: img('Activities/5.jpg'), caption: 'Morning yoga sessions' },
];

const headlineWords = ['Where', 'curiosity', 'meets'];

const facilityIcons = {
  laptop: FaLaptopCode,
  book: FaBookOpen,
  flask: FaFlask,
  music: FaMusic,
  bus: FaBus,
  shield: FaShieldAlt,
};

const accentStyles = {
  gold: { chip: 'bg-gold-100 text-gold-700', ring: 'group-hover:border-gold-300' },
  brand: { chip: 'bg-brand-100 text-brand-700', ring: 'group-hover:border-brand-300' },
  berry: { chip: 'bg-berry-500/10 text-berry-600', ring: 'group-hover:border-berry-500/40' },
};

const Hero = () => {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => setIndex((i) => (i + 1) % heroImages.length), 5500);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="px-4 pt-4 sm:px-6 lg:px-8">
      <div className="relative mx-auto max-w-[1400px] overflow-hidden rounded-[2.5rem] bg-brand-950 shadow-lift">
        <AnimatePresence mode="popLayout">
          <motion.div
            key={index}
            initial={{ opacity: 0, scale: 1.06 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.4, ease: 'easeOut' }}
            className="absolute inset-0 bg-cover bg-center"
            style={{ backgroundImage: `url(${heroImages[index].src})` }}
          />
        </AnimatePresence>
        <div className="absolute inset-0 bg-gradient-to-r from-brand-950/95 via-brand-950/70 to-brand-900/30" />
        <div className="absolute inset-0 bg-gradient-to-t from-brand-950/80 via-transparent to-transparent" />

        <div className="pointer-events-none absolute -right-10 top-10 h-64 w-64 rounded-full bg-gold-300/20 blur-3xl animate-pulse-soft" />
        <div className="pointer-events-none absolute bottom-20 left-1/3 h-48 w-48 rounded-full bg-brand-400/20 blur-3xl animate-pulse-soft" style={{ animationDelay: '2s' }} />

        <div className="relative z-10 px-6 py-16 sm:px-10 sm:py-20 lg:px-16 lg:py-24">
          <motion.span
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="eyebrow eyebrow-light"
          >
            <FaStar className="text-gold-300" />
            Admissions Open · {SITE.session}
          </motion.span>

          <h1 className="mt-7 max-w-4xl font-display text-4xl font-extrabold leading-[1.05] text-white sm:text-6xl lg:text-7xl">
            {headlineWords.map((word, i) => (
              <motion.span
                key={word}
                initial={{ opacity: 0, y: 36 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.15 + i * 0.12, ease: [0.21, 0.55, 0.3, 1] }}
                className="mr-3 inline-block sm:mr-4"
              >
                {word}
              </motion.span>
            ))}
            <motion.span
              initial={{ opacity: 0, y: 36 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.15 + headlineWords.length * 0.12, ease: [0.21, 0.55, 0.3, 1] }}
              className="relative inline-block text-gold-200"
            >
              brilliance.
              <motion.svg
                className="absolute -bottom-2 left-0 h-4 w-full text-gold-300 sm:-bottom-3"
                preserveAspectRatio="none"
                viewBox="0 0 100 14"
              >
                <motion.path
                  d="M2 10 Q 50 2 98 9"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="5"
                  strokeLinecap="round"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 0.8, delay: 0.9 }}
                />
              </motion.svg>
            </motion.span>
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.75 }}
            className="mt-7 max-w-2xl text-base leading-8 text-white/80 sm:text-lg"
          >
            {SITE.name} is a vibrant Preschool-to-Class-8 community in Varanasi, nurturing young
            minds through joyful learning, creative exploration, and academic excellence.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.9 }}
            className="mt-9 flex flex-wrap items-center gap-4"
          >
            <Link to="/admissions" className="btn-gold">
              Begin Admission Inquiry <FaArrowRight className="text-xs" />
            </Link>
            <Link to="/gallery" className="btn-outline-light">
              Explore Campus Life
            </Link>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 1.15 }}
            className="mt-12 flex flex-wrap items-center justify-between gap-6"
          >
            <div className="flex items-center gap-2 text-sm text-white/70">
              <FaMapMarkerAlt className="text-gold-300" />
              {SITE.addressLine1}, {SITE.addressLine2}
            </div>
            <div className="flex items-center gap-3">
              <span className="hidden text-xs uppercase tracking-[0.2em] text-white/50 sm:block">
                {heroImages[index].caption}
              </span>
              {heroImages.map((image, i) => (
                <button
                  key={image.src}
                  onClick={() => setIndex(i)}
                  aria-label={`Show slide ${i + 1}`}
                  className={`h-2.5 rounded-full transition-all duration-400 ${
                    i === index ? 'w-9 bg-gold-300' : 'w-2.5 bg-white/40 hover:bg-white/70'
                  }`}
                />
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

const ValuesTicker = () => {
  const values = ['Curiosity', 'Character', 'Confidence', 'Creativity', 'Community', 'Excellence'];
  const row = [...values, ...values];
  return (
    <div className="relative mt-14 overflow-hidden border-y border-brand-100 bg-cream-50 py-5">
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

const Programs = () => (
  <section className="container-site py-14 lg:py-20">
    <SectionHeading
      eyebrow="Learning Journey"
      title="One school,"
      highlight="three growing stages"
      description="From first steps in preschool to the confidence of middle school, every stage is designed around how children actually learn at that age."
    />
    <div className="mt-14 grid gap-7 md:grid-cols-3">
      {PROGRAMS.map((program, i) => {
        const accent = accentStyles[program.accent];
        return (
          <Reveal key={program.key} delay={i * 0.12}>
            <Link
              to="/academics"
              className={`card card-hover group block overflow-hidden border-2 border-transparent ${accent.ring}`}
            >
              <div className="relative h-56 overflow-hidden">
                <img
                  src={program.image}
                  alt={program.title}
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-brand-950/60 to-transparent" />
                <span className={`absolute left-5 top-5 rounded-full px-4 py-1.5 text-xs font-bold uppercase tracking-wider ${accent.chip}`}>
                  {program.grades}
                </span>
              </div>
              <div className="p-7">
                <h3 className="font-display text-2xl font-bold text-brand-900">{program.title}</h3>
                <p className="mt-3 text-sm leading-7 text-ink-soft">{program.description}</p>
                <span className="mt-5 inline-flex items-center gap-2 font-display text-sm font-semibold text-brand-700">
                  Explore curriculum
                  <FaArrowRight className="text-xs transition-transform duration-300 group-hover:translate-x-1.5" />
                </span>
              </div>
            </Link>
          </Reveal>
        );
      })}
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
            alt="Inside the H.P. Bright Academy campus"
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

const GalleryStrip = () => {
  const row = [...GALLERY_ITEMS, ...GALLERY_ITEMS];
  return (
    <section className="overflow-hidden py-10">
      <SectionHeading
        eyebrow="Campus Moments"
        title="Life at"
        highlight="Bright Academy"
      />
      <div className="relative mt-12">
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-cream-100 to-transparent" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-cream-100 to-transparent" />
        <div className="flex w-max animate-marquee-slow hover:[animation-play-state:paused]">
          {row.map((item, i) => (
            <Link
              key={`${item.src}-${i}`}
              to="/gallery"
              className="group relative mr-6 block h-56 w-72 shrink-0 overflow-hidden rounded-3xl border-4 border-white shadow-soft sm:h-64 sm:w-80"
            >
              <img
                src={item.src}
                alt={item.alt}
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                loading="lazy"
              />
              <span className="absolute bottom-3 left-3 rounded-full bg-brand-950/70 px-3 py-1 text-xs font-semibold text-white opacity-0 backdrop-blur-sm transition-opacity duration-300 group-hover:opacity-100">
                {item.category}
              </span>
            </Link>
          ))}
        </div>
      </div>
      <Reveal className="mt-10 text-center">
        <Link to="/gallery" className="btn-outline">
          View Full Gallery <FaArrowRight className="text-xs" />
        </Link>
      </Reveal>
    </section>
  );
};

const Testimonials = () => {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => setIndex((i) => (i + 1) % TESTIMONIALS.length), 6000);
    return () => clearInterval(timer);
  }, []);

  const current = TESTIMONIALS[index];

  return (
    <section className="container-site py-16 lg:py-24">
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
    <Hero />
    <ValuesTicker />
    <Stats />
    <Programs />
    <WhyChooseUs />
    <Facilities />
    <GalleryStrip />
    <Testimonials />
  </div>
);

export default Home;
