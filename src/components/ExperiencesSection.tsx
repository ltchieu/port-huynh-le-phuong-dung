import React, { useState, useRef } from 'react';
import { motion, AnimatePresence, useScroll, useSpring, useTransform } from 'motion/react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faCalendarDays, faLocationDot, faCircleCheck, faWandMagicSparkles, faChevronDown, faChevronUp, faArrowUpRightFromSquare } from '@fortawesome/free-solid-svg-icons';
import { ExperienceItem } from '../types';
import { CornerSticker, StickerType } from './common/CuteStickers';

interface ExperiencesSectionProps {
  experiences: ExperienceItem[];
}

export const ExperiencesSection: React.FC<ExperiencesSectionProps> = ({ experiences }) => {
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const itemRefs = useRef<{ [key: string]: HTMLDivElement | null }>({});
  const sectionRef = useRef<HTMLDivElement | null>(null);

  // Scroll Progress for Central Timeline Line
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start 60%', 'end 40%'],
  });

  const scaleY = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  });

  // Transform scroll progress to vertical position percentage (0% to 100%)
  const circleTop = useTransform(scaleY, [0, 1], ['0%', '100%']);

  const handleToggle = (id: string) => {
    const isOpening = expandedId !== id;
    setExpandedId(isOpening ? id : null);

    if (isOpening) {
      setTimeout(() => {
        const targetEl = itemRefs.current[id];
        if (targetEl) {
          targetEl.scrollIntoView({
            behavior: 'smooth',
            block: 'nearest',
          });
        }
      }, 180);
    }
  };

  return (
    <section id="experiences" ref={sectionRef} className="relative py-16 md:py-24">
      <div className="mx-auto max-w-[92rem] px-4 md:px-6">
        {/* Header */}
        <div className="mb-12 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <span className="inline-block rounded-full bg-[#E2EFE7] px-4 py-1 font-handwritten text-xl font-bold text-[#2F523B]">
              career journey & achievements ✦
            </span>
            <h2 className="mt-2 font-fluffy text-4xl font-extrabold text-fluffy-green md:text-5xl">
              WORK EXPERIENCE
            </h2>
            <p className="mt-2 font-editorial text-lg italic text-stone-600">
              Click any role to expand full achievements and strategic contributions.
            </p>
          </motion.div>
        </div>

        {/* Experience Cards Accordion Container */}
        <div className="relative space-y-12">
          {/* Central Shining Timeline Track & Single Traveling Orb */}
          <div className="absolute top-4 bottom-4 left-4 w-1.5 -translate-x-1/2 md:left-1/2 z-10">
            {/* Base Background Track & Scroll Fill Line */}
            <div className="relative h-full w-full bg-stone-200/80 rounded-full overflow-hidden">
              <motion.div
                style={{ scaleY, transformOrigin: 'top' }}
                className="absolute inset-0 w-full rounded-full bg-gradient-to-b from-[#FF8DA1] via-[#81D8D0] to-[#FFA366] shadow-[0_0_12px_#FF8DA1,0_0_20px_#81D8D0]"
              />
              {/* Traveling Luminous Light Beam */}
              <div className="animate-shining-beam absolute inset-0 h-1/2 w-full bg-gradient-to-b from-transparent via-white to-transparent opacity-90 blur-[1px]" />
            </div>

            {/* SINGLE TRAVELING CIRCLE ORB */}
            <motion.div
              style={{ top: circleTop }}
              className="absolute left-1/2 -translate-x-1/2 -translate-y-1/2 z-20 flex h-9 w-9 items-center justify-center rounded-full bg-white border-4 border-[#FF8DA1] shadow-[0_0_15px_#FF8DA1,0_0_25px_#81D8D0] transition-transform duration-200 hover:scale-125"
            >
              <FontAwesomeIcon
                icon={faWandMagicSparkles}
                className="h-3.5 w-3.5 text-[#F2789F] animate-spin"
                style={{ animationDuration: '6s' }}
              />
            </motion.div>
          </div>

          {experiences.map((exp, idx) => {
            const isEven = idx % 2 === 0;
            const isExpanded = expandedId === exp.id;

            const badgeBg = {
              pink: 'bg-[#FF8DA1] text-white',
              tiffany: 'bg-[#52C0B6] text-white',
              green: 'bg-[#78A587] text-white',
              orange: 'bg-[#FFA366] text-white',
            }[exp.badgeColor];

            const washiTape = {
              pink: 'washi-tape-pink',
              tiffany: 'washi-tape-tiffany',
              green: 'washi-tape-green',
              orange: 'washi-tape-orange',
            }[exp.badgeColor];

            return (
              <motion.div
                key={exp.id}
                ref={(el) => {
                  itemRefs.current[exp.id] = el;
                }}
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className={`scroll-mt-28 relative flex flex-col md:flex-row ${isEven ? 'md:flex-row-reverse' : ''
                  } items-center`}
              >
                {/* Content Box */}
                <div className="ml-12 w-full md:ml-0 md:w-1/2 md:px-8">
                  <div
                    onClick={() => handleToggle(exp.id)}
                    className={`group relative cursor-pointer rounded-3xl border transition-all duration-300 bg-white/95 p-6 md:p-8 shadow-lg hover:shadow-xl backdrop-blur-md ${isExpanded
                      ? 'border-[#FF8DA1] ring-2 ring-[#FF8DA1]/30 shadow-pink-100'
                      : 'border-stone-200 hover:border-stone-300'
                      }`}
                  >
                    {/* Corner Sticker for Card */}
                    <CornerSticker
                      type={
                        (['duck_shower_gun', 'duck_glasses', 'frogs_boba', 'duck_sailor', 'jellyfish_cute', 'planet_pastel'][
                          idx % 6
                        ] as StickerType)
                      }
                      position={isEven ? 'top-right' : 'top-left'}
                      size={60}
                      rotation={isEven ? 12 : -12}
                    />

                    {/* Washi Tape Accent */}
                    <div className={`${washiTape} absolute -top-3 left-6 h-6 w-28 rotate-1`}></div>

                    {/* Card Header: Company, Period, Title, Summary */}
                    <div className="flex flex-col gap-3">
                      <div className="flex items-start justify-between gap-3">
                        <div className="flex items-center gap-3">
                          {exp.logo && (
                            exp.link ? (
                              <a
                                href={exp.link}
                                target="_blank"
                                rel="noopener noreferrer"
                                onClick={(e) => e.stopPropagation()}
                                title={`Visit ${exp.company}`}
                                className="relative flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-2xl border border-stone-100 bg-white p-1.5 shadow-sm hover:scale-105 hover:border-[#FF8DA1] hover:shadow-md transition-all duration-300"
                              >
                                <img
                                  src={exp.logo}
                                  alt={`${exp.company} logo`}
                                  className="h-full w-full object-contain rounded-xl"
                                />
                              </a>
                            ) : (
                              <div className="relative flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-2xl border border-stone-100 bg-white p-1.5 shadow-sm group-hover:shadow-md group-hover:border-[#FF8DA1]/40 transition-all duration-300">
                                <img
                                  src={exp.logo}
                                  alt={`${exp.company} logo`}
                                  className="h-full w-full object-contain rounded-xl"
                                />
                              </div>
                            )
                          )}
                          <div className="flex flex-col gap-1">
                            <div className="flex flex-wrap items-center gap-2">
                              <span className={`self-start rounded-full px-3 py-0.5 font-sans-clean text-xs font-bold uppercase ${badgeBg}`}>
                                {exp.company}
                              </span>
                              {exp.link && (
                                <a
                                  href={exp.link}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  onClick={(e) => e.stopPropagation()}
                                  title={`Visit ${exp.company}`}
                                  className="inline-flex items-center gap-1 rounded-full bg-stone-100 px-2 py-0.5 font-sans-clean text-[11px] font-bold text-stone-600 hover:bg-[#FF8DA1] hover:text-white transition-colors"
                                >
                                  <span>Visit</span>
                                  <FontAwesomeIcon icon={faArrowUpRightFromSquare} className="h-2.5 w-2.5" />
                                </a>
                              )}
                            </div>
                            <h3 className="font-editorial text-2xl font-bold text-stone-900 group-hover:text-[#F2789F] transition-colors">
                              {exp.role}
                            </h3>
                          </div>
                        </div>

                        {/* Period & Expand Icon Button */}
                        <div className="flex flex-col items-end gap-2 shrink-0">
                          <span className="flex items-center gap-1 font-sans-clean text-xs font-bold text-[#F2789F]">
                            <FontAwesomeIcon icon={faCalendarDays} className="h-3.5 w-3.5" />
                            {exp.period}
                          </span>
                          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-stone-100 text-stone-600 transition-transform group-hover:bg-[#FFE3E8] group-hover:text-[#F2789F]">
                            {isExpanded ? (
                              <FontAwesomeIcon icon={faChevronUp} className="h-4 w-4" />
                            ) : (
                              <FontAwesomeIcon icon={faChevronDown} className="h-4 w-4" />
                            )}
                          </div>
                        </div>
                      </div>

                      <p className="flex items-center gap-1 font-sans-clean text-xs text-stone-500 -mt-1">
                        <FontAwesomeIcon icon={faLocationDot} className="h-3.5 w-3.5 text-stone-400" />
                        {exp.location}
                      </p>

                      {/* Summary text always visible */}
                      <p className="mt-1 font-sans-clean text-2sm leading-relaxed text-stone-600">
                        {exp.description}
                      </p>
                    </div>

                    {/* Action Bar / Expand Prompt */}
                    <div className="mt-3 flex items-center justify-between pt-2 border-t border-stone-100 text-xs font-bold text-[#F2789F]">
                      <span className="font-handwritten text-base">
                        {isExpanded ? 'Click to collapse details ▲' : 'Click to read achievements & impacts ▼'}
                      </span>
                      <span className="rounded-full bg-[#FFE3E8] px-2.5 py-0.5 font-sans-clean text-[10px] font-bold uppercase">
                        {isExpanded ? 'Expanded' : 'Details'}
                      </span>
                    </div>

                    {/* Expandable Content (Achievements / Bullet Highlights & Skills) */}
                    <AnimatePresence initial={false}>
                      {isExpanded && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{ duration: 0.35, ease: 'easeInOut' }}
                          className="overflow-hidden"
                        >
                          <div className="mt-4 pt-4 border-t-2 border-dashed border-stone-200 space-y-4">
                            <h4 className="font-editorial text-sm font-bold uppercase tracking-wider text-stone-800">
                              Key Achievements & Responsibilities
                            </h4>

                            <div className="space-y-2.5">
                              {exp.highlights.map((item, hIdx) => (
                                <div key={hIdx} className="flex items-start gap-2.5">
                                  <FontAwesomeIcon icon={faCircleCheck} className="mt-1 h-4 w-4 shrink-0 text-[#81D8D0]" />
                                  <span className="font-sans-clean text-sm font-medium leading-relaxed text-stone-700">
                                    {item}
                                  </span>
                                </div>
                              ))}
                            </div>

                            {/* Skills Used */}
                            <div className="pt-3 border-t border-stone-100">
                              <p className="mb-2 font-sans-clean text-[10px] font-bold uppercase tracking-wider text-stone-400">
                                Core Competencies & Skills
                              </p>
                              <div className="flex flex-wrap gap-1.5">
                                {exp.skills.map((skill, sIdx) => (
                                  <span
                                    key={sIdx}
                                    className="rounded-full bg-stone-100 px-2.5 py-1 font-sans-clean text-[14px] font-semibold text-stone-700"
                                  >
                                    #{skill}
                                  </span>
                                ))}
                              </div>
                            </div>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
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
