import React, { useEffect, useState } from 'react';
import { NavLink, Link, useLocation } from 'react-router-dom';
import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion';
import { FaBars, FaPhoneAlt, FaTimes } from 'react-icons/fa';
import { NAV_ITEMS, SITE, img } from '../../data/site';

const drawerVariants = {
  closed: { x: '100%' },
  open: { x: 0 },
};

const drawerItemVariants = {
  closed: { opacity: 0, x: 40 },
  open: (i) => ({
    opacity: 1,
    x: 0,
    transition: { delay: 0.15 + i * 0.07, duration: 0.45, ease: [0.21, 0.55, 0.3, 1] },
  }),
};

const Header = () => {
  const location = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 28, mass: 0.4 });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  return (
    <>
      <motion.div
        style={{ scaleX: progress }}
        className="fixed inset-x-0 top-0 z-[70] h-1 origin-left bg-gradient-to-r from-gold-300 via-gold-400 to-brand-500"
      />

      <header
        className={`sticky top-0 z-[60] w-full transition-all duration-500 ${
          scrolled
            ? 'bg-cream-50/85 shadow-soft backdrop-blur-xl'
            : 'bg-cream-100/60 backdrop-blur-sm'
        }`}
      >
        <div className={`container-site flex items-center justify-between transition-all duration-500 ${scrolled ? 'py-2.5' : 'py-4'}`}>
          <Link to="/" className="group flex items-center gap-3">
            <motion.img
              src={img('Logo.png')}
              alt="H.P. Bright Academy logo"
              className={`object-contain transition-all duration-500 ${scrolled ? 'h-9 w-9' : 'h-11 w-11'}`}
              whileHover={{ rotate: -8, scale: 1.08 }}
              transition={{ type: 'spring', stiffness: 300, damping: 15 }}
            />
            <span className="flex flex-col leading-none">
              <span className="font-display text-base font-extrabold tracking-tight text-brand-800 min-[360px]:text-lg sm:text-xl">
                {SITE.shortName}
              </span>
              <span className="mt-1 hidden font-body text-[11px] font-medium uppercase tracking-[0.2em] text-gold-600 sm:block">
                Varanasi · Preschool to Class 8
              </span>
            </span>
          </Link>

          <nav className="hidden items-center gap-1 lg:flex">
            {NAV_ITEMS.map((item) => (
              <NavLink key={item.path} to={item.path} end={item.path === '/'}>
                {({ isActive }) => (
                  <span
                    className={`relative block rounded-full px-4 py-2 font-display text-sm font-semibold transition-colors duration-300 ${
                      isActive ? 'text-brand-800' : 'text-ink-soft hover:text-brand-700'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="nav-pill"
                        className="absolute inset-0 rounded-full bg-brand-100"
                        transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                      />
                    )}
                    <span className="relative z-10">{item.label}</span>
                  </span>
                )}
              </NavLink>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <Link to="/admissions" className="btn-gold hidden !px-5 !py-2.5 text-xs sm:inline-flex lg:text-sm">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-brand-700 opacity-60" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-brand-800" />
              </span>
              Admissions Open
            </Link>
            <button
              onClick={() => setMenuOpen(true)}
              className="flex h-11 w-11 items-center justify-center rounded-full border border-brand-200 bg-white text-brand-800 shadow-soft transition-transform active:scale-90 lg:hidden"
              aria-label="Open menu"
            >
              <FaBars />
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {menuOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              onClick={() => setMenuOpen(false)}
              className="fixed inset-0 z-[80] bg-brand-950/50 backdrop-blur-sm lg:hidden"
            />
            <motion.aside
              variants={drawerVariants}
              initial="closed"
              animate="open"
              exit="closed"
              transition={{ type: 'spring', stiffness: 300, damping: 32 }}
              className="fixed inset-y-0 right-0 z-[90] flex w-[88%] max-w-sm flex-col overflow-y-auto bg-brand-900 px-8 py-6 text-white lg:hidden"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <img src={img('Logo.png')} alt="" className="h-9 w-9 rounded-full bg-white/90 object-contain p-1" />
                  <span className="font-display text-base font-bold">{SITE.shortName}</span>
                </div>
                <button
                  onClick={() => setMenuOpen(false)}
                  className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white transition-transform active:scale-90"
                  aria-label="Close menu"
                >
                  <FaTimes />
                </button>
              </div>

              <nav className="mt-10 flex flex-col gap-1">
                {NAV_ITEMS.map((item, i) => (
                  <motion.div key={item.path} custom={i} variants={drawerItemVariants}>
                    <NavLink
                      to={item.path}
                      end={item.path === '/'}
                      className={({ isActive }) =>
                        `block rounded-2xl px-4 py-3.5 font-display text-2xl font-bold transition-colors ${
                          isActive ? 'bg-white/10 text-gold-200' : 'text-white/85 hover:bg-white/5 hover:text-white'
                        }`
                      }
                    >
                      {item.label}
                    </NavLink>
                  </motion.div>
                ))}
              </nav>

              <motion.div custom={NAV_ITEMS.length} variants={drawerItemVariants} className="mt-auto pt-10">
                <Link to="/admissions" className="btn-gold w-full">
                  Apply for {SITE.session}
                </Link>
                <a
                  href={SITE.phoneHref}
                  className="mt-4 flex items-center justify-center gap-2 text-sm font-semibold text-white/70 hover:text-white"
                >
                  <FaPhoneAlt className="text-xs" /> {SITE.phone}
                </a>
              </motion.div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
};

export default Header;
