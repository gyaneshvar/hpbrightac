import React from 'react';
import { Link } from 'react-router-dom';
import { FaClock, FaEnvelope, FaFacebookF, FaMapMarkerAlt, FaPhoneAlt } from 'react-icons/fa';
import { NAV_ITEMS, SITE, img } from '../../data/site';
import Reveal from '../shared/Reveal';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative mt-24 overflow-hidden rounded-t-[3rem] bg-brand-950 text-white">
      <div className="pointer-events-none absolute -left-20 -top-20 h-72 w-72 rounded-full bg-brand-700/40 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-24 right-0 h-80 w-80 rounded-full bg-gold-400/15 blur-3xl" />

      <div className="container-site relative z-10 py-16">
        <Reveal className="flex flex-col items-start justify-between gap-8 border-b border-white/10 pb-12 lg:flex-row lg:items-center">
          <div>
            <h2 className="font-display text-3xl font-bold leading-tight sm:text-4xl">
              Ready to begin your child's
              <span className="text-gold-200"> bright journey?</span>
            </h2>
            <p className="mt-3 max-w-xl text-white/70">
              Admissions for {SITE.session} are open from Preschool to Class 8. Visit the campus, meet our teachers, and see the difference for yourself.
            </p>
          </div>
          <Link to="/admissions" className="btn-gold shrink-0">
            Apply for Admission
          </Link>
        </Reveal>

        <div className="grid gap-10 pt-12 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <div className="flex items-center gap-3">
              <img src={img('Logo.png')} alt="H.P. Bright Academy logo" className="h-10 w-10 rounded-full bg-white object-contain p-1" />
              <span className="font-display text-lg font-bold">{SITE.shortName}</span>
            </div>
            <p className="mt-4 text-sm leading-7 text-white/65">
              A vibrant learning community in Varanasi nurturing young minds from Preschool to Class 8 through joyful learning, strong values, and academic excellence.
            </p>
            <a
              href={SITE.facebook}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white transition-all hover:-translate-y-1 hover:bg-gold-300 hover:text-brand-950"
              aria-label="Facebook"
            >
              <FaFacebookF />
            </a>
          </div>

          <div>
            <h3 className="font-display text-sm font-bold uppercase tracking-[0.2em] text-gold-200">Explore</h3>
            <ul className="mt-5 space-y-3">
              {NAV_ITEMS.map((item) => (
                <li key={item.path}>
                  <Link
                    to={item.path}
                    className="group inline-flex items-center gap-2 text-sm text-white/70 transition-colors hover:text-white"
                  >
                    <span className="h-px w-4 bg-gold-300/50 transition-all duration-300 group-hover:w-6 group-hover:bg-gold-300" />
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-display text-sm font-bold uppercase tracking-[0.2em] text-gold-200">Programs</h3>
            <ul className="mt-5 space-y-3 text-sm text-white/70">
              <li>Preschool · Early Years</li>
              <li>Primary · Classes 1–5</li>
              <li>Middle School · Classes 6–8</li>
              <li>Clubs, Sports & Activities</li>
            </ul>
          </div>

          <div>
            <h3 className="font-display text-sm font-bold uppercase tracking-[0.2em] text-gold-200">Reach Us</h3>
            <ul className="mt-5 space-y-4 text-sm text-white/70">
              <li className="flex items-start gap-3">
                <FaMapMarkerAlt className="mt-1 shrink-0 text-gold-300" />
                <a href={SITE.mapsLink} target="_blank" rel="noopener noreferrer" className="hover:text-white">
                  {SITE.addressLine1},<br />{SITE.addressLine2}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <FaPhoneAlt className="shrink-0 text-gold-300" />
                <a href={SITE.phoneHref} className="hover:text-white">{SITE.phone}</a>
              </li>
              <li className="flex items-center gap-3">
                <FaEnvelope className="shrink-0 text-gold-300" />
                <a href={`mailto:${SITE.email}`} className="hover:text-white">{SITE.email}</a>
              </li>
              <li className="flex items-center gap-3">
                <FaClock className="shrink-0 text-gold-300" />
                {SITE.hours}
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-8 text-xs text-white/50 sm:flex-row">
          <p>© {currentYear} {SITE.name}. All rights reserved.</p>
          <p>{SITE.tagline}.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
