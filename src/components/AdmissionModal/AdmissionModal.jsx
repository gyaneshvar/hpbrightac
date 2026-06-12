import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { FaArrowRight, FaGraduationCap, FaTimes } from 'react-icons/fa';
import { useNavigate } from 'react-router-dom';
import { SITE } from '../../data/site';

const AdmissionModal = () => {
  const [isOpen, setIsOpen] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const seen = sessionStorage.getItem('admissionModalSeen');
    if (!seen) {
      const timer = setTimeout(() => setIsOpen(true), 1400);
      return () => clearTimeout(timer);
    }
  }, []);

  useEffect(() => {
    document.body.style.overflow = isOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  const handleClose = () => {
    sessionStorage.setItem('admissionModalSeen', 'true');
    setIsOpen(false);
  };

  const handleApply = () => {
    handleClose();
    navigate('/admissions');
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="fixed inset-0 z-[100] flex items-center justify-center p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          onClick={handleClose}
        >
          <div className="absolute inset-0 bg-brand-950/70 backdrop-blur-sm" />

          <motion.div
            className="relative w-full max-w-md overflow-hidden rounded-[2rem] bg-white shadow-lift"
            initial={{ scale: 0.85, opacity: 0, y: 40 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.85, opacity: 0, y: 40 }}
            transition={{ type: 'spring', stiffness: 300, damping: 26 }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative overflow-hidden bg-brand-900 px-8 pb-8 pt-10 text-center">
              <div className="pointer-events-none absolute -left-10 -top-10 h-40 w-40 rounded-full bg-gold-300/20 blur-2xl" />
              <div className="pointer-events-none absolute -bottom-12 -right-8 h-40 w-40 rounded-full bg-brand-500/30 blur-2xl" />

              <button
                onClick={handleClose}
                className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-white/80 transition-colors hover:text-white"
                aria-label="Close"
              >
                <FaTimes />
              </button>

              <motion.div
                animate={{ y: [0, -6, 0] }}
                transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
                className="relative mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-gold-300 text-3xl text-brand-950 shadow-glow"
              >
                <FaGraduationCap />
              </motion.div>

              <span className="relative mt-5 inline-block rounded-full bg-gold-300/20 px-4 py-1 font-display text-[11px] font-bold uppercase tracking-[0.22em] text-gold-200">
                Now Open
              </span>
              <h2 className="relative mt-3 font-display text-3xl font-extrabold text-white">Admissions Open!</h2>
              <p className="relative mt-1 text-sm font-medium text-white/70">Session {SITE.session}</p>
            </div>

            <div className="px-8 py-7 text-center">
              <p className="text-sm text-ink-soft">Enroll your child today in</p>
              <p className="mt-1 font-display text-2xl font-bold text-brand-800">Preschool to Class 8</p>
              <p className="mt-1 text-xs text-ink-mute">{SITE.name}, Varanasi</p>

              <motion.button
                onClick={handleApply}
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                className="btn-gold mt-6 w-full"
              >
                Apply Now <FaArrowRight className="text-xs" />
              </motion.button>
              <button
                onClick={handleClose}
                className="mt-3 w-full text-sm text-ink-mute transition-colors hover:text-ink"
              >
                Maybe later
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default AdmissionModal;
