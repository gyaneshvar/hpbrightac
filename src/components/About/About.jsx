import React from 'react';
import { motion } from 'framer-motion';
import { FaCompass, FaHandsHelping, FaLightbulb, FaQuoteLeft, FaRocket, FaSeedling, FaShapes } from 'react-icons/fa';
import { LEADERSHIP, SITE, img } from '../../data/site';
import Reveal from '../shared/Reveal';
import SectionHeading from '../shared/SectionHeading';

const values = [
  {
    icon: FaCompass,
    title: 'Boundless Curiosity',
    description: 'Asking questions is celebrated as much as finding answers. Learning here is designed to feel like discovery.',
    className: 'bg-brand-700 text-white md:col-span-2',
    iconClass: 'bg-white/15 text-gold-200',
    muted: 'text-white/75',
  },
  {
    icon: FaHandsHelping,
    title: 'Empathetic Community',
    description: 'Strong, supportive roots built through kindness and respect.',
    className: 'bg-gold-100 text-brand-950',
    iconClass: 'bg-white text-gold-600',
    muted: 'text-brand-950/70',
  },
  {
    icon: FaLightbulb,
    title: 'Innovative Thinking',
    description: 'Creative problem solving with modern tools, every single day.',
    className: 'bg-white text-brand-950 border border-brand-100',
    iconClass: 'bg-brand-100 text-brand-700',
    muted: 'text-ink-soft',
  },
];

const philosophy = [
  {
    icon: FaSeedling,
    title: 'Deep Foundations',
    description: 'Mastery of core subjects through structured yet engaging methods that build lasting confidence.',
  },
  {
    icon: FaShapes,
    title: 'Tactile Learning',
    description: 'Beyond screens — physical play, building, and hands-on experimentation come first.',
  },
  {
    icon: FaRocket,
    title: 'Future Ready',
    description: 'Digital literacy integrated gracefully, so technology becomes a tool for creation, not consumption.',
  },
];

