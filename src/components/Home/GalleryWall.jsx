import React, { useRef, useSyncExternalStore } from 'react';
import { Link } from 'react-router-dom';
import { animate, motion, useInView, useMotionValue, useScroll, useSpring, useTransform, wrap } from 'framer-motion';
import { FaArrowRight } from 'react-icons/fa';
import { GALLERY_ITEMS } from '../../data/site';
import Reveal from '../shared/Reveal';
import SectionHeading from '../shared/SectionHeading';
import { useStaticScene } from './useMedia';

const WALL_ITEMS = GALLERY_ITEMS.slice(0, 14);

const onResize = (onChange) => {
  window.addEventListener('resize', onChange);
  return () => window.removeEventListener('resize', onChange);
};

const useViewport = () => ({
  width: useSyncExternalStore(onResize, () => document.documentElement.clientWidth),
  height: useSyncExternalStore(onResize, () => window.innerHeight),
});

const getWall = ({ width, height }) => {
  const mobile = width < 640;
  const card = mobile ? width * 0.73 : Math.min(Math.max(width * 0.24, 290), 480, height * 0.6);
  const step = mobile ? 22 : 20;
  return {
    card,
    step,
    radius: (card * 1.07) / 2 / Math.tan((step * Math.PI) / 360),
    perspective: card * (mobile ? 3 : 2.6),
    fade: mobile ? [44, 60] : [52, 66],
    height: (card / 1.5 + 44) * (mobile ? 1.3 : 1.6),
  };
};

const Frame = ({ item, loading }) => (
  <div className="aspect-[3/2] w-full rounded-2xl bg-white p-1.5 shadow-lift outline outline-1 outline-transparent sm:rounded-3xl sm:p-2">
    <img
      src={item.src}
      alt={item.alt}
      width="1280"
      height="851"
      loading={loading}
      draggable={false}
      className="h-full w-full rounded-xl object-cover sm:rounded-2xl"
    />
  </div>
);

const captionStyle = 'mt-3 px-2 text-center font-display text-xs font-semibold leading-4 text-brand-900 sm:text-sm';

const Photo = ({ item, index, spin, wall, loading }) => {
  const { card, step, radius, fade } = wall;
  const span = WALL_ITEMS.length * step;
  const angle = useTransform(spin, (v) => wrap(-span / 2, span / 2, (index - 5) * step - v));
  const x = useTransform(angle, (a) => radius * Math.sin((a * Math.PI) / 180));
  const z = useTransform(angle, (a) => radius * (1 - Math.cos((a * Math.PI) / 180)));
  const rotateY = useTransform(angle, (a) => -a);
  const opacity = useTransform(angle, (a) => Math.min(Math.max((fade[1] - Math.abs(a)) / (fade[1] - fade[0]), 0), 1));
  const visibility = useTransform(opacity, (v) => (v > 0 ? 'visible' : 'hidden'));
  const caption = useTransform(angle, (a) => Math.min(Math.max((step * 0.9 - Math.abs(a)) / (step * 0.6), 0), 1));
  return (
    <motion.div
      className="pointer-events-auto absolute left-1/2 top-1/2"
      style={{
        width: card,
        marginLeft: -card / 2,
        marginTop: -(card / 1.5 + 28) / 2,
        x,
        z,
        rotateY,
        opacity,
        visibility,
      }}
    >
      <Link to="/gallery" tabIndex={-1} draggable={false} className="block [cursor:inherit]">
        <Frame item={item} loading={loading} />
      </Link>
      <motion.p aria-hidden="true" style={{ opacity: caption }} className={captionStyle}>
        {item.alt}
      </motion.p>
    </motion.div>
  );
};

const Wall = () => {
  const ref = useRef(null);
  const pointer = useRef(null);
  const dragged = useRef(false);
  const wall = getWall(useViewport());
  const near = useInView(ref, { once: true, margin: '600px 0px' });
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const turn = useTransform(scrollYProgress, [0, 1], [-55, 55]);
  const scrollSpin = useSpring(turn, { stiffness: 90, damping: 24 });
  const dragSpin = useMotionValue(0);
  const spin = useTransform([scrollSpin, dragSpin], ([a, b]) => a + b);
  const degreesPerPixel = 180 / Math.PI / wall.radius;

  const press = (e) => {
    if (e.button !== 0 || !e.isPrimary) return;
    dragged.current = Math.abs(dragSpin.getVelocity()) > 20;
    dragSpin.stop();
    pointer.current = { x: e.clientX, y: e.clientY, active: false };
  };

  const move = (e) => {
    const start = pointer.current;
    if (!start || !e.isPrimary) return;
    if (!e.buttons) {
      pointer.current = null;
      return;
    }
    const dx = e.clientX - start.x;
    if (!start.active) {
      if (Math.abs(dx) < 6 || Math.abs(dx) < Math.abs(e.clientY - start.y)) return;
      e.currentTarget.setPointerCapture(e.pointerId);
      start.active = true;
      dragged.current = true;
    } else {
      dragSpin.set(dragSpin.get() - dx * degreesPerPixel);
    }
    start.x = e.clientX;
  };

  const release = (e) => {
    if (!pointer.current || !e.isPrimary) return;
    const { active } = pointer.current;
    pointer.current = null;
    if (!active) return;
    const velocity = Math.min(Math.max(dragSpin.getVelocity(), -240), 240);
    animate(dragSpin, dragSpin.get() + velocity * 0.3, { type: 'inertia', velocity, power: 0.3, timeConstant: 325 });
  };

  const blockClick = (e) => {
    if (!dragged.current || e.detail === 0) return;
    e.preventDefault();
    e.stopPropagation();
    dragged.current = false;
  };

  return (
    <div
      ref={ref}
      onPointerDown={press}
      onPointerMove={move}
      onPointerUp={release}
      onPointerCancel={release}
      onClickCapture={blockClick}
      className="relative mt-6 w-full touch-pan-y touch-pinch-zoom select-none [@media(pointer:fine)]:cursor-grab [@media(pointer:fine)]:active:cursor-grabbing"
      style={{ height: wall.height, perspective: wall.perspective }}
    >
      <div className="pointer-events-none absolute inset-0 [transform-style:preserve-3d]">
        {WALL_ITEMS.map((item, i) => (
          <Photo key={item.src} item={item} index={i} spin={spin} wall={wall} loading={near ? 'eager' : 'lazy'} />
        ))}
      </div>
    </div>
  );
};

const Row = () => (
  <div className="mt-10 flex snap-x snap-mandatory gap-5 overflow-x-auto px-5 pb-6 sm:px-8">
    {WALL_ITEMS.map((item) => (
      <figure key={item.src} className="w-[73vw] max-w-sm shrink-0 snap-center">
        <Link to="/gallery" tabIndex={-1} draggable={false} className="block">
          <Frame item={item} loading="lazy" />
        </Link>
        <figcaption aria-hidden="true" className={captionStyle}>{item.alt}</figcaption>
      </figure>
    ))}
  </div>
);

const GalleryWall = () => {
  const isStatic = useStaticScene();
  return (
    <section className="overflow-hidden py-10 lg:py-14">
      <div className="px-5">
        <SectionHeading eyebrow="Campus Moments" title="Life at" highlight="H.P. Bright Academy" />
      </div>
      {isStatic ? <Row /> : <Wall />}
      <Reveal className="mt-6 text-center">
        <Link to="/gallery" className="btn-outline">
          View Full Gallery <FaArrowRight className="text-xs" />
        </Link>
      </Reveal>
    </section>
  );
};

export default GalleryWall;
