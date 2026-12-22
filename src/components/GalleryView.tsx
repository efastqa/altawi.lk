/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { X, ZoomIn, Compass } from 'lucide-react';
import { GALLERY_IMAGES } from '../data';

export default function GalleryView() {
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [lightboxImage, setLightboxImage] = useState<{ url: string; title: string; category: string } | null>(null);

  const categories = ['All', 'Beaches', 'Mountains', 'Wildlife', 'Cultural', 'Resorts', 'Adventure'];

  const filteredImages = GALLERY_IMAGES.filter(img => {
    if (activeCategory === 'All') return true;
    return img.category === activeCategory;
  });

  return (
    <div className="min-h-screen bg-[#F7F8FA] pb-20">
      
      {/* Page Header */}
      <section className="bg-[#10243A] text-white py-20 relative overflow-hidden">
        <div className="absolute inset-0 z-0 opacity-20">
          <img
            src="/src/assets/images/beach_sri_lanka_1797251060931.jpg"
            alt="Sri Lanka gallery"
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="text-xs font-semibold uppercase tracking-widest text-[#D6AE62] block mb-3">Visual Journey</span>
          <h1 className="text-4xl sm:text-5xl font-bold font-serif mb-4">Sri Lanka Photo Gallery</h1>
          <p className="text-slate-300 text-base sm:text-lg max-w-2xl mx-auto font-light">
            Immerse yourself in the stunning beaches, misty mountains, ancient temples, and wildlife sanctuaries of Sri Lanka.
          </p>
        </div>
      </section>

      {/* Category Filter Tabs */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-6 relative z-20 mb-10 sm:mb-12">
        <div className="bg-white rounded-2xl shadow-lg p-3 sm:p-4 border border-slate-200 flex flex-wrap items-center justify-center gap-1.5">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-3.5 sm:px-5 py-2 sm:py-2.5 text-xs font-medium rounded-xl transition-colors whitespace-nowrap shrink-0 min-h-[40px] ${
                activeCategory === cat
                  ? 'bg-[#10243A] text-white shadow-sm font-semibold'
                  : 'bg-[#F7F8FA] text-slate-600 hover:bg-slate-200'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Gallery Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredImages.map((img, idx) => (
            <div
              key={idx}
              onClick={() => setLightboxImage(img)}
              className="group relative h-72 rounded-2xl overflow-hidden cursor-pointer shadow-sm hover:shadow-2xl transition-all duration-300 bg-white border border-slate-200"
            >
              <img
                src={img.url}
                alt={img.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-100 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity flex flex-col justify-end p-5 sm:p-6">
                <span className="text-[#D6AE62] text-xs font-semibold uppercase tracking-wider mb-1">{img.category}</span>
                <h3 className="text-white text-lg font-bold font-serif flex items-center justify-between gap-2">
                  <span>{img.title}</span>
                  <ZoomIn className="w-5 h-5 text-white shrink-0" />
                </h3>
              </div>
            </div>
          ))}
        </div>

        {filteredImages.length === 0 && (
          <div className="text-center py-16 bg-white rounded-2xl border border-slate-200">
            <Compass className="w-12 h-12 text-slate-400 mx-auto mb-4" />
            <h3 className="text-lg font-bold text-[#10243A] mb-1">No photos found in this category</h3>
          </div>
        )}
      </div>

      {/* Lightbox Modal */}
      {lightboxImage && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-md animate-fadeIn">
          <button
            onClick={() => setLightboxImage(null)}
            className="absolute top-6 right-6 bg-white/20 hover:bg-white text-white hover:text-[#10243A] p-3 rounded-full transition-colors z-10"
            aria-label="Close lightbox"
          >
            <X className="w-6 h-6" />
          </button>

          <div className="max-w-5xl w-full max-h-[85vh] flex flex-col items-center">
            <img
              src={lightboxImage.url}
              alt={lightboxImage.title}
              className="max-h-[75vh] w-auto object-contain rounded-2xl shadow-2xl mb-4"
              referrerPolicy="no-referrer"
            />
            <div className="text-center text-white">
              <span className="text-xs uppercase tracking-widest text-[#D6AE62] font-semibold">{lightboxImage.category}</span>
              <h3 className="text-2xl font-bold font-serif mt-1">{lightboxImage.title}</h3>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
