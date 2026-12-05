"use client";

import { useEffect, useRef } from "react";

export type LightboxPhoto = { src: string; alt: string };

type Props = {
  photos: LightboxPhoto[];
  index: number | null;
  onChange: (index: number | null) => void;
};

// Full-screen photo viewer: Escape closes, arrow keys / buttons navigate.
export default function PhotoLightbox({ photos, index, onChange }: Props) {
  const closeRef = useRef<HTMLButtonElement>(null);
  const isOpen = index !== null;
  const count = photos.length;

  useEffect(() => {
    if (!isOpen) return;

    const previouslyFocused = document.activeElement as HTMLElement | null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();

    return () => {
      document.body.style.overflow = previousOverflow;
      previouslyFocused?.focus?.();
    };
  }, [isOpen]);

  // Keyboard controls, kept in sync with the current photo.
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onChange(null);
      if (event.key === "ArrowRight") onChange(((index ?? 0) + 1) % count);
      if (event.key === "ArrowLeft") onChange(((index ?? 0) - 1 + count) % count);
    };
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, index, count, onChange]);

  if (index === null) return null;
  const photo = photos[index];

  const step = (delta: number) => onChange((index + delta + count) % count);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Wedding photo viewer"
      onClick={() => onChange(null)}
      className="fixed inset-0 z-[200] flex items-center justify-center bg-[#1B1714]/95 p-4 backdrop-blur-sm sm:p-8"
    >
      <button
        ref={closeRef}
        type="button"
        onClick={() => onChange(null)}
        aria-label="Close photo"
        className="absolute right-5 top-5 z-20 flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-white/10 text-2xl text-white hover:bg-white/20 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#C9A227]"
      >
        ×
      </button>

      {count > 1 && (
        <button
          type="button"
          onClick={(event) => {
            event.stopPropagation();
            step(-1);
          }}
          aria-label="Previous photo"
          className="absolute left-3 z-20 flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-2xl text-white hover:bg-white/20 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#C9A227] sm:left-6"
        >
          ‹
        </button>
      )}

      <div
        className="flex max-h-full w-full max-w-5xl flex-col items-center"
        onClick={(event) => event.stopPropagation()}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={photo.src}
          alt={photo.alt}
          className="max-h-[78vh] max-w-full rounded-sm object-contain shadow-2xl"
        />
        <p className="mt-5 text-center font-serif text-sm italic text-white/80">{photo.alt}</p>
        <p className="mt-2 text-[10px] uppercase tracking-[0.3em] text-white/45">
          {index + 1} of {count}
        </p>
      </div>

      {count > 1 && (
        <button
          type="button"
          onClick={(event) => {
            event.stopPropagation();
            step(1);
          }}
          aria-label="Next photo"
          className="absolute right-3 z-20 flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-2xl text-white hover:bg-white/20 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#C9A227] sm:right-6"
        >
          ›
        </button>
      )}
    </div>
  );
}
