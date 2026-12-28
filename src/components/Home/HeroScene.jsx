import React, { useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, useMotionValue, useScroll, useSpring, useTransform } from 'framer-motion';
import { FaArrowRight, FaMapMarkerAlt, FaStar } from 'react-icons/fa';
import { SITE, img } from '../../data/site';
import { useMedia, useStaticScene } from './useMedia';

const headlineWords = ['Where', 'curiosity', 'meets'];

const ease = [0.21, 0.55, 0.3, 1];

const enter = (animated, delay) => ({
  initial: animated ? { opacity: 0, y: 20 } : false,
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.5, delay, ease },
});

const Copy = ({ animated }) => (
  <>
    <motion.span {...enter(animated, 0)} className="eyebrow eyebrow-light">
      <FaStar className="text-gold-300" />
      Admissions Open · {SITE.session}
    </motion.span>

    <h1 className="mt-4 font-display text-[2.1rem] font-extrabold leading-[1.08] text-white [@media(min-height:700px)]:text-[2.5rem] sm:!text-6xl lg:mt-6 lg:!text-[3.25rem] xl:!text-[3.75rem]">
      {headlineWords.map((word, i) => (
        <React.Fragment key={word}>
          <motion.span {...enter(animated, 0.05 + i * 0.06)} className="inline-block">
            {word}
          </motion.span>{' '}
        </React.Fragment>
      ))}
      <motion.span {...enter(animated, 0.23)} className="relative inline-block text-gold-200">
        brilliance.
        <svg className="absolute -bottom-1 left-0 h-3 w-full text-gold-300 sm:-bottom-3 sm:h-4" preserveAspectRatio="none" viewBox="0 0 100 14">
          <motion.path
            d="M2 10 Q 50 2 98 9"
            fill="none"
            stroke="currentColor"
            strokeWidth="5"
            strokeLinecap="round"
            initial={animated ? { pathLength: 0 } : false}
            animate={{ pathLength: 1 }}
            transition={{ duration: 0.8, delay: 0.5 }}
          />
        </svg>
      </motion.span>
    </h1>

    <motion.p
      {...enter(animated, 0.3)}
      className="mt-3 max-w-xl lg:max-w-md text-xs leading-5 text-white/80 [@media(min-height:700px)]:text-[15px] [@media(min-height:700px)]:leading-6 sm:!text-lg sm:!leading-8 lg:mt-6"
    >
      {SITE.name} is a vibrant <span className="whitespace-nowrap">Preschool-to-Class-8</span> community in Varanasi, nurturing young
      minds through joyful learning, creative exploration, and academic excellence.
    </motion.p>

    <motion.div {...enter(animated, 0.38)} className="mt-3 flex flex-wrap items-center gap-1.5 [@media(min-height:700px)]:gap-2 [@media(min-height:700px)]:mt-4 [@media(min-height:700px)]:flex-col [@media(min-height:700px)]:items-start sm:!flex-row sm:!gap-4 lg:!mt-8">
      <Link to="/admissions" className="btn-gold !gap-1 !px-2.5 !py-2.5 !text-[11px] [@media(min-height:700px)]:!px-7 [@media(min-height:700px)]:!text-sm sm:!px-7 sm:!py-3.5 sm:!text-sm">
        Begin Admission Inquiry <FaArrowRight className="text-xs" />
      </Link>
      <Link to="/gallery" className="btn-outline-light !px-2.5 !py-2 !text-[11px] [@media(min-height:700px)]:!px-7 [@media(min-height:700px)]:!text-sm sm:!px-7 sm:!py-3 sm:!text-sm">
        Explore Campus Life
      </Link>
    </motion.div>

    <motion.div {...enter(animated, 0.46)} className="mt-3 hidden items-start gap-2 text-[11px] [@media(min-height:700px)]:flex lg:flex leading-4 text-white/70 sm:text-sm lg:mt-8">
      <FaMapMarkerAlt className="mt-0.5 shrink-0 text-gold-300" />
      {SITE.addressLine1}, {SITE.addressLine2}
    </motion.div>
  </>
);

