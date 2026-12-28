import React from 'react';
import { Link } from 'react-router-dom';
import {
  FaArrowRight, FaBasketballBall, FaBookReader, FaCalculator, FaCheckCircle, FaFlask,
  FaGlobeAsia, FaLaptopCode, FaPalette, FaPuzzlePiece, FaTheaterMasks, FaUsers,
} from 'react-icons/fa';
import { img } from '../../data/site';
import Reveal from '../shared/Reveal';
import SectionHeading from '../shared/SectionHeading';

const preschoolCards = [
  {
    icon: FaPuzzlePiece,
    title: 'Play-Based Discovery',
    description: 'Hands-on activities that build cognitive skills and encourage natural curiosity.',
    iconClass: 'bg-gold-100 text-gold-600',
  },
  {
    icon: FaUsers,
    title: 'Social Growth',
    description: 'Learning to share, communicate, and build meaningful friendships in a safe space.',
    iconClass: 'bg-berry-500/10 text-berry-600',
  },
  {
    icon: FaPalette,
    title: 'Creative Expression',
    description: 'Art, music, and movement help tiny hands and minds express big ideas.',
    iconClass: 'bg-brand-100 text-brand-700',
  },
];

const middleSchoolList = [
  'Introduction to Computer Science & Coding',
  'Applied Mathematics and Algebra basics',
  'Laboratory Sciences — Physics, Chemistry, Biology',
  'Language, literature, and public speaking',
];

const clubs = ['Robotics', 'Debate', 'Advanced Art', 'Drama', 'Sports', 'Music'];

