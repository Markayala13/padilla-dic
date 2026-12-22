"use client";

import { useCallback, useState } from "react";
import dynamic from "next/dynamic";
import Image from "next/image";
import { ZoomIn } from "lucide-react";

export type GalleryPhoto = { src: string; alt: string };

// The viewer is only downloaded when a photo is opened.
const Lightbox = dynamic(() => import("@/components/Lightbox"), { ssr: false });

type Props = {
  photos: GalleryPhoto[];
  /** Grid columns on desktop. */
  columns?: 2 | 3 | 4;
};

const colClass = {
  2: "sm:grid-cols-2",
  3: "sm:grid-cols-2 lg:grid-cols-3",
  4: "grid-cols-2 md:grid-cols-3 lg:grid-cols-4",
} as const;

/**
 * Photo grid with a full-screen lightbox. In the lightbox photos can be
 * changed with a finger swipe (phone), the arrows, or the keyboard.
 */
export default function PhotoGallery({ photos, columns = 3 }: Props) {
  const [open, setOpen] = useState<number | null>(null);
  const close = useCallback(() => setOpen(null), []);

  if (photos.length === 0) return null;

  const gridCols = columns === 4 ? colClass[4] : `grid-cols-1 ${colClass[columns]}`;

  return (
    <>
      <div className={`grid ${gridCols} gap-3`}>
        {photos.map((photo, i) => (
          <button
            key={photo.src}
            type="button"
            onClick={() => setOpen(i)}
            className="group relative aspect-[4/3] overflow-hidden rounded-xl bg-gray-100 cursor-zoom-in"
            aria-label={`Open photo: ${photo.alt}`}
          >
            <Image
              src={photo.src}
              alt={photo.alt}
              fill
              sizes={
                columns === 4
                  ? "(max-width: 768px) 50vw, (max-width: 1024px) 33vw, 300px"
                  : "(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 400px"
              }
              className="object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <span className="absolute inset-0 flex items-center justify-center bg-black/0 transition-colors group-hover:bg-black/30">
              <span className="rounded-full border border-white/40 bg-white/20 p-2.5 opacity-0 backdrop-blur-sm transition-opacity group-hover:opacity-100">
                <ZoomIn size={20} className="text-white" />
              </span>
            </span>
          </button>
        ))}
      </div>

      {open !== null && (
        <Lightbox photos={photos} index={open} onChange={setOpen} onClose={close} />
      )}
    </>
  );
}