const About = () => (
  <div className="w-full">
    <section className="container-site grid items-center gap-12 py-14 lg:grid-cols-2 lg:py-20">
      <div>
        <Reveal>
          <span className="eyebrow eyebrow-gold">Our Story</span>
          <h1 className="mt-6 font-display text-4xl font-extrabold leading-[1.08] text-brand-900 sm:text-5xl lg:text-6xl">
            Where curiosity meets
            <span className="relative ml-3 inline-block text-brand-600">
              excellence.
              <svg className="absolute -bottom-2 left-0 h-3.5 w-full text-gold-300" preserveAspectRatio="none" viewBox="0 0 100 12">
                <path d="M2 9 Q 50 1 98 8" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
              </svg>
            </span>
          </h1>
        </Reveal>
        <Reveal delay={0.15}>
          <p className="mt-7 max-w-xl text-lg leading-9 text-ink-soft">
            At {SITE.name}, education isn't just about absorbing facts — it's about igniting a
            lifelong love for learning. Since opening our doors in Varanasi, our tactile,
            joy-centered approach has helped every child find their unique path from Preschool
            to Class 8.
          </p>
        </Reveal>
      </div>
      <Reveal direction="left" className="relative">
        <motion.div
          animate={{ rotate: [3, 5, 3] }}
          transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute inset-0 rounded-[3rem] bg-brand-200/60"
        />
        <img
          src={img('Campus/4.jpg')}
          alt="Students seated in rows on the school ground"
          className="relative h-[420px] w-full rounded-[3rem] border-8 border-white object-cover shadow-lift lg:h-[500px]"
        />
      </Reveal>
    </section>

    <section className="bg-cream-50 py-16 lg:py-24">
      <div className="container-site">
        <SectionHeading
          eyebrow="Mission & Values"
          title="What we stand"
          highlight="for"
        />
        <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {values.map((value, i) => (
            <Reveal key={value.title} delay={i * 0.12} className={value.className.includes('col-span-2') ? 'md:col-span-2' : ''}>
              <div className={`card-hover flex h-full flex-col rounded-[2rem] p-8 shadow-soft ${value.className}`}>
                <span className={`flex h-14 w-14 items-center justify-center rounded-2xl text-2xl ${value.iconClass}`}>
                  <value.icon />
                </span>
                <h3 className="mt-6 font-display text-xl font-bold">{value.title}</h3>
                <p className={`mt-3 text-sm leading-7 ${value.muted}`}>{value.description}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>

    <section className="container-site py-16 lg:py-24">
      <SectionHeading
        eyebrow="Leadership"
        title="The people behind the"
        highlight="vision"
        description="A leadership team that treats every student's growth as a personal responsibility."
      />
      <div className="mt-14 grid gap-8 md:grid-cols-3">
        {LEADERSHIP.map((person, i) => (
          <Reveal key={person.name} delay={i * 0.14}>
            <div className="card card-hover group h-full overflow-hidden text-center">
              <div className="relative mx-auto mt-10 h-44 w-44">
                <div className="absolute inset-0 translate-x-2 translate-y-2 rounded-full bg-gold-200 transition-transform duration-500 group-hover:translate-x-0 group-hover:translate-y-0" />
                <img
                  src={person.image}
                  alt={person.name}
                  className="relative h-44 w-44 rounded-full border-4 border-white object-cover shadow-soft"
                  loading="lazy"
                />
              </div>
              <div className="p-8">
                <h3 className="font-display text-xl font-bold text-brand-900">{person.name}</h3>
                <p className="mt-1 text-xs font-bold uppercase tracking-[0.18em] text-gold-600">{person.role}</p>
                <p className="mt-4 text-sm italic leading-7 text-ink-soft">“{person.message}”</p>
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>

    <section className="container-site pb-16 lg:pb-24">
      <Reveal>
        <div className="relative overflow-hidden rounded-[3rem] bg-brand-950 p-8 text-white shadow-lift sm:p-12 lg:p-16">
          <div className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full bg-gold-300/15 blur-3xl" />
          <div className="grid items-center gap-10 lg:grid-cols-[auto_1fr]">
            <div className="relative mx-auto">
              <motion.div
                animate={{ scale: [1, 1.06, 1] }}
                transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute -inset-3 rounded-full bg-gold-300/25"
              />
              <img
                src={img('AboutUs/principal.png')}
                alt="Principal Mrs. Pooja Verma"
                className="relative h-48 w-48 rounded-full border-4 border-gold-200 object-cover sm:h-56 sm:w-56"
              />
            </div>
            <div>
              <FaQuoteLeft className="text-4xl text-gold-300/60" />
              <p className="mt-5 text-lg italic leading-9 text-white/85 sm:text-xl">
                "When we opened our doors, our vision was simple: to create a space where children
                sprint into the building every morning, eager to discover what the day holds. We
                blend foundational academics with a deeply tactile, playful approach — because
                joyful learners are successful learners."
              </p>
              <p className="mt-6 font-display text-lg font-bold text-gold-200">Mrs. Pooja Verma</p>
              <p className="text-sm text-white/60">Principal & Lead Educator</p>
            </div>
          </div>
        </div>
      </Reveal>
    </section>

    <section className="bg-cream-50 py-16 lg:py-24">
      <div className="container-site">
        <SectionHeading
          eyebrow="Pedagogy"
          title='The "Modern Roots"'
          highlight="philosophy"
          description="We anchor our students in timeless values while equipping them with modern tools for a rapidly changing world."
        />
        <div className="mt-14 grid gap-7 md:grid-cols-3">
          {philosophy.map((item, i) => (
            <Reveal key={item.title} delay={i * 0.12}>
              <div className="card card-hover group h-full p-8 text-center">
                <span className="mx-auto flex h-20 w-20 rotate-3 items-center justify-center rounded-[1.5rem] bg-brand-700 text-3xl text-gold-200 shadow-soft transition-transform duration-500 group-hover:-rotate-3 group-hover:scale-110">
                  <item.icon />
                </span>
                <h3 className="mt-7 font-display text-xl font-bold text-brand-900">{item.title}</h3>
                <p className="mt-3 text-sm leading-7 text-ink-soft">{item.description}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  </div>
);

export default About;
