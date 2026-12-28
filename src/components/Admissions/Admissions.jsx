import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { FaCheckCircle, FaChevronDown, FaCoffee, FaPaperPlane, FaRegHandPaper, FaStar } from 'react-icons/fa';
import { FAQS, SITE, img } from '../../data/site';
import Reveal from '../shared/Reveal';
import SectionHeading from '../shared/SectionHeading';

const steps = [
  {
    icon: FaRegHandPaper,
    title: 'Say Hello',
    description: 'Fill out the quick inquiry form below. Tell us a bit about your child and what you are looking for in a school.',
    iconClass: 'bg-brand-100 text-brand-700',
  },
  {
    icon: FaCoffee,
    title: 'Meet & Greet',
    description: 'Schedule a casual campus tour. Let your child explore while we chat about our educational philosophy.',
    iconClass: 'bg-berry-500/10 text-berry-600',
  },
  {
    icon: FaStar,
    title: 'Welcome Home',
    description: "Complete the registration details and secure your spot. We'll prepare a special welcome kit!",
    iconClass: 'bg-gold-100 text-gold-600',
  },
];

const grades = ['Early Years (Pre-K)', 'Class 1', 'Class 2', 'Class 3', 'Class 4', 'Class 5', 'Class 6', 'Class 7', 'Class 8'];

const InquiryForm = () => {
  const [formData, setFormData] = useState({ parentName: '', phone: '', childName: '', grade: '', message: '' });
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [result, setResult] = useState({ message: '', success: null });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: '' }));
  };

  const validate = () => {
    const newErrors = {};
    if (!formData.parentName.trim()) newErrors.parentName = "Parent's name is required";
    if (!formData.phone.trim()) newErrors.phone = 'Phone number is required';
    if (!formData.childName.trim()) newErrors.childName = "Child's name is required";
    if (!formData.grade) newErrors.grade = 'Please select a grade';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);
    setResult({ message: '', success: null });

    const payload = new FormData();
    payload.append('access_key', SITE.web3formsKey);
    payload.append('subject', `Admission Inquiry — ${formData.childName} (${formData.grade})`);
    payload.append('Parent Name', formData.parentName);
    payload.append('Phone', formData.phone);
    payload.append('Child Name', formData.childName);
    payload.append('Grade', formData.grade);
    payload.append('Message', formData.message || '—');

    try {
      const response = await fetch('https://api.web3forms.com/submit', { method: 'POST', body: payload });
      const data = await response.json();
      if (data.success) {
        setResult({ message: "Thank you! Your inquiry has been sent. Our admissions team will reach out within 24 hours.", success: true });
        setFormData({ parentName: '', phone: '', childName: '', grade: '', message: '' });
      } else {
        setResult({ message: data.message || 'Something went wrong. Please try again.', success: false });
      }
    } catch {
      setResult({ message: 'Network error. Please check your connection and try again.', success: false });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-6">
      <div className="grid gap-6 md:grid-cols-2">
        <div>
          <label className="mb-2 block font-display text-sm font-semibold text-brand-900" htmlFor="parentName">Parent/Guardian Name *</label>
          <input
            id="parentName"
            name="parentName"
            type="text"
            value={formData.parentName}
            onChange={handleChange}
            placeholder="Your name"
            className={`input-field ${errors.parentName ? 'input-error' : ''}`}
          />
          {errors.parentName && <p className="mt-1.5 text-xs font-semibold text-berry-600">{errors.parentName}</p>}
        </div>
        <div>
          <label className="mb-2 block font-display text-sm font-semibold text-brand-900" htmlFor="phone">Phone Number *</label>
          <input
            id="phone"
            name="phone"
            type="tel"
            value={formData.phone}
            onChange={handleChange}
            placeholder="+91 98765 43210"
            className={`input-field ${errors.phone ? 'input-error' : ''}`}
          />
          {errors.phone && <p className="mt-1.5 text-xs font-semibold text-berry-600">{errors.phone}</p>}
        </div>
      </div>
      <div className="grid gap-6 md:grid-cols-2">
        <div>
          <label className="mb-2 block font-display text-sm font-semibold text-brand-900" htmlFor="childName">Child's Name *</label>
          <input
            id="childName"
            name="childName"
            type="text"
            value={formData.childName}
            onChange={handleChange}
            placeholder="Your child's name"
            className={`input-field ${errors.childName ? 'input-error' : ''}`}
          />
          {errors.childName && <p className="mt-1.5 text-xs font-semibold text-berry-600">{errors.childName}</p>}
        </div>
        <div>
          <label className="mb-2 block font-display text-sm font-semibold text-brand-900" htmlFor="grade">Grade of Interest *</label>
          <select
            id="grade"
            name="grade"
            value={formData.grade}
            onChange={handleChange}
            className={`input-field cursor-pointer appearance-none ${errors.grade ? 'input-error' : ''}`}
          >
            <option value="">Select a grade...</option>
            {grades.map((grade) => <option key={grade} value={grade}>{grade}</option>)}
          </select>
          {errors.grade && <p className="mt-1.5 text-xs font-semibold text-berry-600">{errors.grade}</p>}
        </div>
      </div>
      <div>
        <label className="mb-2 block font-display text-sm font-semibold text-brand-900" htmlFor="message">Anything else we should know? (Optional)</label>
        <textarea
          id="message"
          name="message"
          rows={4}
          value={formData.message}
          onChange={handleChange}
          placeholder="Tell us about your child's interests..."
          className="input-field resize-none"
        />
      </div>

      <motion.button
        type="submit"
        disabled={isSubmitting}
        whileTap={{ scale: 0.97 }}
        className="btn-primary w-full !py-4 text-base disabled:cursor-not-allowed disabled:opacity-60"
      >
        {isSubmitting ? 'Sending...' : 'Send Inquiry'}
        {!isSubmitting && <FaPaperPlane className="text-sm" />}
      </motion.button>

      <AnimatePresence>
        {result.message && (
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className={`rounded-2xl border-2 p-4 text-center text-sm font-semibold ${
              result.success
                ? 'border-brand-300 bg-brand-50 text-brand-800'
                : 'border-berry-500/40 bg-berry-500/5 text-berry-600'
            }`}
          >
            {result.message}
          </motion.div>
        )}
      </AnimatePresence>
    </form>
  );
};