const Academics = () => (
  <div className="w-full">
    <section className="container-site grid items-center gap-12 py-14 lg:grid-cols-2 lg:py-20">
      <div>
        <Reveal>
          <span className="eyebrow">Learning Journey</span>
          <h1 className="mt-6 font-display text-4xl font-extrabold leading-[1.08] text-brand-900 sm:text-5xl lg:text-6xl">
            Discover the joy of
            <span className="relative ml-3 inline-block text-brand-600">
              learning.
              <svg className="absolute -bottom-2 left-0 h-3.5 w-full text-gold-300" preserveAspectRatio="none" viewBox="0 0 100 12">
                <path d="M2 9 Q 50 1 98 8" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
              </svg>
            </span>
          </h1>
        </Reveal>
        <Reveal delay={0.15}>
          <p className="mt-7 max-w-xl text-lg leading-9 text-ink-soft">
            Our curriculum sparks boundless curiosity — from playful early years to foundational
            primary and exploratory middle school, we nurture bright minds at every step.
          </p>
        </Reveal>
        <Reveal delay={0.3} className="mt-8 flex flex-wrap gap-3">
          {['Preschool', 'Classes 1–5', 'Classes 6–8'].map((stage) => (
            <a
              key={stage}
              href={`#${stage === 'Preschool' ? 'preschool' : stage === 'Classes 1–5' ? 'primary' : 'middle'}`}
              className="rounded-full border-2 border-brand-200 bg-white px-5 py-2.5 font-display text-sm font-semibold text-brand-800 transition-all hover:-translate-y-0.5 hover:border-brand-400 hover:shadow-soft"
            >
              {stage}
            </a>
          ))}
        </Reveal>
      </div>
      <Reveal direction="left" className="relative">
        <div className="absolute inset-0 -rotate-3 scale-105 rounded-[3rem] bg-gold-200/50 blur-sm" />
        <img
          src={img('Events/5.jpg')}
          alt="Students and teachers cutting a cake in the classroom"
          className="relative h-[400px] w-full rounded-[3rem] border-8 border-white object-cover shadow-lift lg:h-[460px]"
        />
      </Reveal>
    </section>

    <section id="preschool" className="container-site scroll-mt-28 py-14 lg:py-20">
      <SectionHeading
        eyebrow="Early Years · Ages 3–5"
        title="Preschool, where learning"
        highlight="feels like play"
        description="A magical environment focused on emotional, social, and physical development."
      />
      <div className="mt-14 grid gap-7 md:grid-cols-3">
        {preschoolCards.map((card, i) => (
          <Reveal key={card.title} delay={i * 0.12}>
            <div className="card card-hover group h-full p-8">
              <span className={`flex h-14 w-14 items-center justify-center rounded-full text-2xl shadow-inner transition-transform duration-500 group-hover:scale-110 ${card.iconClass}`}>
                <card.icon />
              </span>
              <h3 className="mt-6 font-display text-xl font-bold text-brand-900">{card.title}</h3>
              <p className="mt-3 text-sm leading-7 text-ink-soft">{card.description}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>

    <section id="primary" className="container-site scroll-mt-28 py-14 lg:py-20">
      <Reveal>
        <div className="rounded-[3rem] bg-brand-950 p-8 text-white shadow-lift sm:p-12">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <span className="eyebrow eyebrow-light">Classes 1 – 5</span>
              <h2 className="mt-5 font-display text-3xl font-bold sm:text-4xl">Primary School</h2>
            </div>
            <p className="max-w-md text-sm leading-7 text-white/70">
              Strong roots in core subjects through interactive, real-world problem solving.
            </p>
          </div>

          <div className="mt-10 grid gap-5 md:grid-cols-4 md:grid-rows-2">
            <div className="group relative overflow-hidden rounded-[2rem] bg-brand-800 p-8 md:col-span-2 md:row-span-2">
              <div className="absolute -right-12 -top-12 h-48 w-48 rounded-full bg-gold-300/15 blur-2xl transition-transform duration-700 group-hover:scale-150" />
              <FaCalculator className="text-4xl text-gold-200" />
              <h3 className="mt-6 font-display text-2xl font-bold">Core Foundation</h3>
              <p className="mt-3 max-w-sm text-sm leading-7 text-white/70">
                Mathematics and language arts taught through interactive, real-world problem
                solving that makes concepts stick.
              </p>
              <div className="mt-8 flex flex-wrap gap-2">
                {['Mathematics', 'Reading & Writing', 'Hindi & English'].map((tag) => (
                  <span key={tag} className="rounded-full bg-white/10 px-4 py-2 text-xs font-bold backdrop-blur-sm">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
            <div className="flex items-center gap-5 rounded-[2rem] bg-white/10 p-6 backdrop-blur-sm transition-colors hover:bg-white/15 md:col-span-2">
              <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-gold-300 text-2xl text-brand-950">
                <FaFlask />
              </span>
              <div>
                <h4 className="font-display text-lg font-bold">General Science</h4>
                <p className="mt-1 text-sm text-white/70">Exploring nature and basic physics through fun experiments.</p>
              </div>
            </div>
            <div className="flex flex-col justify-between rounded-[2rem] bg-gold-100 p-6 text-brand-950 transition-transform duration-300 hover:-translate-y-1">
              <FaGlobeAsia className="text-3xl text-gold-600" />
              <h4 className="mt-6 font-display text-lg font-bold">Social Studies</h4>
            </div>
            <div className="flex flex-col justify-between rounded-[2rem] bg-white/10 p-6 backdrop-blur-sm transition-transform duration-300 hover:-translate-y-1">
              <FaBasketballBall className="text-3xl text-gold-200" />
              <h4 className="mt-6 font-display text-lg font-bold">Physical Education</h4>
            </div>
          </div>
        </div>
      </Reveal>
    </section>

    <section id="middle" className="container-site scroll-mt-28 py-14 lg:py-20">
      <SectionHeading
        eyebrow="Classes 6 – 8"
        title="Middle school, built for"
        highlight="independence"
        description="Critical thinking, technological literacy, and the confidence to take on what comes next."
      />
      <div className="mt-14 grid gap-7 lg:grid-cols-2">
        <Reveal>
          <div className="card card-hover h-full p-8 sm:p-10">
            <div className="flex items-center gap-4">
              <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-700 text-2xl text-gold-200">
                <FaLaptopCode />
              </span>
              <h3 className="font-display text-2xl font-bold text-brand-900">Advanced Academics</h3>
            </div>
            <ul className="mt-8 space-y-5">
              {middleSchoolList.map((item) => (
                <li key={item} className="flex items-start gap-4">
                  <FaCheckCircle className="mt-1 shrink-0 text-brand-600" />
                  <span className="text-sm leading-7 text-ink-soft sm:text-base">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
        <Reveal delay={0.15}>
          <div className="card card-hover flex h-full flex-col justify-center bg-gold-100 p-8 sm:p-10">
            <div className="flex items-center gap-4">
              <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white text-2xl text-gold-600">
                <FaTheaterMasks />
              </span>
              <h3 className="font-display text-2xl font-bold text-brand-950">Clubs & Electives</h3>
            </div>
            <p className="mt-6 text-sm leading-7 text-brand-950/75 sm:text-base">
              Students choose from a growing list of clubs to discover their unique passions
              beyond the classroom.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              {clubs.map((club) => (
                <span
                  key={club}
                  className="rounded-full border border-gold-300/60 bg-white/70 px-5 py-2.5 font-display text-sm font-semibold text-brand-900 transition-transform duration-300 hover:-translate-y-0.5"
                >
                  {club}
                </span>
              ))}
            </div>
          </div>
        </Reveal>
      </div>

      <Reveal className="mt-16 text-center">
        <div className="card inline-flex flex-col items-center gap-5 px-10 py-10 sm:flex-row sm:gap-8">
          <FaBookReader className="text-4xl text-brand-600" />
          <p className="max-w-md text-left text-sm leading-7 text-ink-soft">
            Want to see how our classrooms feel in person? Schedule a campus visit and sit in
            on a class.
          </p>
          <Link to="/admissions" className="btn-primary shrink-0">
            Plan a Visit <FaArrowRight className="text-xs" />
          </Link>
        </div>
      </Reveal>
    </section>
  </div>
);

export default Academics;
