'use client';

import { useState } from 'react';
import Image from 'next/image';

export default function Montajlar() {
  const [selectedImage, setSelectedImage] = useState<number | null>(null);

  // 73 adet montaj görseli (montajresmi01.jpg - montajresmi73.jpg)
  const images = Array.from({ length: 73 }, (_, i) => i + 1);

  const getImagePath = (index: number) => {
    const paddedIndex = index.toString().padStart(2, '0');
    return `/montajlar/montajresmi${paddedIndex}.jpg`;
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="bg-white rounded-lg shadow-md p-8 mb-8">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">Montaj Resimlerimiz</h1>
        <p className="text-gray-700 mb-4 leading-relaxed">
          Filizler Otogaz LPG Servisi'nde her marka araca otogaz dönüşümü uygulanmaktadır. 
          Montajlarımızdan sadece örnekler kısmı web sitemizde yayınlanmaktadır.
        </p>
        <p className="text-gray-700 leading-relaxed">
          Ayrıca FSI, TSI, GDI Direct Enjeksiyon teknolojisine sahip araçlara da montaj yapılmaktadır.
        </p>
        <p className="text-sm text-gray-500 mt-4">
          Resimleri büyütmek için lütfen üzerlerine tıklayınız...
        </p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 mb-8">
        {images.map((index) => (
          <div
            key={index}
            className="relative aspect-square bg-gray-200 rounded-lg overflow-hidden cursor-pointer hover:opacity-90 transition-opacity shadow-md hover:shadow-lg"
            onClick={() => setSelectedImage(index)}
          >
            <Image
              src={getImagePath(index)}
              alt={`LPG Montaj Resimleri ${index}`}
              fill
              className="object-cover"
              sizes="(max-width: 768px) 50vw, (max-width: 1024px) 33vw, 25vw"
            />
          </div>
        ))}
      </div>

      {/* Modal for enlarged image */}
      {selectedImage !== null && (
        <div
          className="fixed inset-0 bg-black bg-opacity-90 z-50 flex items-center justify-center p-4"
          onClick={() => setSelectedImage(null)}
        >
          <div className="max-w-6xl w-full relative">
            <button
              onClick={() => setSelectedImage(null)}
              className="absolute top-4 right-4 z-10 bg-white text-gray-800 rounded-full p-2 hover:bg-gray-200 transition-colors shadow-lg"
              aria-label="Kapat"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
            <div className="relative w-full h-[80vh] bg-white rounded-lg overflow-hidden">
              <Image
                src={getImagePath(selectedImage)}
                alt={`LPG Montaj Resimleri ${selectedImage}`}
                fill
                className="object-contain"
                sizes="100vw"
                priority
              />
            </div>
            <p className="text-white text-center mt-4 text-sm">
              Resim {selectedImage} / {images.length}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
