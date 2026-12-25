import React, { useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, useScroll, useSpring, useTransform } from 'framer-motion';
import { FaArrowRight } from 'react-icons/fa';
import { PROGRAMS } from '../../data/site';
import SectionHeading from '../shared/SectionHeading';
import { Atom, Blocks, Flask, Kite, OpenBook, Pencils } from './PaperProps';
import { useMedia, useStaticScene } from './useMedia';

const chips = {
  gold: 'bg-gold-300 text-brand-950',
  brand: 'bg-brand-700 text-cream-50',
  berry: 'bg-berry-600 text-cream-50',
};

const panels = {
  gold: 'bg-gold-100',
  brand: 'bg-brand-100',
  berry: 'bg-brand-50',
};

const stageProps = {
  preschool: [Kite, Blocks],
  primary: [Pencils, OpenBook],
  middle: [Flask, Atom],
};

const cardWidths = { preschool: '90%', primary: '88%', middle: '90%' };

// Props must lie flatter than the pupils at all times or the two planes intersect in 3D.
const timeline = [
  { rise: [0.55, 0.95], propRise: [0.7, 1], fold: [0.24, 0.31], propFold: [0.22, 0.28], text: [-1, 0, 0.28, 0.33] },
  { rise: [0.39, 0.47], propRise: [0.43, 0.51], fold: [0.58, 0.65], propFold: [0.56, 0.62], text: [0.35, 0.4, 0.62, 0.67] },
  { rise: [0.73, 0.82], propRise: [0.77, 0.86], fold: [2, 3], propFold: [2, 3], text: [0.69, 0.74, 2, 3] },
];

const turns = [[0.31, 0.39], [0.65, 0.73]];

const StageText = ({ program, hidden }) => (
  <>
    <div aria-hidden={hidden}>
      <span className={`inline-block rounded-full px-3.5 py-1 text-xs font-bold uppercase tracking-wider ${chips[program.accent]}`}>
        {program.grades}
      </span>
      <h3 className="mt-3 font-display text-2xl font-bold text-brand-900 lg:text-4xl">{program.title}</h3>
      <p className="mt-2 max-w-md text-sm leading-6 text-ink-soft lg:mt-3 lg:text-base lg:leading-8">{program.description}</p>
    </div>
    <Link
      to="/academics"
      aria-label={`Explore curriculum: ${program.title}`}
      className="group mt-3 inline-flex items-center gap-2 font-display text-sm font-semibold text-brand-700 lg:mt-5"
    >
      Explore curriculum
      <FaArrowRight className="text-xs transition-transform duration-300 group-hover:translate-x-1.5" />
    </Link>
  </>
);

const Cutout = ({ program, className }) => (
  <img
    src={program.cutout}
    width={program.cutoutWidth}
    height={program.cutoutHeight}
    alt={`${program.title} pupils of H.P. Bright Academy`}
    className={className}
  />
);

const StaticJourney = () => (
  <section className="container-site py-14 lg:py-20">
    <SectionHeading
      eyebrow="Learning Journey"
      title="One school,"
      highlight="three growing stages"
      description="From first steps in preschool to the confidence of middle school, every stage is designed around how children actually learn at that age."
    />
    <div className="mt-12 space-y-10">
      {PROGRAMS.map((program) => (
        <div key={program.key} className="grid items-center gap-6 md:grid-cols-2">
          <div className={`flex items-end justify-center rounded-3xl px-4 pt-8 ${panels[program.accent]}`}>
            <Cutout program={program} className="h-auto w-full max-w-lg" />
          </div>
          <div>
            <StageText program={program} />
          </div>
        </div>
      ))}
    </div>
  </section>
);