const Rangoli = () => (
  <svg viewBox="-200 -200 400 400" className="h-full w-full text-gold-300" fill="none" stroke="currentColor" aria-hidden="true">
    <circle r="152" strokeWidth="1" opacity="0.55" />
    <circle r="178" strokeWidth="1" opacity="0.35" strokeDasharray="2 7" />
    {Array.from({ length: 24 }, (_, i) => (
      <g key={i} transform={`rotate(${i * 15})`}>
        <path d="M0 -152 C 13 -164 11 -182 0 -196 C -11 -182 -13 -164 0 -152 Z" strokeWidth="1" opacity="0.6" />
        <circle cy="-164" r="2.5" fill="currentColor" stroke="none" opacity="0.7" />
        <path d="M-20 -151 Q 0 -134 20 -151" strokeWidth="1" opacity="0.4" transform="rotate(7.5)" />
      </g>
    ))}
  </svg>
);

// rise and sink are scroll progress ranges; out-of-range values keep a pyramid on stage.
const PYRAMIDS = [
  {
    src: 'cutouts/pyramid-orange.webp',
    width: 1316,
    height: 1164,
    alt: 'Students of H.P. Bright Academy in orange forming a human pyramid',
    sun: '#efbf5a',
    rise: [-2, -1],
    sink: [0.22, 0.36],
  },
  {
    src: 'cutouts/pyramid-girls.webp',
    width: 1279,
    height: 1300,
    alt: 'Girls of H.P. Bright Academy in uniform forming a human pyramid and waving the Indian flag',
    sun: '#c2335d',
    rise: [0.27, 0.44],
    sink: [0.58, 0.72],
  },
  {
    src: 'cutouts/pyramid-boys.webp',
    width: 1253,
    height: 1300,
    alt: 'Boys of H.P. Bright Academy in uniform forming a human pyramid and waving the Indian flag',
    sun: '#298a80',
    rise: [0.63, 0.8],
    sink: [2, 3],
  },
];

const Sun = ({ color }) => <motion.div className="h-full w-full rounded-full" style={{ backgroundColor: color }} />;

const Pupils = ({ pyramid, priority = 'high', style }) => (
  <motion.img
    src={img(pyramid.src)}
    width={pyramid.width}
    height={pyramid.height}
    alt={pyramid.alt}
    fetchPriority={priority}
    loading="eager"
    decoding="async"
    className="absolute inset-0 h-full w-full object-contain object-bottom"
    style={style}
  />
);

const Pyramid = ({ pyramid, priority, progress }) => {
  const [riseStart, riseEnd] = pyramid.rise;
  const [sinkStart, sinkEnd] = pyramid.sink;
  const drop = useTransform(progress, [riseStart, riseEnd, sinkStart, sinkEnd], [110, 0, 0, 110]);
  const y = useTransform(drop, (v) => `${v}%`);
  const visibility = useTransform(drop, (v) => (v > 109 ? 'hidden' : 'visible'));
  return <Pupils pyramid={pyramid} priority={priority} style={{ y, visibility }} />;
};

const Hill = () => (
  <>
    <svg viewBox="0 0 1440 200" preserveAspectRatio="none" className="block h-[8svh] w-full text-cream-100" aria-hidden="true">
      <path d="M0 70 C 240 0 500 5 760 45 C 960 75 1200 60 1440 20 L1440 200 L0 200 Z" fill="currentColor" />
    </svg>
    <div className="-mt-px h-full bg-cream-100" />
  </>
);

