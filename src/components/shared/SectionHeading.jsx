import React from 'react';
import Reveal from './Reveal';

const SectionHeading = ({ eyebrow, title, highlight, description, align = 'center', light = false }) => {
  const isCenter = align === 'center';
  return (
    <Reveal className={`${isCenter ? 'mx-auto text-center' : 'text-left'} max-w-2xl`}>
      {eyebrow && (
        <span className={`eyebrow ${light ? 'eyebrow-light' : ''}`}>{eyebrow}</span>
      )}
      <h2 className={`mt-5 font-display text-3xl font-bold leading-tight sm:text-4xl lg:text-[2.75rem] ${light ? 'text-white' : 'text-brand-900'}`}>
        {title}
        {highlight && (
          <span className={`relative ml-2 inline-block ${light ? 'text-gold-200' : 'text-brand-600'}`}>
            {highlight}
            <svg className="absolute -bottom-2 left-0 h-3 w-full text-gold-300" preserveAspectRatio="none" viewBox="0 0 100 12">
              <path d="M2 9 Q 50 1 98 8" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
            </svg>
          </span>
        )}
      </h2>
      {description && (
        <p className={`mt-5 text-base leading-7 sm:text-lg sm:leading-8 ${light ? 'text-white/75' : 'text-ink-soft'}`}>
          {description}
        </p>
      )}
    </Reveal>
  );
};

export default SectionHeading;
