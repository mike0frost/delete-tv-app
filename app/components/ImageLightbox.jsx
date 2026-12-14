'use client';

import { useState, useEffect, useCallback, useSyncExternalStore } from 'react';
import { createPortal } from 'react-dom';
import Image from 'next/image';
import { safeHttpUrl, sanityImage } from '../lib/site';

const noopSubscribe = () => () => {};

export default function ImageLightbox({
  images,
  altPrefix = 'Image',
  // optional, same order as images: { alt, headline, description, link, width, height }
  details = [],
  gridClassName = 'grid-cols-3',
  // aspectClassName is used only when natural={false}
  aspectClassName = 'aspect-square',
  sizes = '33vw',
  // natural=true: images show at their own aspect ratio (no forced crop)
  natural = false,
}) {
  const [open, setOpen] = useState(null);
  const mounted = useSyncExternalStore(noopSubscribe, () => true, () => false);
  const altFor = (i) => details[i]?.alt || `${altPrefix} ${i + 1}`;
  const current = open === null ? null : details[open];
  const link = safeHttpUrl(current?.link);

  const close = useCallback(() => setOpen(null), []);

  const prev = useCallback(() =>
    setOpen((i) => (i > 0 ? i - 1 : images.length - 1)), [images.length]);

  const next = useCallback(() =>
    setOpen((i) => (i < images.length - 1 ? i + 1 : 0)), [images.length]);

  useEffect(() => {
    if (open === null) return;
    const handler = (e) => {
      if (e.key === 'Escape') close();
      if (e.key === 'ArrowLeft') prev();
      if (e.key === 'ArrowRight') next();
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [open, close, prev, next]);

  useEffect(() => {
    document.body.style.overflow = open !== null ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [open]);

  const hoverClasses =
    'rounded-2xl overflow-hidden border border-cyan-500/20 group cursor-zoom-in ' +
    'hover:ring-1 hover:ring-cyan-400/60 hover:shadow-[0_0_18px_rgba(34,211,238,0.35)] transition-all duration-300';

  return (
    <>
      <div className={`grid ${gridClassName} gap-3`}>
        {images.map((src, i) =>
          natural ? (
            /* Natural ratio — image drives the height */
            <button key={i} onClick={() => setOpen(i)} className={hoverClasses}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={sanityImage(src, { w: '800', auto: 'format', q: '80' })}
                alt={altFor(i)}
                width={details[i]?.width}
                height={details[i]?.height}
                loading="lazy"
                decoding="async"
                className="w-full h-auto block group-hover:scale-105 transition-transform duration-500"
              />
            </button>
          ) : (
            /* Fixed aspect ratio — image is cropped to fill */
            <button
              key={i}
              onClick={() => setOpen(i)}
              className={`relative ${aspectClassName} ${hoverClasses}`}
            >
              <Image
                src={src}
                alt={altFor(i)}
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-500"
                sizes={sizes}
              />
            </button>
          )
        )}
      </div>

      {mounted && open !== null && createPortal(
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Image viewer"
          className="fixed inset-0 z-50 bg-black/92 backdrop-blur-sm flex flex-col"
          onClick={close}
        >
          {/* Top bar */}
          <div className="flex items-center justify-between px-5 py-4 shrink-0">
            <span className="text-cyan-500 text-xs tracking-[0.3em] uppercase">
              {open + 1} / {images.length}
            </span>
            <button
              onClick={close}
              className="text-cyan-400 text-xs tracking-[0.3em] uppercase hover:text-cyan-100 transition-colors"
            >
              ✕ Close
            </button>
          </div>

          {/* Image area */}
          <div
            className="flex-1 min-h-0 flex items-center justify-center relative overflow-hidden px-14"
            onClick={(e) => e.stopPropagation()}
          >
            {images.length > 1 && (
              <button
                onClick={(e) => { e.stopPropagation(); prev(); }}
                aria-label="Previous image"
                className="absolute left-2 text-cyan-400 text-3xl hover:text-cyan-100 transition-colors z-10 px-3 py-6"
              >
                ‹
              </button>
            )}

            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={sanityImage(images[open], { auto: 'format', q: '85' })}
              alt={altFor(open)}
              className="max-w-full max-h-full object-contain rounded-2xl shadow-[0_0_60px_rgba(34,211,238,0.15)] ring-1 ring-cyan-500/30"
            />

            {images.length > 1 && (
              <button
                onClick={(e) => { e.stopPropagation(); next(); }}
                aria-label="Next image"
                className="absolute right-2 text-cyan-400 text-3xl hover:text-cyan-100 transition-colors z-10 px-3 py-6"
              >
                ›
              </button>
            )}
          </div>

          {(current?.headline || current?.description || link) && (
            <div
              className="shrink-0 max-w-3xl mx-auto px-6 pt-4 text-center"
              onClick={(e) => e.stopPropagation()}
            >
              {current.headline && <p className="text-cyan-100 text-sm md:text-base">{current.headline}</p>}
              {current.description && <p className="text-cyan-100/70 text-sm mt-1">{current.description}</p>}
              {link && (
                <a href={link} target="_blank" rel="noopener noreferrer" className="inline-block mt-2 text-cyan-300 text-xs uppercase tracking-[0.3em] underline underline-offset-4">
                  Read more
                </a>
              )}
            </div>
          )}

          {/* Bottom padding */}
          <div className="shrink-0 h-4" />

          {images.length > 1 && (
            <button
              onClick={(e) => { e.stopPropagation(); next(); }}
              aria-hidden="true"
              tabIndex={-1}
              className="absolute right-4 text-cyan-400 text-2xl hover:text-cyan-100 transition-colors z-10 px-3 py-6"
            >
              ›
            </button>
          )}
        </div>,
        document.body
      )}
    </>
  );
}
