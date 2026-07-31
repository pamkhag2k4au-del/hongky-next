'use client';

import { useState } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';
import { galleryImages } from '@/data/gallery';

export default function Gallery() {
  const [lightbox, setLightbox] = useState<string | null>(null);

  return (
    <section className="bg-white py-20" id="gallery">
      <div className="container-custom">
        <div className="Heading">
          <p className="text-sm font-semibold uppercase tracking-widest text-primary">Thư viện</p>
          <h2 className="mt-3 text-3xl font-extrabold text-dark md:text-4xl">Khoảnh khắc tại Hồng Ký</h2>
        </div>

        <div className="mt-10 grid grid-cols-2 gap-3 md:grid-cols-4">
          {galleryImages.map((src, index) => (
            <motion.button
              key={src}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.55, delay: index * 0.05 }}
              onClick={() => setLightbox(src)}
              className="relative aspect-square overflow-hidden rounded-2xl"
            >
              <Image src={src} alt="Khoảnh khắc Hồng Ký" fill className="object-cover transition-transform duration-500 hover:scale-105" sizes="(min-width: 768px) 25vw, 50vw" />
            </motion.button>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {lightbox && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-6"
          >
            <button onClick={() => setLightbox(null)} className="absolute right-4 top-4 rounded-full bg-white/10 p-2 text-white">
              <X className="h-6 w-6" />
            </button>
            <div className="relative max-h-[85vh] max-w-4xl">
              <Image src={lightbox} alt="Khoảnh khắc Hồng Ký" width={1200} height={800} className="max-h-[85vh] w-auto rounded-2xl" />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