const StandUp = ({ riseFrom, rise, foldFrom, fold, tilt, className, children }) => {
  const up = useTransform(riseFrom, rise, [0, 1]);
  const down = useTransform(foldFrom, fold, [1, 0]);
  const rotateX = useTransform([up, down], ([u, d]) => -tilt * Math.min(u, d));
  const opacity = useTransform(rotateX, [-18, -6], [1, 0]);
  const visibility = useTransform(rotateX, (v) => (v > -6 ? 'hidden' : 'visible'));
  return (
    <motion.div className={`absolute ${className}`} style={{ rotateX, opacity, visibility, z: 3, originY: 1 }}>
      {children}
    </motion.div>
  );
};

const PopUp = ({ program, index, progress, entry, tilt }) => {
  const { rise, propRise, fold, propFold } = timeline[index];
  const [Left, Right] = stageProps[program.key];
  const riseFrom = index === 0 ? entry : progress;
  const props = { riseFrom, rise: propRise, foldFrom: progress, fold: propFold, tilt };
  return (
    <>
      <StandUp {...props} className="bottom-[60%] left-0 w-[19%]">
        <Left />
      </StandUp>
      <StandUp {...props} className="bottom-[52%] right-0 w-[20%]">
        <Right />
      </StandUp>
      <StandUp riseFrom={riseFrom} rise={rise} foldFrom={progress} fold={fold} tilt={tilt} className="inset-x-0 bottom-[14%] flex justify-center">
        <div style={{ width: cardWidths[program.key] }}>
          <Cutout program={program} className="block h-auto w-full" />
        </div>
      </StandUp>
    </>
  );
};

const PageFace = ({ side, className = '', style }) => (
  <div
    className={`absolute inset-0 border-y border-cream-300 ${
      side === 'left'
        ? 'rounded-l-lg border-l bg-gradient-to-r from-cream-50 from-70% to-cream-300'
        : 'rounded-r-lg border-r bg-gradient-to-l from-cream-50 from-70% to-cream-300'
    } ${className}`}
    style={style}
  >
    <div className="absolute inset-[5%] rounded-md border-2 border-dashed border-gold-200" />
  </div>
);

const Leaf = ({ progress, turn }) => {
  const rotateY = useTransform(progress, turn, [0, -180]);
  const visibility = useTransform(rotateY, (v) => (v > -0.5 || v < -179.5 ? 'hidden' : 'visible'));
  const shade = useTransform(rotateY, [-180, -90, 0], [0, 0.22, 0]);
  return (
    <motion.div
      className="absolute inset-y-0 left-1/2 w-1/2 [transform-style:preserve-3d]"
      style={{ rotateY, visibility, z: 2, originX: 0 }}
    >
      <PageFace side="right" className="[backface-visibility:hidden]" />
      <PageFace side="left" className="[backface-visibility:hidden]" style={{ transform: 'rotateY(180deg)' }} />
      <motion.div style={{ opacity: shade }} className="absolute inset-0 bg-brand-950 [backface-visibility:hidden]" />
    </motion.div>
  );
};

const slab = (z, className) => <div className={`absolute ${className}`} style={{ transform: `translateZ(${z}px)` }} />;

const Book = ({ progress, entry, tilt }) => (
  <motion.div
    className="absolute left-1/2 h-[var(--w)] w-[var(--w)] [--w:min(106cqw,128cqh)] [transform-style:preserve-3d] lg:h-[calc(var(--w)*0.74)] lg:[--w:min(104cqw,132cqh)]"
    style={{ bottom: 'calc(50% - var(--w) * 0.34)', x: '-50%', rotateX: tilt, originY: 1 }}
  >
    {slab(-28, '-inset-x-[9%] -bottom-[14%] -top-[9%] bg-[radial-gradient(closest-side,rgba(7,37,34,0.35),transparent)]')}
    {slab(-18, '-inset-x-[2.2%] -inset-y-[2.5%] rounded-xl bg-brand-800')}
    {slab(-13, '-inset-x-[0.9%] -inset-y-[0.8%] rounded-lg bg-cream-300')}
    {slab(-9, '-inset-x-[0.6%] -inset-y-[0.5%] rounded-lg bg-cream-50')}
    {slab(-5, '-inset-x-[0.3%] -inset-y-[0.2%] rounded-lg bg-cream-300')}
    <div className="absolute inset-y-0 left-0 w-1/2">
      <PageFace side="left" />
    </div>
    <div className="absolute inset-y-0 right-0 w-1/2">
      <PageFace side="right" />
    </div>
    <div className="absolute inset-y-0 left-1/2 w-[3px] -translate-x-1/2 bg-brand-900/20" style={{ transform: 'translateZ(1px)' }} />
    {turns.map((turn) => (
      <Leaf key={turn[0]} progress={progress} turn={turn} />
    ))}
    {PROGRAMS.map((program, i) => (
      <PopUp key={program.key} program={program} index={i} progress={progress} entry={entry} tilt={tilt} />
    ))}
  </motion.div>
);

