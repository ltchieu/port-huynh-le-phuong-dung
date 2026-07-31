import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faXmark, faFloppyDisk, faRotateLeft, faDownload, faUpload, faCheck, faWandMagicSparkles } from '@fortawesome/free-solid-svg-icons';
import { PortfolioData } from '../types';

interface ContentCustomizerModalProps {
  isOpen: boolean;
  onClose: () => void;
  data: PortfolioData;
  onUpdateData: (newData: PortfolioData) => void;
  onResetData: () => void;
}

export const ContentCustomizerModal: React.FC<ContentCustomizerModalProps> = ({
  isOpen,
  onClose,
  data,
  onUpdateData,
  onResetData,
}) => {
  if (!isOpen) return null;

  const [activeTab, setActiveTab] = useState<'hero' | 'about' | 'contact' | 'json'>('hero');
  const [formData, setFormData] = useState<PortfolioData>(data);
  const [jsonText, setJsonText] = useState<string>(JSON.stringify(data, null, 2));
  const [savedSuccess, setSavedSuccess] = useState<boolean>(false);

  const handleSave = () => {
    onUpdateData(formData);
    setSavedSuccess(true);
    setTimeout(() => setSavedSuccess(false), 2000);
  };

  const handleJsonSave = () => {
    try {
      const parsed = JSON.parse(jsonText);
      setFormData(parsed);
      onUpdateData(parsed);
      setSavedSuccess(true);
      setTimeout(() => setSavedSuccess(false), 2000);
    } catch (err) {
      alert('Invalid JSON syntax. Please check formatting.');
    }
  };

  const handleExportJson = () => {
    const dataStr = 'data:text/json;charset=utf-8,' + encodeURIComponent(JSON.stringify(formData, null, 2));
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute('href', dataStr);
    downloadAnchor.setAttribute('download', 'portfolio_content_config.json');
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm overflow-y-auto">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          className="relative my-6 w-full max-w-3xl rounded-3xl border border-stone-200 bg-[#FAF8F5] p-6 shadow-2xl md:p-8"
        >
          {/* Header */}
          <div className="flex items-center justify-between pb-4 border-b border-stone-200">
            <div className="flex items-center gap-2">
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#FFE3E8] text-[#F2789F]">
                <FontAwesomeIcon icon={faWandMagicSparkles} className="h-4 w-4" />
              </span>
              <div>
                <h3 className="font-fluffy text-xl font-bold text-stone-900">
                  Creative Team Content Editor ✨
                </h3>
                <p className="font-sans-clean text-xs text-stone-500">
                  Customize portfolio text, titles, bios, and links in real-time.
                </p>
              </div>
            </div>

            <button
              onClick={onClose}
              className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-stone-600 shadow-sm hover:bg-stone-100"
            >
              <FontAwesomeIcon icon={faXmark} className="h-4 w-4" />
            </button>
          </div>

          {/* Navigation Tabs */}
          <div className="mt-4 flex flex-wrap gap-2">
            {[
              { id: 'hero', name: 'Hero Header' },
              { id: 'about', name: 'About & Bio' },
              { id: 'contact', name: 'Contact & Links' },
              { id: 'json', name: 'Raw JSON Import/Export' },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`rounded-full px-4 py-1.5 font-sans-clean text-xs font-bold transition-all ${
                  activeTab === tab.id
                    ? 'bg-[#FF8DA1] text-white shadow-sm'
                    : 'bg-white border border-stone-200 text-stone-600 hover:bg-stone-100'
                }`}
              >
                {tab.name}
              </button>
            ))}
          </div>

          {/* Tab Content Panels */}
          <div className="mt-6 max-h-[50vh] overflow-y-auto pr-2">
            {activeTab === 'hero' && (
              <div className="space-y-4">
                <div>
                  <label className="block font-sans-clean text-xs font-bold text-stone-700 mb-1">
                    Handwritten Greeting
                  </label>
                  <input
                    type="text"
                    value={formData.hero.handwrittenGreeting}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        hero: { ...formData.hero, handwrittenGreeting: e.target.value },
                      })
                    }
                    className="w-full rounded-xl border border-stone-200 bg-white px-3 py-2 text-sm text-stone-800"
                  />
                </div>

                <div>
                  <label className="block font-sans-clean text-xs font-bold text-stone-700 mb-1">
                    Main Title (e.g. PORTFOLIO)
                  </label>
                  <input
                    type="text"
                    value={formData.hero.mainTitle}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        hero: { ...formData.hero, mainTitle: e.target.value },
                      })
                    }
                    className="w-full rounded-xl border border-stone-200 bg-white px-3 py-2 text-sm text-stone-800"
                  />
                </div>

                <div>
                  <label className="block font-sans-clean text-xs font-bold text-stone-700 mb-1">
                    Subtitle
                  </label>
                  <input
                    type="text"
                    value={formData.hero.subtitle}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        hero: { ...formData.hero, subtitle: e.target.value },
                      })
                    }
                    className="w-full rounded-xl border border-stone-200 bg-white px-3 py-2 text-sm text-stone-800"
                  />
                </div>

                <div>
                  <label className="block font-sans-clean text-xs font-bold text-stone-700 mb-1">
                    Description Paragraph
                  </label>
                  <textarea
                    rows={3}
                    value={formData.hero.description}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        hero: { ...formData.hero, description: e.target.value },
                      })
                    }
                    className="w-full rounded-xl border border-stone-200 bg-white px-3 py-2 text-sm text-stone-800"
                  />
                </div>
              </div>
            )}

            {activeTab === 'about' && (
              <div className="space-y-4">
                <div>
                  <label className="block font-sans-clean text-xs font-bold text-stone-700 mb-1">
                    About Section Heading
                  </label>
                  <input
                    type="text"
                    value={formData.about.heading}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        about: { ...formData.about, heading: e.target.value },
                      })
                    }
                    className="w-full rounded-xl border border-stone-200 bg-white px-3 py-2 text-sm text-stone-800"
                  />
                </div>

                <div>
                  <label className="block font-sans-clean text-xs font-bold text-stone-700 mb-1">
                    Handwritten Scribble Quote
                  </label>
                  <input
                    type="text"
                    value={formData.about.handwrittenQuote}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        about: { ...formData.about, handwrittenQuote: e.target.value },
                      })
                    }
                    className="w-full rounded-xl border border-stone-200 bg-white px-3 py-2 text-sm text-stone-800"
                  />
                </div>
              </div>
            )}

            {activeTab === 'contact' && (
              <div className="space-y-4">
                <div>
                  <label className="block font-sans-clean text-xs font-bold text-stone-700 mb-1">
                    Contact Email
                  </label>
                  <input
                    type="email"
                    value={formData.contact.email}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        contact: { ...formData.contact, email: e.target.value },
                      })
                    }
                    className="w-full rounded-xl border border-stone-200 bg-white px-3 py-2 text-sm text-stone-800"
                  />
                </div>

                <div>
                  <label className="block font-sans-clean text-xs font-bold text-stone-700 mb-1">
                    Location Label
                  </label>
                  <input
                    type="text"
                    value={formData.contact.location}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        contact: { ...formData.contact, location: e.target.value },
                      })
                    }
                    className="w-full rounded-xl border border-stone-200 bg-white px-3 py-2 text-sm text-stone-800"
                  />
                </div>
              </div>
            )}

            {activeTab === 'json' && (
              <div className="space-y-3">
                <p className="font-sans-clean text-xs text-stone-500">
                  Directly edit or paste the full portfolio JSON object below.
                </p>
                <textarea
                  rows={10}
                  value={jsonText}
                  onChange={(e) => setJsonText(e.target.value)}
                  className="w-full rounded-xl border border-stone-200 bg-stone-900 p-3 font-mono text-xs text-green-400"
                />
                <button
                  onClick={handleJsonSave}
                  className="rounded-xl bg-[#81D8D0] px-4 py-2 font-sans-clean text-xs font-bold text-stone-900 shadow-sm"
                >
                  Apply JSON Changes
                </button>
              </div>
            )}
          </div>

          {/* Modal Actions Footer */}
          <div className="mt-6 flex flex-wrap items-center justify-between gap-2 pt-4 border-t border-stone-200">
            <div className="flex gap-2">
              <button
                onClick={onResetData}
                className="flex items-center gap-1.5 rounded-xl border border-stone-300 bg-white px-3.5 py-2 font-sans-clean text-xs font-bold text-stone-700 hover:bg-stone-50"
              >
                <FontAwesomeIcon icon={faRotateLeft} className="h-3.5 w-3.5" />
                Reset Defaults
              </button>

              <button
                onClick={handleExportJson}
                className="flex items-center gap-1.5 rounded-xl border border-stone-300 bg-white px-3.5 py-2 font-sans-clean text-xs font-bold text-stone-700 hover:bg-stone-50"
              >
                <FontAwesomeIcon icon={faDownload} className="h-3.5 w-3.5" />
                Export JSON
              </button>
            </div>

            <button
              onClick={handleSave}
              className="flex items-center gap-1.5 rounded-xl bg-[#FF8DA1] px-5 py-2 font-sans-clean text-xs font-bold text-white shadow-md hover:bg-[#F2789F]"
            >
              {savedSuccess ? <FontAwesomeIcon icon={faCheck} className="h-4 w-4" /> : <FontAwesomeIcon icon={faFloppyDisk} className="h-4 w-4" />}
              {savedSuccess ? 'Saved!' : 'Save & Preview'}
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
