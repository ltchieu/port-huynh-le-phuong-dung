import React from 'react';
import { motion } from 'motion/react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faRocket, faWandMagicSparkles, faUpRightFromSquare, faCircleCheck, faHeart } from '@fortawesome/free-solid-svg-icons';
import { StartupItem } from '../types';

interface StartupSectionProps {
  startups: StartupItem[];
}

export const StartupSection: React.FC<StartupSectionProps> = ({ startups }) => {
  return (
    <section id="startups" className="relative py-16 md:py-24">
      <div className="mx-auto max-w-[92rem] px-4 md:px-6">
        {/* Header */}
        <div className="mb-12 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <span className="inline-block rounded-full bg-[#FFF0E5] px-4 py-1 font-handwritten text-xl font-bold text-[#A05118]">
              creative entrepreneurial ventures ✦
            </span>
            <h2 className="mt-2 font-fluffy text-4xl font-extrabold text-fluffy-orange md:text-5xl lg:text-6xl">
              START UPS & INITIATIVES
            </h2>
            <p className="mt-2 font-editorial text-lg italic text-stone-600 max-w-xl mx-auto">
              Independent fashion initiatives and agency labs built from the ground up.
            </p>
          </motion.div>
        </div>

        {/* Startups Grid */}
        <div className="space-y-12">
          {startups.map((startup, idx) => {
            const isEven = idx % 2 === 0;

            const badgeBg = {
              pink: 'bg-[#FF8DA1] text-white',
              tiffany: 'bg-[#52C0B6] text-white',
              green: 'bg-[#78A587] text-white',
              orange: 'bg-[#FFA366] text-white',
            }[startup.badgeColor];

            const washiTape = {
              pink: 'washi-tape-pink',
              tiffany: 'washi-tape-tiffany',
              green: 'washi-tape-green',
              orange: 'washi-tape-orange',
            }[startup.badgeColor];

            return (
              <motion.div
                key={startup.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="relative rounded-3xl border border-stone-200 bg-white p-6 shadow-xl shadow-stone-200/50 md:p-8"
              >
                {/* Washi Tape */}
                <div className={`${washiTape} absolute -top-3 left-10 h-6 w-32 -rotate-2`}></div>

                <div className="grid grid-cols-1 gap-8 items-center lg:grid-cols-12">
                  {/* Text Column */}
                  <div className={`space-y-4 lg:col-span-7 ${isEven ? 'lg:order-1' : 'lg:order-2'}`}>
                    <div className="flex flex-wrap items-center gap-2">
                      <span className={`rounded-full px-3 py-1 font-sans-clean text-xs font-bold uppercase ${badgeBg}`}>
                        {startup.role}
                      </span>
                      <span className="font-sans-clean text-xs font-semibold text-stone-500">
                        {startup.period}
                      </span>
                    </div>

                    <h3 className="font-fluffy text-3xl font-bold text-stone-900 md:text-4xl">
                      {startup.name}
                    </h3>

                    <p className="font-editorial text-xl italic text-[#F2789F]">
                      "{startup.tagline}"
                    </p>

                    <p className="font-sans-clean text-sm leading-relaxed text-stone-600">
                      {startup.description}
                    </p>

                    {/* Highlights */}
                    <div className="space-y-2 pt-2">
                      {startup.highlights.map((h, hIdx) => (
                        <div key={hIdx} className="flex items-start gap-2">
                          <FontAwesomeIcon icon={faCircleCheck} className="mt-0.5 h-4 w-4 shrink-0 text-[#81D8D0]" />
                          <span className="font-sans-clean text-xs font-semibold text-stone-700">
                            {h}
                          </span>
                        </div>
                      ))}
                    </div>

                    {/* External Link */}
                    {startup.websiteUrl && (
                      <div className="pt-3">
                        <a
                          href={startup.websiteUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 rounded-full bg-stone-900 px-6 py-2.5 font-sans-clean text-xs font-bold text-white shadow-md transition-transform hover:scale-105"
                        >
                          Visit Venture Showcase <FontAwesomeIcon icon={faUpRightFromSquare} className="h-3.5 w-3.5" />
                        </a>
                      </div>
                    )}
                  </div>

                  {/* Image Column */}
                  <div className={`lg:col-span-5 ${isEven ? 'lg:order-2' : 'lg:order-1'}`}>
                    <div className="relative rounded-2xl overflow-hidden border-2 border-stone-100 shadow-md">
                      <img
                        src={startup.coverImage}
                        alt={startup.name}
                        referrerPolicy="no-referrer"
                        className="h-64 w-full object-cover md:h-80"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent"></div>
                      <div className="absolute bottom-3 left-3 right-3 text-white">
                        <span className="font-handwritten text-lg font-bold">
                          {startup.name} Moodboard ✨
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
