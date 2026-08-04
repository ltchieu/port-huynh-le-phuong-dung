import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faWandMagicSparkles,
  faHeart,
  faGraduationCap,
  faCode,
  faCompass,
  faCircleCheck,
  faPalette,
  faCamera,
  faPenNib,
  faLayerGroup,
  faFilm,
  faSliders,
  faAward,
  faCertificate,
  faExpand,
  faXmark,
  faChartLine,
  faShareNodes,
  faBullhorn,
  faEnvelope,
  faFileLines,
  faCloud,
  faChevronDown,
  faChevronUp
} from '@fortawesome/free-solid-svg-icons';
import { faFigma, faMicrosoft } from '@fortawesome/free-brands-svg-icons';
import { PortfolioData } from '../types';
import { CornerSticker } from './common/CuteStickers';

interface AboutSectionProps {
  data: PortfolioData['about'];
}

// Helper to map software skill names to SVG logos in public/logo
const getSoftwareLogo = (name: string): string | null => {
  const lower = name.toLowerCase();
  if (lower.includes('creative cloud')) return '/logo/adobe-creative-cloud-cc.svg';
  if (lower.includes('photoshop')) return '/logo/adobe-photoshop-2.svg';
  if (lower.includes('premiere')) return '/logo/adobe-premiere-pro-cc-1430-vector-svg-.svg';
  if (lower.includes('illustrator')) return '/logo/adobe-illustrator-cc-3.svg';
  if (lower.includes('indesign')) return '/logo/adobe-indesign-cc-icon.svg';
  if (lower.includes('lightroom')) return '/logo/lightroom-cc.svg';
  if (lower.includes('analytics') || lower.includes('google')) return '/logo/google-analytics-4.svg';
  if (lower.includes('hubspot')) return '/logo/hubspot-1.svg';
  if (lower.includes('mailchimp')) return '/logo/mailchimp-freddie-icon.svg';
  if (lower.includes('meta')) return '/logo/meta-3.svg';
  if (lower.includes('capcut')) return '/logo/capcut-3.svg';
  if (lower.includes('notion')) return '/logo/notion-2.svg';
  if (lower.includes('microsoft')) return '/logo/microsoft-5.svg';
  if (lower.includes('canva')) return '/logo/canva-1.svg';
  if (lower.includes('procreate')) return '/logo/procreate.svg';
  return null;
};

// Fallback helper to map software skill names to FontAwesome icons
const getSoftwareIcon = (name: string) => {
  const lower = name.toLowerCase();
  if (lower.includes('lightroom')) return { icon: faCamera, color: 'text-amber-600 bg-amber-50 border-amber-200' };
  if (lower.includes('illustrator')) return { icon: faPalette, color: 'text-orange-600 bg-orange-50 border-orange-200' };
  if (lower.includes('indesign')) return { icon: faLayerGroup, color: 'text-rose-600 bg-rose-50 border-rose-200' };
  if (lower.includes('photoshop')) return { icon: faWandMagicSparkles, color: 'text-sky-600 bg-sky-50 border-sky-200' };
  if (lower.includes('premiere')) return { icon: faFilm, color: 'text-purple-600 bg-purple-50 border-purple-200' };
  if (lower.includes('figma')) return { icon: faFigma, color: 'text-pink-600 bg-pink-50 border-pink-200' };
  if (lower.includes('canva')) return { icon: faPalette, color: 'text-teal-600 bg-teal-50 border-teal-200' };
  if (lower.includes('procreate')) return { icon: faPenNib, color: 'text-indigo-600 bg-indigo-50 border-indigo-200' };
  if (lower.includes('capcut')) return { icon: faFilm, color: 'text-stone-800 bg-stone-100 border-stone-300' };
  if (lower.includes('microsoft')) return { icon: faMicrosoft, color: 'text-blue-600 bg-blue-50 border-blue-200' };
  if (lower.includes('meta')) return { icon: faShareNodes, color: 'text-blue-600 bg-blue-50 border-blue-200' };
  if (lower.includes('analytics')) return { icon: faChartLine, color: 'text-[#52C0B6] bg-[#E6F4F1] border-[#52C0B6]/30' };
  if (lower.includes('hubspot')) return { icon: faBullhorn, color: 'text-amber-700 bg-amber-50 border-amber-200' };
  if (lower.includes('mailchimp')) return { icon: faEnvelope, color: 'text-[#F2789F] bg-[#FFE3E8] border-[#F2789F]/30' };
  if (lower.includes('notion')) return { icon: faFileLines, color: 'text-stone-700 bg-stone-100 border-stone-300' };
  if (lower.includes('creative cloud')) return { icon: faCloud, color: 'text-red-600 bg-red-50 border-red-200' };
  return { icon: faSliders, color: 'text-pink-600 bg-pink-50 border-pink-200' };
};

