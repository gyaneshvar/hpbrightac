import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from 'framer-motion';
import { FaArrowRight, FaGraduationCap, FaTimes } from 'react-icons/fa';
import { useLocation, useNavigate } from 'react-router-dom';
import { SITE } from '../../data/site';

const AdmissionModal = () => {
  const [isOpen, setIsOpen] = useState(false);
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const { scrollY } = useScroll();
  const onAdmissions = pathname === '/admissions';

  useMotionValueEvent(scrollY, 'change', (y) => {
    // Only a downward scroll counts, so the scroll reset on route change cannot trigger it.
    if (onAdmissions || y <= scrollY.getPrevious() || sessionStorage.getItem('admissionModalSeen')) return;
    if (y > (document.documentElement.scrollHeight - window.innerHeight) * 0.85) {
      sessionStorage.setItem('admissionModalSeen', 'true');
      setIsOpen(true);
    }
  });

  useEffect(() => {
    if (onAdmissions) setIsOpen(false);
  }, [onAdmissions]);

  const handleClose = () => setIsOpen(false);

  const handleApply = () => {
    handleClose();
    navigate('/admissions');
  };

  return (
    <AnimatePresence>
      {isOpen && !onAdmissions && (
        <motion.div
          role="region"
          aria-label="Admissions announcement"
          className="fixed inset-x-3 bottom-3 z-[55] rounded-3xl bg-brand-900 p-5 text-white shadow-lift sm:right-auto sm:w-[360px]"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 40 }}
          transition={{ type: 'spring', stiffness: 300, damping: 30 }}
        >
          <button
            onClick={handleClose}
            className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-white/80 transition-colors hover:text-white"
            aria-label="Close"
          >
            <FaTimes />
          </button>

          <div className="flex items-start gap-4 pr-10">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-gold-300 text-xl text-brand-950">
              <FaGraduationCap />
            </span>
            <div>
              <p className="font-display text-lg font-bold">Admissions Open!</p>
              <p className="mt-0.5 text-sm text-white/75">
                Session {SITE.session}, Preschool to Class 8 at {SITE.name}, Varanasi.
              </p>
            </div>
          </div>

          <button onClick={handleApply} className="btn-gold mt-4 w-full !py-2.5">
            Apply Now <FaArrowRight className="text-xs" />
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default AdmissionModal;
