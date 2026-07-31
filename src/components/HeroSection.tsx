import React from 'react';
import { motion } from 'motion/react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faWandMagicSparkles, faCamera, faArrowDown, faHeart, faStar } from '@fortawesome/free-solid-svg-icons';
import { PortfolioData } from '../types';
import { CornerSticker } from './common/CuteStickers';

interface HeroSectionProps {
  data: PortfolioData['hero'];
}

export const HeroSection: React.FC<HeroSectionProps> = ({ data }) => {
  return (
    <section id="hero" className="relative min-h-[90vh] overflow-hidden px-4 pt-8 pb-16 md:px-6 md:pt-12">
      {/* Decorative Washi Tape & Background Shapes */}
      <div className="pointer-events-none absolute left-10 top-20 h-32 w-32 rounded-full bg-[#FFE3E8] opacity-60 blur-2xl"></div>
      <div className="pointer-events-none absolute right-12 top-40 h-40 w-40 rounded-full bg-[#81D8D0]/30 opacity-60 blur-2xl"></div>

      <div className="mx-auto max-w-[92rem]">
        {/* Handwritten Scribble Intro (Matching Image 1) */}
        <motion.div
          initial={{ opacity: 0, y: -15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-2 flex items-center gap-2"
        >
          <span className="inline-block rounded-full bg-[#FFE3E8] px-3 py-1 font-handwritten text-xl font-bold text-[#F2789F] shadow-sm rotate-1">
            {data.handwrittenGreeting}
          </span>
        </motion.div>

        {/* Hero Grid Layout */}
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
          {/* Left Column: Titles & Description */}
          <div className="lg:col-span-7">
            {/* GIANT PLUSH FLUFFY PORTFOLIO TITLE (Matching Image 2) */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="relative my-2"
            >
              <h1 className="font-fluffy text-5xl font-black tracking-wider sm:text-7xl lg:text-8xl text-fluffy-pink">
                {data.mainTitle}
              </h1>
              {/* Floating Sparkle Accent */}
              <span className="absolute -right-2 -top-4 text-3xl animate-bounce">✨</span>
            </motion.div>

            {/* Subtitle & Role */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="mt-4 space-y-4"
            >
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-full bg-[#81D8D0]/30 px-3.5 py-1 font-sans-clean text-xs font-bold uppercase tracking-wider text-[#2A726C]">
                  Advertising & Fashion Visuals
                </span>
                <span className="rounded-full bg-[#FFB380]/30 px-3.5 py-1 font-sans-clean text-xs font-bold uppercase tracking-wider text-[#A05118]">
                  Art Direction
                </span>
                <span className="rounded-full bg-[#94B49F]/30 px-3.5 py-1 font-sans-clean text-xs font-bold uppercase tracking-wider text-[#2F523B]">
                  Gen-Z Trends
                </span>
              </div>

              <h2 className="font-editorial text-2xl font-semibold italic text-stone-800 md:text-3xl">
                {data.subtitle}
              </h2>

              <p className="max-w-xl font-sans-clean text-base leading-relaxed text-stone-600 md:text-lg">
                {data.description}
              </p>

              {/* CTA Buttons */}
              <div className="flex flex-wrap items-center gap-4 pt-2">
                <a
                  href="#projects"
                  className="inline-flex items-center gap-2 rounded-full bg-[#FF8DA1] px-7 py-3 font-sans-clean text-sm font-bold text-white shadow-lg shadow-pink-200 transition-transform hover:scale-105 active:scale-95"
                >
                  <FontAwesomeIcon icon={faWandMagicSparkles} className="h-4 w-4" />
                  Explore Projects
                </a>

                <a
                  href="#about"
                  className="inline-flex items-center gap-2 rounded-full border border-stone-300 bg-white/80 px-6 py-3 font-sans-clean text-sm font-semibold text-stone-800 shadow-sm transition-transform hover:bg-stone-50 hover:scale-105"
                >
                  <FontAwesomeIcon icon={faHeart} className="h-4 w-4 text-[#F2789F]" />
                  About Olivia
                </a>
              </div>
            </motion.div>
          </div>

          {/* Right Column: Moodboard Polaroid Collage */}
          <div className="relative flex justify-center lg:col-span-5">
            <motion.div
              initial={{ opacity: 0, rotate: 3, scale: 0.9 }}
              animate={{ opacity: 1, rotate: 2, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative w-full max-w-sm"
            >
              {/* Polaroid Frame */}
              <div className="relative rounded-3xl border-2 border-stone-200 bg-white p-4 shadow-2xl shadow-pink-900/10 transition-transform hover:rotate-0">
                {/* Y2K Cute Duck Gun Corner Sticker on Polaroid top right */}
                <CornerSticker type="duck_shower_gun" position="top-right" size={75} rotation={14} />
                <CornerSticker type="jellyfish_cute" position="bottom-left" size={68} rotation={-10} />

                {/* Washi Tape at Top */}
                <div className="washi-tape-pink absolute -top-3 left-1/2 h-6 w-28 -translate-x-1/2 rotate-1"></div>

                {/* Main Profile Photo */}
                <div className="relative aspect-[3/4] overflow-hidden rounded-2xl bg-stone-100">
                  <img
                    src={data.profileImage}
                    alt="Art Director Profile"
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
                  />
                  {/* Photo Filter Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent"></div>

                  <div className="absolute bottom-3 left-3 right-3 text-white">
                    <p className="font-handwritten text-xl font-bold drop-shadow-md">
                      By Olivia Hoang ✨
                    </p>
                    <p className="font-sans-clean text-xs font-medium text-stone-200">
                      Art Director & Strategic Storyteller
                    </p>
                  </div>
                </div>

                {/* Polaroid Caption */}
                <div className="mt-3 flex items-center justify-between px-1">
                  <span className="font-handwritten text-lg font-bold text-stone-700">
                    welcome to my creative universe ✨
                  </span>
                  <FontAwesomeIcon icon={faCamera} className="h-5 w-5 text-[#F2789F]" />
                </div>
              </div>

              <div className="absolute -right-6 top-8 flex h-14 w-14 rotate-12 items-center justify-center rounded-full bg-[#FFB380] text-stone-900 shadow-md">
                <FontAwesomeIcon icon={faStar} className="h-6 w-6 text-stone-900" />
              </div>
            </motion.div>
          </div>
        </div>

        {/* Scroll Down Indicator */}
        <div className="mt-12 flex justify-center">
          <a
            href="#about"
            className="group flex flex-col items-center gap-1 font-handwritten text-lg font-bold text-stone-500 transition-colors hover:text-[#F2789F]"
          >
            <span>chill & scroll down</span>
            <FontAwesomeIcon icon={faArrowDown} className="h-5 w-5 animate-bounce text-[#F2789F]" />
          </a>
        </div>
      </div>
    </section>
  );
};