const Marigold = ({ className }) => (
  <svg viewBox="-50 -50 100 100" className={`absolute ${className}`} aria-hidden="true">
    {Array.from({ length: 14 }, (_, i) => (
      <circle key={i} cy="-30" r="12" className="fill-gold-400" transform={`rotate(${i * (360 / 14)})`} />
    ))}
    {Array.from({ length: 10 }, (_, i) => (
      <circle key={i} cy="-18" r="11" className="fill-gold-300" transform={`rotate(${i * 36 + 12})`} />
    ))}
    <circle r="14" className="fill-gold-500" />
  </svg>
);

const artBox = 'relative min-h-0 flex-1 [container-type:size] lg:absolute lg:left-[47%] lg:right-[2%] lg:top-[5%]';
const sunSize = 'absolute left-[calc(50%-41cqmin)] top-[calc(52%-41cqmin)] h-[82cqmin] w-[82cqmin]';
const ringSize = 'absolute left-[calc(50%-56cqmin)] top-[calc(52%-56cqmin)] h-[112cqmin] w-[112cqmin]';

const StaticHero = () => (
  <section className="relative overflow-hidden bg-brand-900">
    <div className="container-site flex flex-col pb-[10svh] pt-8 lg:block lg:min-h-[640px] lg:py-20">
      <div className="relative z-10 lg:w-[46%]">
        <Copy />
      </div>
      <div className="relative mt-6 h-[320px] [container-type:size] sm:h-[440px] lg:absolute lg:bottom-[5svh] lg:left-[46%] lg:right-[2%] lg:top-10 lg:mt-0 lg:h-auto">
        <div className={ringSize}><Rangoli /></div>
        <div className={sunSize}><Sun color={PYRAMIDS[0].sun} /></div>
        <div className="absolute inset-0"><Pupils pyramid={PYRAMIDS[0]} /></div>
      </div>
    </div>
    <div className="pointer-events-none absolute inset-x-0 top-[calc(100%-8svh)] z-20 h-[20svh]">
      <Hill />
    </div>
  </section>
);

const Plane = ({ pointer, depth, className, children, ...style }) => {
  const x = useTransform(pointer.x, (v) => v * depth * 2);
  const y = useTransform(pointer.y, (v) => v * depth);
  return (
    <motion.div className={className} style={{ x, y }}>
      <motion.div className="h-full w-full" style={style}>
        {children}
      </motion.div>
    </motion.div>
  );
};