const FaqItem = ({ faq, isOpen, onToggle }) => (
  <div className="card overflow-hidden">
    <button
      onClick={onToggle}
      className="flex w-full items-center justify-between gap-4 px-7 py-5 text-left"
    >
      <span className="font-display text-base font-bold text-brand-900 sm:text-lg">{faq.question}</span>
      <motion.span
        animate={{ rotate: isOpen ? 180 : 0 }}
        transition={{ duration: 0.3 }}
        className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full transition-colors ${isOpen ? 'bg-brand-700 text-gold-200' : 'bg-cream-200 text-brand-800'}`}
      >
        <FaChevronDown className="text-sm" />
      </motion.span>
    </button>
    <AnimatePresence initial={false}>
      {isOpen && (
        <motion.div
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: 'auto', opacity: 1 }}
          exit={{ height: 0, opacity: 0 }}
          transition={{ duration: 0.35, ease: [0.21, 0.55, 0.3, 1] }}
        >
          <p className="px-7 pb-6 text-sm leading-7 text-ink-soft sm:text-base">{faq.answer}</p>
        </motion.div>
      )}
    </AnimatePresence>
  </div>
);

const Admissions = () => {
  const [openFaq, setOpenFaq] = useState(0);

  return (
    <div className="w-full">
      <section className="container-site grid items-center gap-12 py-14 lg:grid-cols-2 lg:py-20">
        <div>
          <Reveal>
            <span className="eyebrow eyebrow-gold">
              <FaStar /> Admissions Open · {SITE.session}
            </span>
            <h1 className="mt-6 font-display text-4xl font-extrabold leading-[1.08] text-brand-900 sm:text-5xl lg:text-6xl">
              Join the H.P. Bright Academy
              <span className="relative ml-3 inline-block text-brand-600">
                family.
                <svg className="absolute -bottom-2 left-0 h-3.5 w-full text-gold-300" preserveAspectRatio="none" viewBox="0 0 100 12">
                  <path d="M2 9 Q 50 1 98 8" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
                </svg>
              </span>
            </h1>
          </Reveal>
          <Reveal delay={0.15}>
            <p className="mt-7 max-w-xl text-lg leading-9 text-ink-soft">
              Every child is naturally curious. Our admissions process is simple, transparent,
              and designed to welcome your family into our learning community — without the stress.
            </p>
          </Reveal>
          <Reveal delay={0.3} className="mt-9">
            <button
              onClick={() => document.getElementById('inquiry-form')?.scrollIntoView({ behavior: 'smooth' })}
              className="btn-primary"
            >
              Start Application <FaPaperPlane className="text-xs" />
            </button>
          </Reveal>
        </div>
        <Reveal direction="left" className="relative">
          <img
            src={img('Activities/4.jpg')}
            alt="Students at H.P. Bright Academy"
            className="h-[400px] w-full rounded-[3rem] border-8 border-white object-cover shadow-lift lg:h-[480px]"
          />
          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute -bottom-6 left-6 flex items-center gap-4 rounded-2xl bg-white px-6 py-4 shadow-lift"
          >
            <span className="flex h-12 w-12 items-center justify-center rounded-full bg-gold-100 text-xl text-gold-600">
              <FaCheckCircle />
            </span>
            <div>
              <p className="font-display text-sm font-bold text-brand-900">Preschool to Class 8</p>
              <p className="text-xs text-ink-mute">Limited seats per class</p>
            </div>
          </motion.div>
        </Reveal>
      </section>

      <section className="container-site py-16 lg:py-20">
        <SectionHeading
          eyebrow="How it works"
          title="A simple"
          highlight="1-2-3 process"
          description="Enrollment designed to be as friendly as our classrooms — no confusing paperwork, just three easy steps."
        />
        <div className="relative mt-16 grid gap-10 md:grid-cols-3 md:gap-7">
          <div className="absolute left-[16%] right-[16%] top-10 hidden border-t-2 border-dashed border-brand-200 md:block" />
          {steps.map((step, i) => (
            <Reveal key={step.title} delay={i * 0.15}>
              <div className="card card-hover relative h-full p-8 pt-12 text-center">
                <span className="absolute -top-7 left-1/2 flex h-14 w-14 -translate-x-1/2 items-center justify-center rounded-full border-4 border-cream-100 bg-brand-700 font-display text-xl font-extrabold text-gold-200 shadow-soft">
                  {i + 1}
                </span>
                <span className={`mx-auto flex h-16 w-16 items-center justify-center rounded-full text-2xl ${step.iconClass}`}>
                  <step.icon />
                </span>
                <h3 className="mt-6 font-display text-xl font-bold text-brand-900">{step.title}</h3>
                <p className="mt-3 text-sm leading-7 text-ink-soft">{step.description}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section id="inquiry-form" className="container-site scroll-mt-28 py-16">
        <Reveal>
          <div className="relative mx-auto max-w-3xl overflow-hidden rounded-[2.5rem] border border-brand-100 bg-white p-8 shadow-lift sm:p-12">
            <div className="pointer-events-none absolute -right-20 -top-20 h-56 w-56 rounded-full bg-brand-100/70 blur-3xl" />
            <div className="pointer-events-none absolute -bottom-20 -left-20 h-56 w-56 rounded-full bg-gold-100 blur-3xl" />
            <div className="relative z-10">
              <div className="mb-10 text-center">
                <span className="eyebrow">Let's get started</span>
                <h2 className="mt-5 font-display text-3xl font-bold text-brand-900 sm:text-4xl">Admission Inquiry</h2>
                <p className="mt-3 text-ink-soft">Drop us a line and our friendly admissions team will reach out within 24 hours.</p>
              </div>
              <InquiryForm />
            </div>
          </div>
        </Reveal>
      </section>

      <section className="container-site pb-20 pt-8">
        <SectionHeading
          eyebrow="Good to know"
          title="Frequently asked"
          highlight="questions"
        />
        <div className="mx-auto mt-12 flex max-w-3xl flex-col gap-4">
          {FAQS.map((faq, i) => (
            <Reveal key={faq.question} delay={i * 0.08}>
              <FaqItem
                faq={faq}
                isOpen={openFaq === i}
                onToggle={() => setOpenFaq(openFaq === i ? -1 : i)}
              />
            </Reveal>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Admissions;