const StagePanel = ({ program, index, progress }) => {
  const [inStart, inEnd, outStart, outEnd] = timeline[index].text;
  const opacity = useTransform(progress, [inStart, inEnd, outStart, outEnd], [0, 1, 1, 0]);
  const y = useTransform(progress, [inStart, inEnd, outStart, outEnd], [24, 0, 0, -24]);
  const visibility = useTransform(opacity, (v) => (v < 0.05 ? 'hidden' : 'visible'));
  return (
    <motion.div className="[grid-area:1/1]" style={{ opacity, y, visibility }}>
      <StageText program={program} hidden />
    </motion.div>
  );
};

const AnimatedJourney = () => {
  const ref = useRef(null);
  const desktop = useMedia('(min-width: 1024px)');
  const spring = { stiffness: 160, damping: 32, mass: 0.3, restDelta: 0.0005 };
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 64px', 'end end'] });
  const { scrollYProgress: entryProgress } = useScroll({ target: ref, offset: ['start end', 'start 64px'] });
  const progress = useSpring(scrollYProgress, spring);
  const entry = useSpring(entryProgress, spring);
  const brandTint = useTransform(progress, turns[0], [0, 1]);
  const paleTint = useTransform(progress, turns[1], [0, 1]);

  return (
    <section ref={ref} className="relative h-[320svh] lg:h-[380svh]">
      <div className="sticky top-16 flex h-[calc(100svh-64px)] flex-col overflow-hidden bg-gold-100 lg:top-[60px] lg:h-[calc(100svh-60px)]">
        <motion.div style={{ opacity: brandTint }} className="absolute inset-0 bg-brand-100" />
        <motion.div style={{ opacity: paleTint }} className="absolute inset-0 bg-brand-50" />
        <div className="pointer-events-none absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-cream-100 to-transparent" />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-cream-100 to-transparent" />

        <div className="container-site relative flex h-full flex-col lg:flex-row lg:items-center lg:gap-6">
          <div className="relative z-10 pt-5 lg:w-[31%] lg:shrink-0 lg:pt-0">
            <span className="eyebrow hidden lg:inline-flex">Learning Journey</span>
            <h2 className="font-display text-[1.6rem] font-bold leading-tight text-brand-900 sm:text-4xl lg:mt-5">
              One school, <span className="text-brand-600">three growing stages</span>
            </h2>
            <ul className="sr-only">
              {PROGRAMS.map((program) => (
                <li key={program.key}>
                  <h3>{program.title}</h3>
                  <p>{program.grades}</p>
                  <p>{program.description}</p>
                </li>
              ))}
            </ul>
            <div className="mt-4 grid lg:mt-10">
              {PROGRAMS.map((program, i) => (
                <StagePanel key={program.key} program={program} index={i} progress={progress} />
              ))}
            </div>
          </div>

          <div className="relative min-h-0 flex-1 [container-type:size] [perspective:1600px] lg:h-full">
            <Book progress={progress} entry={entry} tilt={desktop ? 58 : 50} />
          </div>
        </div>
      </div>
    </section>
  );
};

const JourneyScene = () => (useStaticScene() ? <StaticJourney /> : <AnimatedJourney />);

export default JourneyScene;