const AnimatedHero = () => {
  const ref = useRef(null);
  const desktop = useMedia('(min-width: 1024px)');
  const finePointer = useMedia('(min-width: 1024px) and (pointer: fine)');
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 76px', 'end end'] });
  const p = useSpring(scrollYProgress, { stiffness: 160, damping: 32, mass: 0.3, restDelta: 0.0005 });

  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const pointer = {
    x: useSpring(pointerX, { stiffness: 80, damping: 20 }),
    y: useSpring(pointerY, { stiffness: 80, damping: 20 }),
  };
  const movePointer = (e) => {
    if (!finePointer) return;
    const rect = e.currentTarget.getBoundingClientRect();
    pointerX.set((e.clientX - rect.left) / rect.width - 0.5);
    pointerY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const copyOpacity = useTransform(p, [0.06, 0.22], [1, 0]);
  const copyY = useTransform(p, [0.03, 0.25], [0, -90]);
  const copyVisibility = useTransform(copyOpacity, (v) => (v < 0.05 ? 'hidden' : 'visible'));
  const lineOpacity = useTransform(p, [0.26, 0.38], [0, 1]);
  const lineY = useTransform(p, [0.26, 0.42], [60, 0]);
  const ringRotate = useTransform(p, [0, 1], [0, 110]);
  const ringScale = useTransform(p, [0, 1], [1, 1.06]);
  const ringY = useTransform(p, [0.1, 0.6], ['0svh', desktop ? '-2svh' : '-7svh']);
  const sunScale = useTransform(p, [0, 1], [1, 1.14]);
  const sunY = useTransform(p, [0.1, 0.6], ['0svh', desktop ? '-4svh' : '-10svh']);
  const sunColor = useTransform(
    p,
    [0.29, 0.34, 0.64, 0.67, 0.71],
    [PYRAMIDS[0].sun, PYRAMIDS[1].sun, PYRAMIDS[1].sun, PYRAMIDS[0].sun, PYRAMIDS[2].sun]
  );
  const pupilsScale = useTransform(p, [0, 1], [1, desktop ? 1 : 1.06]);
  const pupilsY = useTransform(p, [0.1, 0.55], ['0svh', desktop ? '-4svh' : '-7svh']);
  const hillY = useTransform(p, [0.12, 0.6], desktop ? ['-11svh', '-17svh'] : ['-8svh', '-15svh']);
  const flowerY = useTransform(p, [0, 1], ['0svh', '-17svh']);

  return (
    <section ref={ref} className="relative h-[260svh] lg:h-[300svh]">
      <div
        onPointerMove={movePointer}
        className="sticky top-16 flex h-[calc(100svh-64px)] flex-col overflow-hidden bg-brand-900 lg:top-[60px] lg:block lg:h-[calc(100svh-60px)]"
      >
        <div className="pointer-events-none relative z-10 px-5 pt-3 [@media(min-height:700px)]:pt-5 sm:px-8 lg:absolute lg:inset-0 lg:px-0 lg:pt-0">
          <div className="lg:container-site lg:flex lg:h-full lg:items-center lg:pb-[6svh]">
            <motion.div
              style={{ opacity: copyOpacity, y: copyY, visibility: copyVisibility }}
              className="lg:w-[48%] [&_a]:pointer-events-auto"
            >
              <Copy animated />
            </motion.div>
          </div>
          <div className="absolute inset-x-5 top-[9svh] sm:inset-x-8 lg:inset-0">
            <div className="lg:container-site lg:flex lg:h-full lg:items-center lg:pb-[6svh]">
              <motion.p
                style={{ opacity: lineOpacity, y: lineY }}
                className="font-display text-4xl font-extrabold leading-tight text-white sm:text-5xl lg:w-[42%] lg:text-6xl"
              >
                Preschool to Class&nbsp;8, <span className="text-gold-200">rising together.</span>
              </motion.p>
            </div>
          </div>
        </div>

        <div className={`${artBox} mb-[3.5svh] lg:bottom-[6svh] lg:mb-0`}>
          <Plane pointer={pointer} depth={3} className={ringSize} rotate={ringRotate} scale={ringScale} y={ringY}>
            <Rangoli />
          </Plane>
          <Plane pointer={pointer} depth={6} className={sunSize} scale={sunScale} y={sunY}>
            <Sun color={sunColor} />
          </Plane>
          <Plane pointer={pointer} depth={10} className="absolute inset-0" scale={pupilsScale} y={pupilsY} originY={1}>
            {PYRAMIDS.map((pyramid, i) => (
              <Pyramid key={pyramid.src} pyramid={pyramid} priority={i === 0 ? 'high' : 'low'} progress={p} />
            ))}
          </Plane>
        </div>

        <motion.div style={{ y: hillY }} className="pointer-events-none absolute -inset-x-4 top-full z-20 h-[50svh]">
          <Hill />
        </motion.div>

        <motion.div style={{ y: flowerY }} className="pointer-events-none absolute inset-x-0 top-full z-30">
          <Plane pointer={pointer} depth={14}>
            <Marigold className="-left-8 -top-[5svh] h-24 w-24 blur-[2px] lg:h-40 lg:w-40" />
            <Marigold className="left-[9%] top-0 hidden h-16 w-16 blur-[1px] lg:block" />
            <Marigold className="-right-6 -top-[3svh] h-16 w-16 blur-[2px] lg:h-32 lg:w-32" />
          </Plane>
        </motion.div>
      </div>
    </section>
  );
};

const HeroScene = () => (useStaticScene() ? <StaticHero /> : <AnimatedHero />);

export default HeroScene;
