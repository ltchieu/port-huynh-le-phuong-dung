import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Sparkles, CheckCircle2, Tag, Calendar, User, ExternalLink } from 'lucide-react';
import { ProjectItem } from '../types';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({ project, onClose }) => {
  if (!project) return null;

  const [activeImageIndex, setActiveImageIndex] = useState(0);

  const badgeBg = {
    pink: 'bg-[#FF8DA1] text-white',
    tiffany: 'bg-[#52C0B6] text-white',
    green: 'bg-[#78A587] text-white',
    orange: 'bg-[#FFA366] text-white',
  }[project.badgeColor];

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm overflow-y-auto">
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: 20 }}
          transition={{ duration: 0.3 }}
          className="relative my-8 w-full max-w-4xl rounded-3xl border border-stone-200 bg-[#FAF8F5] p-6 shadow-2xl md:p-8"
        >
          {/* Close Button */}
          <button
            onClick={onClose}
            className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full bg-white text-stone-700 shadow-md transition-transform hover:scale-110 active:scale-95"
            aria-label="Close modal"
          >
            <X className="h-5 w-5" />
          </button>

          {/* Modal Header */}
          <div className="mb-6">
            <div className="flex flex-wrap items-center gap-2">
              <span className={`rounded-full px-3 py-1 font-sans-clean text-xs font-bold uppercase ${badgeBg}`}>
                {project.category}
              </span>
              <span className="flex items-center gap-1 font-sans-clean text-xs font-semibold text-stone-500">
                <User className="h-3.5 w-3.5" />
                {project.client}
              </span>
              <span className="flex items-center gap-1 font-sans-clean text-xs font-semibold text-stone-500">
                <Calendar className="h-3.5 w-3.5" />
                {project.year}
              </span>
            </div>

            <h2 className="mt-2 font-editorial text-3xl font-bold text-stone-900 md:text-4xl">
              {project.title}
            </h2>
          </div>

          {/* Main Image View & Gallery Selectors */}
          <div className="mb-6 overflow-hidden rounded-2xl bg-stone-900 shadow-lg">
            <div className="relative aspect-[16/9] w-full overflow-hidden">
              <img
                src={project.galleryImages[activeImageIndex] || project.coverImage}
                alt={project.title}
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover transition-all duration-500"
              />
            </div>

            {/* Gallery Thumbnails */}
            {project.galleryImages.length > 1 && (
              <div className="flex gap-2 p-3 bg-stone-900/80 overflow-x-auto">
                {project.galleryImages.map((img, idx) => (
                  <button
                    key={idx}
                    onClick={() => setActiveImageIndex(idx)}
                    className={`relative h-16 w-20 shrink-0 overflow-hidden rounded-lg border-2 transition-all ${
                      activeImageIndex === idx ? 'border-[#FF8DA1] scale-105' : 'border-transparent opacity-60 hover:opacity-100'
                    }`}
                  >
                    <img src={img} alt="Gallery thumbnail" referrerPolicy="no-referrer" className="h-full w-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Campaign Details & Story */}
          <div className="grid grid-cols-1 gap-6 md:grid-cols-12">
            <div className="space-y-4 md:col-span-7">
              <div>
                <h3 className="font-editorial text-xl font-bold text-stone-800">
                  Campaign Concept & Vision ✨
                </h3>
                <p className="mt-1 font-sans-clean text-sm leading-relaxed text-stone-600">
                  {project.concept || project.summary}
                </p>
              </div>

              {project.challenge && (
                <div>
                  <h4 className="font-sans-clean text-sm font-bold uppercase text-stone-700">
                    The Creative Brief
                  </h4>
                  <p className="mt-1 font-sans-clean text-sm text-stone-600">
                    {project.challenge}
                  </p>
                </div>
              )}
            </div>

            {/* Results & Tags */}
            <div className="space-y-4 rounded-2xl border border-stone-200 bg-white p-5 shadow-sm md:col-span-5">
              <h3 className="font-fluffy text-lg font-bold text-[#F2789F]">
                Impact & Deliverables 🚀
              </h3>

              {project.results && project.results.length > 0 && (
                <div className="space-y-2">
                  {project.results.map((res, rIdx) => (
                    <div key={rIdx} className="flex items-start gap-2">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#81D8D0]" />
                      <span className="font-sans-clean text-xs font-semibold text-stone-700">
                        {res}
                      </span>
                    </div>
                  ))}
                </div>
              )}

              {/* Tags */}
              <div className="pt-2 border-t border-stone-100">
                <p className="mb-2 font-sans-clean text-xs font-bold text-stone-400 uppercase">
                  Project Tags
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {project.tags.map((tag, tIdx) => (
                    <span
                      key={tIdx}
                      className="rounded-full bg-[#FFE3E8] px-2.5 py-1 font-sans-clean text-[11px] font-bold text-[#F2789F]"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
