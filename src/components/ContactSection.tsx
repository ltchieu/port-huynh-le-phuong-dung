import React, { useState } from 'react';
import { motion } from 'motion/react';
import confetti from 'canvas-confetti';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faPaperPlane, faWandMagicSparkles, faHeart, faEnvelope, faLocationDot, faVideo } from '@fortawesome/free-solid-svg-icons';
import { faInstagram, faLinkedin } from '@fortawesome/free-brands-svg-icons';
import { PortfolioData } from '../types';
import { CornerSticker } from './common/CuteStickers';

interface ContactSectionProps {
  data: PortfolioData['contact'];
}

export const ContactSection: React.FC<ContactSectionProps> = ({ data }) => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;

    // Trigger Sparkle Confetti Explosion! ✨
    confetti({
      particleCount: 80,
      spread: 70,
      origin: { y: 0.6 },
      colors: ['#FF8DA1', '#81D8D0', '#94B49F', '#FFB380'],
    });

    setSubmitted(true);
  };

  return (
    <section id="contact" className="relative py-16 md:py-24">
      {/* Background Decor */}
      <div className="pointer-events-none absolute inset-0 bg-paper-texture opacity-80"></div>

      <div className="relative mx-auto max-w-[92rem] px-4 md:px-6">
        {/* Title Matching Image 1 "and that's a wrap." */}
        <div className="mb-12 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="font-editorial text-5xl font-black italic text-stone-900 sm:text-6xl lg:text-7xl">
              {data.heading}
            </h2>
            <span className="inline-block mt-2 font-handwritten text-2xl font-bold text-[#F2789F]">
              thank you for stoping by! 🌸
            </span>
          </motion.div>
        </div>

        {/* Letter Envelope Layout (Image 1 Bottom Right) */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left Envelope Note */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative rounded-3xl border-2 border-dashed border-[#FF8DA1]/50 bg-white p-6 shadow-xl lg:col-span-6 md:p-8"
          >
            {/* Corner Sticker: Planet Pastel */}
            <CornerSticker type="planet_pastel" position="top-right" size={72} rotation={14} />

            {/* Pink Washi Tape */}
            <div className="washi-tape-pink absolute -top-3 left-8 h-6 w-32 -rotate-1"></div>

            <h3 className="font-editorial text-2xl font-bold text-stone-900">
              {data.noteTitle}
            </h3>

            <p className="mt-3 font-editorial text-base leading-relaxed text-stone-700 italic">
              "{data.noteBody}"
            </p>

            <div className="mt-6 space-y-3 pt-4 border-t border-stone-100">
              <div className="flex items-center gap-2 font-sans-clean text-sm font-semibold text-stone-800">
                <FontAwesomeIcon icon={faEnvelope} className="h-4 w-4 text-[#F2789F]" />
                <a href={`mailto:${data.email}`} className="hover:underline text-[#F2789F]">
                  {data.email}
                </a>
              </div>

              <div className="flex items-center gap-2 font-sans-clean text-sm text-stone-600">
                <FontAwesomeIcon icon={faLocationDot} className="h-4 w-4 text-[#81D8D0]" />
                <span>{data.location}</span>
              </div>
            </div>

            {/* Social Links */}
            <div className="mt-6 pt-4 border-t border-stone-100">
              <p className="mb-3 font-sans-clean text-xs font-bold uppercase tracking-wider text-stone-400">
                Social Media & Portfolios
              </p>
              <div className="flex flex-wrap gap-2">
                {data.socials.map((soc, idx) => (
                  <a
                    key={idx}
                    href={soc.url}
                    className="flex items-center gap-1.5 rounded-full border border-stone-200 bg-stone-50 px-3.5 py-1.5 font-sans-clean text-xs font-semibold text-stone-700 transition-all hover:bg-[#FFE3E8] hover:text-[#F2789F] hover:border-[#FF8DA1]"
                  >
                    <FontAwesomeIcon icon={faWandMagicSparkles} className="h-3 w-3 text-[#F2789F]" />
                    <span>{soc.platform}</span>
                  </a>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Right Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative rounded-3xl border border-stone-200 bg-white/90 p-6 shadow-xl backdrop-blur-md lg:col-span-6 md:p-8"
          >
            {/* Tiffany Washi Tape */}
            <div className="washi-tape-tiffany absolute -top-3 right-8 h-6 w-28 rotate-2"></div>

            {submitted ? (
              <div className="flex flex-col items-center justify-center py-12 text-center">
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[#FFE3E8] text-[#F2789F]">
                  <FontAwesomeIcon icon={faHeart} className="h-8 w-8 animate-bounce" />
                </div>
                <h3 className="mt-4 font-fluffy text-2xl font-bold text-[#F2789F]">
                  Sparkle Sent! ✨
                </h3>
                <p className="mt-2 font-sans-clean text-sm text-stone-600">
                  Thank you for reaching out! I'll get back to you within 24 hours.
                </p>
                <button
                  onClick={() => {
                    setSubmitted(false);
                    setFormData({ name: '', email: '', message: '' });
                  }}
                  className="mt-6 rounded-full bg-stone-900 px-6 py-2 font-sans-clean text-xs font-bold text-white shadow-md hover:bg-stone-800"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <h3 className="font-editorial text-2xl font-bold text-stone-900">
                  Send a Message ✨
                </h3>

                <div>
                  <label className="block font-sans-clean text-xs font-bold uppercase text-stone-600 mb-1">
                    Your Name
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Chloe (Maison Atelier)"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full rounded-2xl border border-stone-200 bg-stone-50 px-4 py-2.5 font-sans-clean text-sm text-stone-800 focus:border-[#FF8DA1] focus:bg-white focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block font-sans-clean text-xs font-bold uppercase text-stone-600 mb-1">
                    Your Email
                  </label>
                  <input
                    type="email"
                    required
                    placeholder="e.g. chloe@fashionbrand.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full rounded-2xl border border-stone-200 bg-stone-50 px-4 py-2.5 font-sans-clean text-sm text-stone-800 focus:border-[#FF8DA1] focus:bg-white focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block font-sans-clean text-xs font-bold uppercase text-stone-600 mb-1">
                    Project Details / Message
                  </label>
                  <textarea
                    rows={4}
                    required
                    placeholder="Tell me about your fashion campaign, video shoot, or brand inquiry..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full rounded-2xl border border-stone-200 bg-stone-50 px-4 py-2.5 font-sans-clean text-sm text-stone-800 focus:border-[#FF8DA1] focus:bg-white focus:outline-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full flex items-center justify-center gap-2 rounded-2xl bg-[#FF8DA1] py-3.5 font-sans-clean text-sm font-bold text-white shadow-lg shadow-pink-200 transition-transform hover:scale-[1.02] active:scale-[0.98]"
                >
                  <FontAwesomeIcon icon={faPaperPlane} className="h-4 w-4" />
                  Send Message & Sparkle Blast ✨
                </button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
};
