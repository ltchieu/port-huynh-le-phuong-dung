import React from 'react';
import { motion } from 'motion/react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faWandMagicSparkles, faHeart, faGraduationCap, faCode, faCompass, faCircleCheck } from '@fortawesome/free-solid-svg-icons';
import { PortfolioData } from '../types';
import { CornerSticker } from './common/CuteStickers';

interface AboutSectionProps {
  data: PortfolioData['about'];
}

export const AboutSection: React.FC<AboutSectionProps> = ({ data }) => {
  return (
    <section id="about" className="relative py-16 md:py-24">
      {/* Background Decor */}
      <div className="pointer-events-none absolute inset-0 bg-paper-texture opacity-80"></div>

      <div className="relative mx-auto max-w-[92rem] px-4 md:px-6">
        {/* Section Title Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-12 text-center"
        >
          {/* Handwritten Sub-quote */}
          <span className="inline-block rounded-full bg-[#FFE3E8] px-4 py-1 font-handwritten text-xl font-bold text-[#F2789F] -rotate-1">
            {data.handwrittenQuote}
          </span>

          <h2 className="mt-3 font-editorial text-4xl font-bold italic text-stone-900 md:text-5xl lg:text-6xl">
            {data.heading}
          </h2>

          <p className="mt-2 font-sans-clean text-sm font-semibold uppercase tracking-widest text-[#52C0B6]">
            {data.subheading}
          </p>
        </motion.div>

        {/* 2-Column Split: Left = Bio / Self-Intro | Right = Education & Skills */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 items-start">
          {/* Left Column: Self Introduction (Giới thiệu bản thân) */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="space-y-6 lg:col-span-6"
          >
            {/* Bio Card */}
            <div className="relative rounded-3xl border border-stone-200 bg-white/95 p-6 shadow-xl shadow-stone-200/50 backdrop-blur-sm md:p-8">
              {/* Corner Sticker: Duck with Glasses */}
              <CornerSticker type="duck_glasses" position="top-right" size={70} rotation={12} />

              {/* Tiffany Washi Tape */}
              <div className="washi-tape-tiffany absolute -top-3 left-8 h-6 w-32 -rotate-2"></div>

              <div className="flex items-center gap-2 mb-4">
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#FFE3E8] text-[#F2789F]">
                  <FontAwesomeIcon icon={faWandMagicSparkles} className="h-4 w-4" />
                </span>
                <h3 className="font-editorial text-2xl font-bold text-stone-900 md:text-3xl">
                  A Little Bit About Me
                </h3>
              </div>

              <div className="space-y-4 font-editorial text-base leading-relaxed text-stone-700 md:text-lg">
                {data.bioParagraphs.map((para, idx) => (
                  <p key={idx}>{para}</p>
                ))}
              </div>

              {/* Quote Stamp */}
              <div className="mt-6 flex items-center gap-3 rounded-2xl bg-[#FFF0E5] p-4 text-[#A05118]">
                <FontAwesomeIcon icon={faCompass} className="h-6 w-6 shrink-0" />
                <p className="font-handwritten text-xl font-bold">
                  "Communicating clearly, holding value beyond the moment it is seen."
                </p>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Education & Skills (Học vấn & Skills - Exact content from provided images) */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="space-y-6 lg:col-span-6"
          >
            {/* 1. Education Section (Image 1 Content) */}
            <div className="relative rounded-3xl border border-stone-200 bg-white/95 p-6 shadow-xl shadow-stone-200/50 backdrop-blur-sm md:p-8">
              {/* Corner Sticker: Sailor Duck */}
              <CornerSticker type="duck_sailor" position="top-right" size={72} rotation={10} />

              {/* Pink Washi Tape */}
              <div className="washi-tape-pink absolute -top-3 right-8 h-6 w-28 rotate-1"></div>

              <div className="flex items-center gap-2 mb-3">
                <FontAwesomeIcon icon={faGraduationCap} className="h-5 w-5 text-[#F2789F]" />
                <h3 className="font-editorial text-xs font-bold uppercase tracking-widest text-stone-500">
                  EDUCATION
                </h3>
              </div>

              <div className="pl-1">
                <h4 className="font-editorial text-3xl font-bold text-stone-900">
                  RMIT
                </h4>
                <ul className="mt-2 space-y-1.5 font-editorial text-base text-stone-700">
                  <li className="flex items-start gap-2">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#FF8DA1]"></span>
                    <span>Bachelor of Professional Communication (Advertising major)</span>
                  </li>
                </ul>
              </div>
            </div>

            {/* 2. Skills Section (Image 2 Content - Split Columns: HARD/SOFT SKILLS & SOFTWARE SKILLS) */}
            <div className="relative rounded-3xl border border-stone-200 bg-white/95 p-6 shadow-xl shadow-stone-200/50 backdrop-blur-sm md:p-8">
              {/* Corner Sticker: Frogs Boba */}
              <CornerSticker type="frogs_boba" position="top-right" size={78} rotation={-8} />

              {/* Green Washi Tape */}
              <div className="washi-tape-green absolute -top-3 left-10 h-6 w-32 -rotate-1"></div>

              <div className="grid grid-cols-1 gap-6 sm:grid-cols-12">
                {/* Column 1: HARD/SOFT SKILLS */}
                <div className="sm:col-span-7">
                  <h3 className="font-editorial text-xs font-bold uppercase tracking-widest text-stone-500 mb-3">
                    HARD/SOFT SKILLS
                  </h3>
                  <ul className="space-y-2 font-editorial text-sm md:text-base text-stone-800">
                    {(data.hardSoftSkills || [
                      "Strategic Planning",
                      "Project Management",
                      "Persuasive Communication",
                      "Academic Writing and Research",
                      "Critical Thinking",
                      "Time Management",
                      "Social Media Content Creation",
                      "Advertising Campaign Management",
                      "Photography",
                      "Adaptability to Various Working Styles"
                    ]).map((skill, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#52C0B6]"></span>
                        <span className="leading-tight">{skill}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Column 2: SOFTWARE SKILLS */}
                <div className="sm:col-span-5 border-t sm:border-t-0 sm:border-l border-stone-200 pt-5 sm:pt-0 sm:pl-6">
                  <h3 className="font-editorial text-xs font-bold uppercase tracking-widest text-stone-500 mb-3">
                    SOFTWARE SKILLS
                  </h3>
                  <ul className="space-y-2 font-editorial text-sm md:text-base text-stone-800">
                    {(data.softwareSkills || [
                      "Adobe Lightroom",
                      "Adobe Illustrator",
                      "Adobe Indesign",
                      "Microsoft",
                      "Canva",
                      "Procreate"
                    ]).map((software, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#FF8DA1]"></span>
                        <span className="leading-tight">{software}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            {/* Interactive Pill Category Badges */}
            <div className="rounded-2xl border border-stone-200 bg-[#FFF0E5]/60 p-4">
              <p className="font-sans-clean text-xs font-bold uppercase text-[#A05118] mb-2">
                Core Domains & Capabilities ✦
              </p>
              <div className="flex flex-wrap gap-1.5">
                {data.skills.flatMap(s => s.items).slice(0, 8).map((badge, bIdx) => (
                  <span
                    key={bIdx}
                    className="rounded-full bg-white px-3 py-1 font-sans-clean text-xs font-semibold text-stone-700 shadow-sm"
                  >
                    #{badge}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

