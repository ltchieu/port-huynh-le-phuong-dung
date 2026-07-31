import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faXmark, faCircleCheck, faCalendarDays, faUser, faExpand, faImages, faFilePdf, faGraduationCap, faLayerGroup } from '@fortawesome/free-solid-svg-icons';
import { ProjectItem } from '../types';
import Stack from './common/Stack';
import BounceCards from './common/BounceCards';
import { FullSizeImageModal } from './FullSizeImageModal';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({ project, onClose }) => {
  if (!project) return null;

  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [fullSizeModalOpen, setFullSizeModalOpen] = useState(false);
  const [fullSizeInitialIndex, setFullSizeInitialIndex] = useState(0);
  const [galleryViewMode, setGalleryViewMode] = useState<'stack' | 'bounce' | 'grid'>('stack');

  const badgeBg = {
    pink: 'bg-[#FF8DA1] text-white',
    tiffany: 'bg-[#52C0B6] text-white',
    green: 'bg-[#78A587] text-white',
    orange: 'bg-[#FFA366] text-white',
  }[project.badgeColor] || 'bg-[#FF8DA1] text-white';

  const allImages = project.galleryImages && project.galleryImages.length > 0
    ? project.galleryImages
    : project.coverImage
    ? [project.coverImage]
    : [];

  const hasImages = allImages.length > 0;
  const isInteractiveGallery = allImages.length > 1;

  const openFullSizeAt = (index: number) => {
    setFullSizeInitialIndex(index);
    setFullSizeModalOpen(true);
  };

  // Generate cards for the Stack component
  const stackCards = allImages.map((imgUrl, index) => (
    <div
      key={index}
      className="group relative h-full w-full overflow-hidden rounded-2xl cursor-pointer"
      onClick={(e) => {
        e.stopPropagation();
        openFullSizeAt(index);
      }}
    >
      <img
        src={imgUrl}
        alt={`${project.title} - image ${index + 1}`}
        referrerPolicy="no-referrer"
        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
      />
      <div className="absolute inset-0 bg-stone-900/40 opacity-0 transition-opacity duration-300 group-hover:opacity-100 flex flex-col items-center justify-center gap-1.5 p-4 text-center">
        <span className="inline-flex items-center gap-2 rounded-full bg-white/95 px-4 py-2 font-sans-clean text-xs font-bold text-stone-900 shadow-xl backdrop-blur-md">
          <FontAwesomeIcon icon={faExpand} className="text-[#F2789F]" />
          View Full Size
        </span>
        <span className="font-handwritten text-sm text-stone-200">
          Click for full screen gallery
        </span>
      </div>
    </div>
  ));

  return (
    <>
      <AnimatePresence>
        {/* Backdrop overlay centered */}
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
          onClick={onClose}
        >
          {/* Modal Window Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ duration: 0.25 }}
            onClick={(e) => e.stopPropagation()}
            className="relative flex flex-col max-h-[90vh] w-full max-w-4xl rounded-3xl border border-stone-200 bg-[#FAF8F5] p-6 md:p-8 shadow-2xl overflow-hidden"
          >
            {/* Header Bar with Title and Close Button */}
            <div className="flex items-start justify-between gap-4 pb-4 border-b border-stone-200/80 shrink-0">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className={`rounded-full px-3 py-1 font-sans-clean text-xs font-bold uppercase ${badgeBg}`}>
                    {project.category}
                  </span>
                  <span className="flex items-center gap-1 font-sans-clean text-xs font-semibold text-stone-500">
                    <FontAwesomeIcon icon={faUser} className="h-3.5 w-3.5" />
                    {project.client}
                  </span>
                  <span className="flex items-center gap-1 font-sans-clean text-xs font-semibold text-stone-500">
                    <FontAwesomeIcon icon={faCalendarDays} className="h-3.5 w-3.5" />
                    {project.year}
                  </span>
                  {project.grade && (
                    <span className="flex items-center gap-1 rounded-full bg-[#FFE3E8] px-3 py-1 font-sans-clean text-xs font-extrabold text-[#F2789F]">
                      <FontAwesomeIcon icon={faGraduationCap} className="h-3.5 w-3.5" />
                      {project.grade}
                    </span>
                  )}
                  {project.folderNote && (
                    <span className="rounded-full bg-stone-100 px-3 py-1 font-sans-clean text-[11px] font-semibold italic text-stone-600">
                      Folder info: ({project.folderNote})
                    </span>
                  )}
                </div>

                <h2 className="mt-2 font-editorial text-2xl sm:text-3xl font-bold text-stone-900 md:text-4xl">
                  {project.title}
                </h2>
              </div>

              {/* Always Visible Close Button */}
              <button
                onClick={onClose}
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white text-stone-700 shadow-md border border-stone-200 transition-transform hover:scale-110 active:scale-95"
                aria-label="Close modal"
              >
                <FontAwesomeIcon icon={faXmark} className="h-5 w-5" />
              </button>
            </div>

            {/* Inner Scrollable Body */}
            <div className="mt-4 overflow-y-auto pr-1 space-y-6">
              {/* Interactive Gallery Options */}
              {hasImages && isInteractiveGallery ? (
                <div className="relative mb-6 rounded-3xl bg-gradient-to-b from-[#FFE3E8]/30 via-white/80 to-[#81D8D0]/20 p-5 border border-stone-200/80 shadow-md flex flex-col items-center justify-center">
                  {/* Gallery Mode Controls */}
                  <div className="mb-4 flex flex-wrap items-center justify-between w-full gap-2 px-2">
                    <span className="font-handwritten text-base font-bold text-[#F2789F]">
                      Interactive Gallery ({allImages.length} Photos) • Click any photo for full size
                    </span>

                    <div className="flex items-center gap-1.5 bg-stone-100 p-1 rounded-full border border-stone-200">
                      <button
                        onClick={() => setGalleryViewMode('stack')}
                        className={`rounded-full px-3 py-1 font-sans-clean text-[11px] font-bold transition-all ${
                          galleryViewMode === 'stack' ? 'bg-[#FF8DA1] text-white shadow-sm' : 'text-stone-600 hover:text-stone-900'
                        }`}
                      >
                        <FontAwesomeIcon icon={faLayerGroup} className="mr-1" /> Stack
                      </button>

                      <button
                        onClick={() => setGalleryViewMode('bounce')}
                        className={`rounded-full px-3 py-1 font-sans-clean text-[11px] font-bold transition-all ${
                          galleryViewMode === 'bounce' ? 'bg-[#52C0B6] text-white shadow-sm' : 'text-stone-600 hover:text-stone-900'
                        }`}
                      >
                        Bounce
                      </button>

                      <button
                        onClick={() => setGalleryViewMode('grid')}
                        className={`rounded-full px-3 py-1 font-sans-clean text-[11px] font-bold transition-all ${
                          galleryViewMode === 'grid' ? 'bg-stone-800 text-white shadow-sm' : 'text-stone-600 hover:text-stone-900'
                        }`}
                      >
                        Grid
                      </button>
                    </div>
                  </div>

                  {/* Mode 1: Stack Component View */}
                  {galleryViewMode === 'stack' && (
                    <div className="relative h-[340px] sm:h-[400px] w-full max-w-md mx-auto flex items-center justify-center">
                      <Stack
                        cards={stackCards}
                        randomRotation={true}
                        sensitivity={120}
                        sendToBackOnClick={false}
                        autoplay={true}
                        autoplayDelay={3500}
                        pauseOnHover={true}
                      />
                    </div>
                  )}

                  {/* Mode 2: BounceCards Component View */}
                  {galleryViewMode === 'bounce' && (
                    <div className="relative h-[320px] sm:h-[360px] w-full max-w-lg mx-auto flex items-center justify-center overflow-hidden">
                      <BounceCards
                        images={allImages.slice(0, 5)}
                        containerWidth={380}
                        containerHeight={280}
                        onCardClick={(idx) => openFullSizeAt(idx)}
                      />
                    </div>
                  )}

                  {/* Mode 3: Standard Grid View */}
                  {galleryViewMode === 'grid' && (
                    <div className="w-full space-y-4">
                      <div className="overflow-hidden rounded-2xl bg-stone-900 shadow-lg">
                        <div
                          className="group relative aspect-[16/9] w-full overflow-hidden cursor-pointer"
                          onClick={() => openFullSizeAt(activeImageIndex)}
                        >
                          <img
                            src={allImages[activeImageIndex] || project.coverImage}
                            alt={project.title}
                            referrerPolicy="no-referrer"
                            className="h-full w-full object-cover transition-all duration-500 group-hover:scale-105"
                          />
                          <div className="absolute inset-0 bg-stone-900/30 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                            <span className="inline-flex items-center gap-2 rounded-full bg-white/95 px-4 py-2 font-sans-clean text-xs font-bold text-stone-900 shadow-xl backdrop-blur-md">
                              <FontAwesomeIcon icon={faExpand} className="text-[#F2789F]" />
                              View Full Size Image
                            </span>
                          </div>
                        </div>
                      </div>

                      {/* Thumbnails */}
                      <div className="flex gap-2 p-2 bg-stone-900/90 rounded-xl overflow-x-auto">
                        {allImages.map((img, idx) => (
                          <button
                            key={idx}
                            onClick={() => setActiveImageIndex(idx)}
                            className={`relative h-14 w-16 shrink-0 overflow-hidden rounded-lg border-2 transition-all ${
                              activeImageIndex === idx ? 'border-[#FF8DA1] scale-105' : 'border-transparent opacity-60 hover:opacity-100'
                            }`}
                          >
                            <img src={img} alt="Thumbnail" referrerPolicy="no-referrer" className="h-full w-full object-cover" />
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  <button
                    onClick={() => openFullSizeAt(0)}
                    className="mt-4 inline-flex items-center gap-2 rounded-full bg-stone-900 px-5 py-2 font-sans-clean text-xs font-bold text-white shadow-md transition-transform hover:scale-105"
                  >
                    <FontAwesomeIcon icon={faImages} className="text-[#FF8DA1]" />
                    Open Full Screen Photo Viewer ({allImages.length} Photos)
                  </button>
                </div>
              ) : (
                /* Single Image View */
                hasImages && (
                  <div className="overflow-hidden rounded-2xl bg-stone-900 shadow-lg">
                    <div
                      className="group relative aspect-[16/9] w-full overflow-hidden cursor-pointer"
                      onClick={() => openFullSizeAt(0)}
                    >
                      <img
                        src={allImages[0] || project.coverImage}
                        alt={project.title}
                        referrerPolicy="no-referrer"
                        className="h-full w-full object-cover transition-all duration-500 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-stone-900/30 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                        <span className="inline-flex items-center gap-2 rounded-full bg-white/95 px-4 py-2 font-sans-clean text-xs font-bold text-stone-900 shadow-xl backdrop-blur-md">
                          <FontAwesomeIcon icon={faExpand} className="text-[#F2789F]" />
                          View Full Size Image
                        </span>
                      </div>
                    </div>
                  </div>
                )
              )}

              {/* PDF Presentation Link if available */}
              {project.pdfUrl && (
                <div className="flex items-center justify-between rounded-2xl border border-[#52C0B6]/30 bg-[#E6F7F5]/60 p-4 shadow-sm">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#52C0B6] text-white shadow-sm">
                      <FontAwesomeIcon icon={faFilePdf} className="h-5 w-5" />
                    </div>
                    <div>
                      <h4 className="font-editorial text-base font-bold text-stone-800">
                        Academic Presentation Deck & Rationale PDF
                      </h4>
                      <p className="font-sans-clean text-xs text-stone-600">
                        View or download full original project PDF document
                      </p>
                    </div>
                  </div>

                  <a
                    href={project.pdfUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-[#52C0B6] px-4 py-2 font-sans-clean text-xs font-bold text-white shadow-md transition-all hover:scale-105 hover:bg-[#3ea89f]"
                  >
                    Open PDF Document 📄
                  </a>
                </div>
              )}

              {/* Campaign Details & Story */}
              <div className="grid grid-cols-1 gap-6 md:grid-cols-12 items-start">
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
                          <FontAwesomeIcon icon={faCircleCheck} className="mt-0.5 h-4 w-4 shrink-0 text-[#81D8D0]" />
                          <span className="font-sans-clean text-xs font-semibold text-stone-700">
                            {res}
                          </span>
                        </div>
                      ))}
                    </div>
                  )}

                  {/* Tags */}
                  {project.tags && project.tags.length > 0 && (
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
                  )}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </AnimatePresence>

      {/* Full-Size Image Lightbox Modal */}
      <FullSizeImageModal
        isOpen={fullSizeModalOpen}
        images={allImages}
        initialIndex={fullSizeInitialIndex}
        onClose={() => setFullSizeModalOpen(false)}
        title={project.title}
      />
    </>
  );
};