export const AboutSection: React.FC<AboutSectionProps> = ({ data }) => {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [showAllSoftware, setShowAllSoftware] = useState(false);

  const INITIAL_SOFTWARE_LIMIT = 5;

  const softwareSkillsList = data.softwareSkills && data.softwareSkills.length > 0 ? data.softwareSkills : [
    "Adobe Lightroom",
    "Adobe Illustrator",
    "Adobe Indesign",
    "Microsoft",
    "Canva",
    "Procreate"
  ];

  return (
    <section id="about" className="relative py-16 md:py-24">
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

          <h2 className="mt-3 font-fluffy text-4xl font-extrabold text-fluffy-pink md:text-5xl lg:text-6xl">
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

              <div className="space-y-4 font-editorial text-base leading-relaxed text-stone-700 md:text-lg [&_strong]:font-bold [&_strong]:text-stone-900">
                {data.bioParagraphs.map((para, idx) => (
                  <p key={idx} dangerouslySetInnerHTML={{ __html: para }} />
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

            {/* 2. Certifications Section */}
            {data.certificates && data.certificates.length > 0 && (
              <div className="relative rounded-3xl border border-stone-200 bg-white/95 p-6 shadow-xl shadow-stone-200/50 backdrop-blur-sm md:p-8">
                {/* Tiffany Washi Tape */}
                <div className="washi-tape-tiffany absolute -top-3 left-8 h-6 w-32 -rotate-1"></div>

                <div className="flex items-center gap-2 mb-4">
                  <FontAwesomeIcon icon={faAward} className="h-5 w-5 text-[#52C0B6]" />
                  <h3 className="font-editorial text-xs font-bold uppercase tracking-widest text-stone-500">
                    CERTIFICATIONS & QUALIFICATIONS
                  </h3>
                </div>

                <div className="space-y-4">
                  {data.certificates.map((cert, cIdx) => (
                    <div
                      key={cIdx}
                      className="group relative flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 p-4 rounded-2xl bg-stone-50/90 border border-stone-200/80 transition-all hover:border-[#52C0B6]/50 hover:bg-white hover:shadow-md"
                    >
                      <div className="flex items-center gap-3">
                        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#E6F4F1] text-[#52C0B6] shadow-xs">
                          <FontAwesomeIcon icon={faCertificate} className="h-6 w-6" />
                        </div>
                        <div>
                          <h4 className="font-editorial text-lg font-bold text-stone-900 md:text-xl group-hover:text-[#52C0B6] transition-colors">
                            {cert.title}
                          </h4>
                          {cert.issuer && (
                            <p className="font-sans-clean text-xs font-semibold text-stone-500">
                              Issued by {cert.issuer}
                            </p>
                          )}
                        </div>
                      </div>

                      {cert.image && (
                        <div
                          onClick={() => setSelectedImage(cert.image)}
                          className="relative aspect-[4/3] w-full sm:w-32 shrink-0 cursor-pointer overflow-hidden rounded-xl border-2 border-white shadow-md transition-transform duration-300 hover:scale-105 group-hover:shadow-lg"
                          title="Click to expand Certificate"
                        >
                          <img
                            src={cert.image}
                            alt={cert.title}
                            className="h-full w-full object-cover"
                          />
                          <div className="absolute inset-0 flex items-center justify-center bg-stone-900/40 opacity-0 transition-opacity duration-300 hover:opacity-100">
                            <span className="flex items-center gap-1 rounded-full bg-white/90 px-2.5 py-1 text-xs font-bold text-stone-900 shadow-sm">
                              <FontAwesomeIcon icon={faExpand} className="h-3 w-3" /> View
                            </span>
                          </div>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}
          </motion.div>

          {/* Right Column: Education, Certifications & Skills */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="space-y-6 lg:col-span-6"
          >
            {/* 1. Education Section */}
            <div className="relative rounded-3xl border border-stone-200 bg-white/95 p-6 shadow-xl shadow-stone-200/50 backdrop-blur-sm md:p-8">
              {/* Corner Sticker: Sailor Duck */}
              <CornerSticker type="duck_sailor" position="top-right" size={72} rotation={10} />

              {/* Pink Washi Tape */}
              <div className="washi-tape-pink absolute -top-3 right-8 h-6 w-28 rotate-1"></div>

              <div className="flex items-center gap-2 mb-4">
                <FontAwesomeIcon icon={faGraduationCap} className="h-5 w-5 text-[#F2789F]" />
                <h3 className="font-editorial text-xs font-bold uppercase tracking-widest text-stone-500">
                  EDUCATION
                </h3>
              </div>

              <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 p-3 rounded-2xl bg-stone-50/80 border border-stone-100">
                <div>
                  <div className="flex items-center gap-2">
                    <h4 className="font-editorial text-2xl font-bold text-stone-900 md:text-3xl">
                      RMIT University
                    </h4>
                  </div>
                  <ul className="mt-1 space-y-1 font-editorial text-sm md:text-base text-stone-700">
                    <li className="flex items-center gap-2">
                      <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#FF8DA1]"></span>
                      <span className="font-medium">Bachelor of Professional Communication (Advertising major)</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>

            {/* 3. Skills Section (HARD/SOFT SKILLS & SOFTWARE SKILLS) */}
            <div className="relative rounded-3xl border border-stone-200 bg-white/95 p-6 shadow-xl shadow-stone-200/50 backdrop-blur-sm md:p-8">
              {/* Corner Sticker: Frogs Boba */}
              <CornerSticker type="frogs_boba" position="top-right" size={78} rotation={-8} />

              {/* Green Washi Tape */}
              <div className="washi-tape-green absolute -top-3 left-10 h-6 w-32 -rotate-1"></div>

              <div className="grid grid-cols-1 gap-6 sm:grid-cols-12">
                {/* Column 1: HARD/SOFT SKILLS */}
                <div className="sm:col-span-6">
                  <h3 className="font-editorial text-xs font-bold uppercase tracking-widest text-stone-500 mb-3.5 flex items-center gap-2">
                    <FontAwesomeIcon icon={faCircleCheck} className="text-[#52C0B6]" />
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
                <div className="sm:col-span-6 border-t sm:border-t-0 sm:border-l border-stone-200 pt-5 sm:pt-0 sm:pl-6">
                  <h3 className="font-editorial text-xs font-bold uppercase tracking-widest text-stone-500 mb-3.5 flex items-center gap-2">
                    <FontAwesomeIcon icon={faPalette} className="text-[#F2789F]" />
                    SOFTWARE SKILLS
                  </h3>
                  <div className="grid grid-cols-1 gap-2.5 font-editorial text-sm text-stone-800">
                    {(showAllSoftware
                      ? softwareSkillsList
                      : softwareSkillsList.slice(0, INITIAL_SOFTWARE_LIMIT)
                    ).map((software, idx) => {
                      const logoUrl = getSoftwareLogo(software);
                      const { icon, color } = getSoftwareIcon(software);
                      return (
                        <div
                          key={idx}
                          className="flex items-center gap-3.5 rounded-xl border border-stone-200/80 bg-stone-50/90 p-2.5 transition-all hover:border-pink-300 hover:bg-white hover:shadow-sm"
                        >
                          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-stone-200/90 bg-white p-1.5 shadow-2xs">
                            {logoUrl ? (
                              <img src={logoUrl} alt={software} className="h-full w-full object-contain" />
                            ) : (
                              <FontAwesomeIcon icon={icon} className={`h-5 w-5 ${color.split(' ')[0]}`} />
                            )}
                          </span>
                          <span className="font-semibold text-stone-800 text-xs md:text-sm">{software}</span>
                        </div>
                      );
                    })}
                  </div>

                  {softwareSkillsList.length > INITIAL_SOFTWARE_LIMIT && (
                    <button
                      onClick={() => setShowAllSoftware(!showAllSoftware)}
                      className="mt-3 flex w-full items-center justify-center gap-2 rounded-xl border border-[#F2789F]/30 bg-[#FFE3E8]/50 px-3 py-2 font-editorial text-xs font-bold text-[#F2789F] transition-all hover:bg-[#FFE3E8] hover:shadow-xs active:scale-[0.98] cursor-pointer"
                    >
                      <FontAwesomeIcon icon={showAllSoftware ? faChevronUp : faChevronDown} className="h-3 w-3" />
                      {showAllSoftware
                        ? 'Show Less'
                        : `+ ${softwareSkillsList.length - INITIAL_SOFTWARE_LIMIT} More Software Skills`}
                    </button>
                  )}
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

      {/* FULL RESOLUTION CERTIFICATE LIGHTBOX MODAL */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedImage(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-stone-950/80 p-4 backdrop-blur-md"
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[90vh] max-w-[90vw] overflow-hidden rounded-2xl border border-white/20 bg-stone-900 shadow-2xl"
            >
              <button
                onClick={() => setSelectedImage(null)}
                className="absolute top-4 right-4 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-stone-900/80 text-white shadow-lg hover:bg-stone-800 transition-transform hover:scale-110"
              >
                <FontAwesomeIcon icon={faXmark} className="h-5 w-5" />
              </button>
              <img
                src={selectedImage}
                alt="Certificate Full Resolution View"
                className="max-h-[85vh] max-w-full object-contain p-2"
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
