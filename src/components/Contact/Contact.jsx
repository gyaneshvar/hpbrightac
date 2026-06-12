import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { FaEnvelope, FaExternalLinkAlt, FaMapMarkerAlt, FaPaperPlane, FaPhoneAlt } from 'react-icons/fa';
import { SITE } from '../../data/site';
import Reveal from '../shared/Reveal';

const contactCards = [
  {
    icon: FaPhoneAlt,
    title: 'Call Us',
    line1: SITE.hours,
    link: { href: SITE.phoneHref, label: SITE.phone },
    iconClass: 'bg-brand-100 text-brand-700',
  },
  {
    icon: FaEnvelope,
    title: 'Email Us',
    line1: "We'll respond within 24 hours.",
    link: { href: `mailto:${SITE.email}`, label: SITE.email },
    iconClass: 'bg-gold-100 text-gold-600',
  },
  {
    icon: FaMapMarkerAlt,
    title: 'Visit Us',
    line1: SITE.addressLine1,
    link: { href: SITE.mapsLink, label: SITE.addressLine2, external: true },
    iconClass: 'bg-berry-500/10 text-berry-600',
  },
];

const subjects = ['Admission Inquiry', 'Academic Information', 'Facilities', 'Other'];

const Contact = () => {
  const [formData, setFormData] = useState({ name: '', email: '', phone: '', subject: '', message: '' });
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
    if (!formData.name.trim()) newErrors.name = 'Name is required';
    if (!formData.email.trim()) newErrors.email = 'Email is required';
    else if (!/\S+@\S+\.\S+/.test(formData.email)) newErrors.email = 'Email is invalid';
    if (!formData.phone.trim()) newErrors.phone = 'Phone number is required';
    if (!formData.subject) newErrors.subject = 'Subject is required';
    if (!formData.message.trim()) newErrors.message = 'Message is required';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);
    setResult({ message: '', success: null });

    const payload = new FormData(e.target);
    payload.append('access_key', SITE.web3formsKey);

    try {
      const response = await fetch('https://api.web3forms.com/submit', { method: 'POST', body: payload });
      const data = await response.json();
      if (data.success) {
        setResult({ message: 'Thank you! Your message has been sent successfully. We will get back to you within 24 hours.', success: true });
        setFormData({ name: '', email: '', phone: '', subject: '', message: '' });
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
    <div className="w-full">
      <section className="container-site py-14 text-center lg:py-20">
        <Reveal>
          <span className="eyebrow">We'd love to hear from you</span>
          <h1 className="mt-6 font-display text-4xl font-extrabold leading-[1.08] text-brand-900 sm:text-5xl lg:text-6xl">
            Let's
            <span className="relative ml-3 inline-block text-brand-600">
              connect.
              <svg className="absolute -bottom-2 left-0 h-3.5 w-full text-gold-300" preserveAspectRatio="none" viewBox="0 0 100 12">
                <path d="M2 9 Q 50 1 98 8" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
              </svg>
            </span>
          </h1>
          <p className="mx-auto mt-7 max-w-2xl text-lg leading-9 text-ink-soft">
            Questions about admissions, programs, or campus life? We're here to help you every
            step of the way.
          </p>
        </Reveal>
      </section>

      <section className="container-site grid gap-6 pb-16 md:grid-cols-3">
        {contactCards.map((card, i) => (
          <Reveal key={card.title} delay={i * 0.12}>
            <div className="card card-hover group h-full p-8">
              <span className={`flex h-14 w-14 items-center justify-center rounded-2xl text-xl transition-transform duration-500 group-hover:scale-110 group-hover:-rotate-6 ${card.iconClass}`}>
                <card.icon />
              </span>
              <h3 className="mt-6 font-display text-xl font-bold text-brand-900">{card.title}</h3>
              <p className="mt-2 text-sm text-ink-soft">{card.line1}</p>
              <a
                href={card.link.href}
                {...(card.link.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                className="mt-3 inline-block font-display text-sm font-bold text-brand-700 underline-offset-4 hover:underline"
              >
                {card.link.label}
              </a>
            </div>
          </Reveal>
        ))}
      </section>

      <section className="container-site grid gap-8 pb-24 lg:grid-cols-2">
        <Reveal>
          <div className="card h-full p-8 sm:p-10">
            <span className="eyebrow eyebrow-gold">Send a message</span>
            <h2 className="mt-5 font-display text-3xl font-bold text-brand-900">Get in Touch</h2>
            <form onSubmit={handleSubmit} className="mt-8 space-y-6">
              <div className="grid gap-6 md:grid-cols-2">
                <div>
                  <label className="mb-2 block font-display text-sm font-semibold text-brand-900">Full Name *</label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Your name"
                    className={`input-field ${errors.name ? 'input-error' : ''}`}
                  />
                  {errors.name && <p className="mt-1.5 text-xs font-semibold text-berry-600">{errors.name}</p>}
                </div>
                <div>
                  <label className="mb-2 block font-display text-sm font-semibold text-brand-900">Email Address *</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="Your email"
                    className={`input-field ${errors.email ? 'input-error' : ''}`}
                  />
                  {errors.email && <p className="mt-1.5 text-xs font-semibold text-berry-600">{errors.email}</p>}
                </div>
              </div>
              <div className="grid gap-6 md:grid-cols-2">
                <div>
                  <label className="mb-2 block font-display text-sm font-semibold text-brand-900">Phone Number *</label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="Your phone number"
                    className={`input-field ${errors.phone ? 'input-error' : ''}`}
                  />
                  {errors.phone && <p className="mt-1.5 text-xs font-semibold text-berry-600">{errors.phone}</p>}
                </div>
                <div>
                  <label className="mb-2 block font-display text-sm font-semibold text-brand-900">Subject *</label>
                  <select
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    className={`input-field cursor-pointer appearance-none ${errors.subject ? 'input-error' : ''}`}
                  >
                    <option value="">Select a subject</option>
                    {subjects.map((s) => <option key={s} value={s}>{s}</option>)}
                  </select>
                  {errors.subject && <p className="mt-1.5 text-xs font-semibold text-berry-600">{errors.subject}</p>}
                </div>
              </div>
              <div>
                <label className="mb-2 block font-display text-sm font-semibold text-brand-900">Message *</label>
                <textarea
                  name="message"
                  rows={4}
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="How can we help you?"
                  className={`input-field resize-none ${errors.message ? 'input-error' : ''}`}
                />
                {errors.message && <p className="mt-1.5 text-xs font-semibold text-berry-600">{errors.message}</p>}
              </div>

              <motion.button
                type="submit"
                disabled={isSubmitting}
                whileTap={{ scale: 0.97 }}
                className="btn-primary w-full !py-4 text-base disabled:cursor-not-allowed disabled:opacity-60"
              >
                {isSubmitting ? 'Sending...' : 'Send Message'}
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
          </div>
        </Reveal>

        <Reveal delay={0.15}>
          <div className="card flex h-full min-h-[480px] flex-col overflow-hidden">
            <div className="relative flex-1">
              <iframe
                title="H.P. Bright Academy Location"
                src={SITE.mapsEmbed}
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="absolute inset-0 h-full w-full"
              />
            </div>
            <div className="flex items-center justify-between gap-4 p-6">
              <div>
                <p className="font-display text-sm font-bold text-brand-900">{SITE.name}</p>
                <p className="mt-0.5 text-xs text-ink-mute">{SITE.addressLine1}, {SITE.addressLine2}</p>
              </div>
              <a
                href={SITE.mapsLink}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-outline shrink-0 !px-5 !py-2.5 text-xs"
              >
                Directions <FaExternalLinkAlt className="text-[10px]" />
              </a>
            </div>
          </div>
        </Reveal>
      </section>
    </div>
  );
};

export default Contact;
