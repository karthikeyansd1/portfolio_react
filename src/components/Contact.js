import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  FaEnvelope, FaPhone, FaMapMarkerAlt, FaLinkedin, FaGlobe,
  FaCopy, FaCheck, FaPaperPlane, FaFileDownload,
} from 'react-icons/fa';
import emailjs from 'emailjs-com';

const SUBJECT_PRESETS = [
  'Full Stack Developer Role',
  'Python / Django API Architecture',
  'Vue.js 3 / Quasar Project',
  'Technical Collaboration',
];

const Contact = () => {
  const formRef = useRef();
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [status, setStatus] = useState(null);
  const [errorDetail, setErrorDetail] = useState('');
  const [copiedItem, setCopiedItem] = useState(null);

  const handleChange = (e) => setFormData((f) => ({ ...f, [e.target.name]: e.target.value }));

  const copyToClipboard = (text, label) => {
    navigator.clipboard.writeText(text);
    setCopiedItem(label);
    setTimeout(() => setCopiedItem(null), 2200);
  };

  const buildMailtoHref = () => {
    const subject = encodeURIComponent(formData.subject || 'Portfolio Inquiry');
    const body = encodeURIComponent(
      `Name: ${formData.name}\nEmail: ${formData.email}\n\n${formData.message}`
    );
    return `mailto:karthikeyancs10@gmail.com?subject=${subject}&body=${body}`;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setErrorDetail('');
    try {
      const serviceId = process.env.REACT_APP_EMAILJS_SERVICE_ID || 'service_p5karthik';
      const templateId = process.env.REACT_APP_EMAILJS_TEMPLATE_ID || 'template_c0km3i8';
      const publicKey = process.env.REACT_APP_EMAILJS_PUBLIC_KEY || 'I6pjqY--4GRoQhoqP';

      await emailjs.send(
        serviceId,
        templateId,
        {
          ...formData,
          from_name: formData.name,
          from_email: formData.email,
          reply_to: formData.email,
        },
        publicKey
      );
      setStatus('success');
      setFormData({ name: '', email: '', subject: '', message: '' });
      setTimeout(() => setStatus(null), 6000);
    } catch (err) {
      const msg = err?.text || err?.message || '';
      setErrorDetail(msg);
      setStatus('error');
    } finally {
      setIsSubmitting(false);
    }
  };

  const contactInfo = [
    {
      Icon: FaEnvelope,
      label: 'Email',
      value: 'karthikeyancs10@gmail.com',
      copyValue: 'karthikeyancs10@gmail.com',
      href: 'mailto:karthikeyancs10@gmail.com',
      color: '#ff5722',
    },
    {
      Icon: FaPhone,
      label: 'Phone',
      value: '+91 87780 76919',
      copyValue: '+918778076919',
      href: 'tel:+918778076919',
      color: '#34d399',
    },
    {
      Icon: FaMapMarkerAlt,
      label: 'Location',
      value: 'Trichy, Tamil Nadu',
      copyValue: 'Trichy, Tamil Nadu',
      href: '#contact',
      color: '#ff8a65',
    },
    {
      Icon: FaLinkedin,
      label: 'LinkedIn',
      value: 'linkedin.com/in/karthikeyanssd',
      copyValue: 'https://www.linkedin.com/in/karthikeyanssd',
      href: 'https://www.linkedin.com/in/karthikeyanssd',
      color: '#38bdf8',
    },
    {
      Icon: FaGlobe,
      label: 'Portfolio',
      value: 'portfoliosk-react.vercel.app',
      copyValue: 'https://portfoliosk-react.vercel.app/',
      href: 'https://portfoliosk-react.vercel.app/',
      color: '#e4e4e7',
    },
  ];

  const inputClass = `
    w-full bg-[#0b0b0e] border border-white/[0.09] rounded-xl px-4 py-3.5 text-xs sm:text-sm text-zinc-100 placeholder-zinc-500
    outline-none transition-all duration-300 focus:border-[#ff5722]/75 focus:bg-[#111116] focus:shadow-[0_0_24px_rgba(255,87,34,0.14)]
  `;

  return (
    <section id="contact" className="relative py-24 sm:py-32 overflow-hidden bg-[#0d0d0f]">
      <div className="section-divider mb-0" />

      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 md:px-12 pt-12">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7 }}
          className="text-center mb-12 sm:mb-14 max-w-2xl mx-auto"
        >
          <p className="mono text-[11px] text-[#ff5722] tracking-[0.24em] uppercase mb-2 font-bold inline-flex items-center gap-2">
            <span className="w-2 h-2 bg-[#ff5722] inline-block" />
            <span>06 — CONTACT</span>
          </p>
          <h2 className="font-poster uppercase text-4xl sm:text-5xl md:text-[3.8rem] tracking-tight text-white leading-[0.95]">
            LET'S BUILD SOMETHING <span className="text-[#ff5722]">EXCEPTIONAL</span>
          </h2>
          <p className="text-zinc-400 text-xs sm:text-sm mt-3">
            Reach out directly regarding Full Stack Developer opportunities or technical collaborations.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-[370px_1fr] gap-8 lg:gap-12 items-start">
          <div className="space-y-3">
            {contactInfo.map((item, idx) => {
              const Icon = item.Icon;
              const isCopied = copiedItem === item.label;

              return (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, x: -16 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.05, duration: 0.45 }}
                  whileHover={{ x: 4 }}
                  className="p-4 rounded-2xl atelier-card atelier-card-hover flex items-center justify-between group"
                >
                  <a
                    href={item.href}
                    target={item.href.startsWith('http') ? '_blank' : '_self'}
                    rel="noopener noreferrer"
                    className="flex items-center gap-3.5 min-w-0 flex-1 cursor-pointer"
                  >
                    <div
                      className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 border border-white/[0.08]"
                      style={{ background: `${item.color}18` }}
                    >
                      <Icon style={{ color: item.color, fontSize: 15 }} />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="mono text-[10px] text-zinc-400 uppercase tracking-wider font-semibold">
                        {item.label}
                      </p>
                      <p className="text-white text-xs sm:text-sm font-medium truncate group-hover:text-[#ff784e] transition-colors">
                        {item.value}
                      </p>
                    </div>
                  </a>

                  {item.copyValue && (
                    <button
                      type="button"
                      onClick={() => copyToClipboard(item.copyValue, item.label)}
                      data-cursor="button"
                      data-cursor-text={isCopied ? 'COPIED' : 'COPY'}
                      title="Copy to clipboard"
                      className="p-2 rounded-lg text-zinc-400 hover:text-white hover:bg-white/[0.06] transition-colors ml-2 cursor-pointer"
                    >
                      {isCopied ? (
                        <FaCheck size={12} className="text-emerald-400" />
                      ) : (
                        <FaCopy size={12} />
                      )}
                    </button>
                  )}
                </motion.div>
              );
            })}

            <div className="p-5 rounded-2xl bg-gradient-to-br from-[#ff5722]/15 via-[#141418] to-[#0d0d0f] border border-[#ff5722]/35">
              <div className="flex items-center justify-between mb-2">
                <span className="mono text-[10px] text-[#ff784e] uppercase font-bold tracking-wider">
                  Resume
                </span>
                <span className="mono text-[10px] text-emerald-400 font-semibold">PDF</span>
              </div>
              <p className="text-zinc-200 text-xs leading-relaxed mb-4">
                Download my curriculum vitae covering experience at InfiniTechX Technologies Pvt Ltd, projects, education, and technical skills.
              </p>
              <a
                href="/resume.pdf"
                download="Karthikeyan_S_Resume.pdf"
                data-cursor="button"
                data-cursor-text="PDF"
                className="w-full flex items-center justify-center gap-2 py-3 rounded-xl font-bold text-xs text-white bg-[#ff5722] hover:bg-[#ff6d3d] transition-all shadow-lg cursor-pointer"
              >
                <FaFileDownload size={12} />
                <span>Download Resume (PDF)</span>
              </a>
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.7 }}
            className="p-6 sm:p-8 rounded-3xl atelier-card relative overflow-hidden"
          >
            <div
              className="absolute top-0 left-0 right-0 h-[3px]"
              style={{ background: 'linear-gradient(90deg, #ff5722, #ff8a65, transparent)' }}
            />

            <h3 className="font-display text-xl sm:text-2xl font-extrabold text-white mb-1 tracking-tight">
              Send a Direct Inquiry
            </h3>
            <p className="text-zinc-400 text-xs sm:text-sm mb-5">
              Select a topic or enter your message below.
            </p>

            <div className="flex flex-wrap gap-1.5 mb-5">
              {SUBJECT_PRESETS.map((preset) => (
                <button
                  key={preset}
                  type="button"
                  onClick={() => setFormData((f) => ({ ...f, subject: preset }))}
                  className={`mono text-[10px] px-2.5 py-1 rounded-lg border transition-all cursor-pointer ${
                    formData.subject === preset
                      ? 'bg-[#ff5722] text-white border-[#ff5722] font-bold'
                      : 'bg-white/[0.03] text-zinc-300 border-white/[0.08] hover:border-[#ff5722]/45'
                  }`}
                >
                  + {preset}
                </button>
              ))}
            </div>

            <form ref={formRef} onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block mono text-[11px] text-zinc-400 mb-1.5 font-medium">
                    Your Name *
                  </label>
                  <input
                    type="text"
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Your name"
                    className={inputClass}
                  />
                </div>

                <div>
                  <label className="block mono text-[11px] text-zinc-400 mb-1.5 font-medium">
                    Your Email *
                  </label>
                  <input
                    type="email"
                    name="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="you@domain.com"
                    className={inputClass}
                  />
                </div>
              </div>

              <div>
                <label className="block mono text-[11px] text-zinc-400 mb-1.5 font-medium">
                  Subject *
                </label>
                <input
                  type="text"
                  name="subject"
                  required
                  value={formData.subject}
                  onChange={handleChange}
                  placeholder="Subject"
                  className={inputClass}
                />
              </div>

              <div>
                <label className="block mono text-[11px] text-zinc-400 mb-1.5 font-medium">
                  Message *
                </label>
                <textarea
                  name="message"
                  required
                  rows={5}
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Write your message..."
                  className={`${inputClass} resize-none`}
                />
              </div>

              <AnimatePresence>
                {status === 'success' && (
                  <motion.div
                    initial={{ opacity: 0, y: -8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="p-3.5 rounded-xl bg-emerald-950/60 border border-emerald-500/40 text-emerald-300 text-xs flex items-center gap-2"
                  >
                    <FaCheck className="text-emerald-400" />
                    <span>Message dispatched successfully! I will respond shortly.</span>
                  </motion.div>
                )}

                {status === 'error' && (
                  <motion.div
                    initial={{ opacity: 0, y: -8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="p-3.5 rounded-xl bg-rose-950/60 border border-rose-500/40 text-rose-200 text-xs flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                  >
                    <div>
                      <p className="font-semibold">
                        Unable to send via form service. You can still send directly via email app:
                      </p>
                      {errorDetail && (
                        <p className="mono text-[10px] text-rose-300/80 mt-0.5">{errorDetail}</p>
                      )}
                    </div>
                    <a
                      href={buildMailtoHref()}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#ff5722] hover:bg-[#ff6d3d] text-white mono text-[10px] font-bold uppercase whitespace-nowrap self-start sm:self-center"
                    >
                      <FaEnvelope size={10} />
                      <span>Open Email App</span>
                    </a>
                  </motion.div>
                )}
              </AnimatePresence>

              <motion.button
                type="submit"
                disabled={isSubmitting}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                data-cursor="button"
                data-cursor-text="SEND"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-3.5 rounded-xl font-bold text-xs sm:text-sm text-white bg-[#ff5722] hover:bg-[#ff6d3d] shadow-lg shadow-[#ff5722]/25 transition-all cursor-pointer disabled:opacity-60"
              >
                {isSubmitting ? (
                  <span>Transmitting...</span>
                ) : (
                  <>
                    <span>Send Message</span>
                    <FaPaperPlane size={11} />
                  </>
                )}
              </motion.button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
