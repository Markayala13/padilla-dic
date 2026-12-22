"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";

type Props = {
  before: { src: string; alt: string };
  after: { src: string; alt: string };
  /** CSS aspect-ratio shared by both photos of the pair, e.g. "4 / 3". */
  aspect: string;
  /** Optional object-position per photo, to keep the subject in frame. */
  beforePosition?: string;
  afterPosition?: string;
};

/**
 * Drag (finger or mouse) to reveal the "After" photo over the "Before" photo.
 * touch-action: pan-y keeps vertical page scrolling working on phones: only a
 * mostly-horizontal drag moves the divider.
 */
export default function BeforeAfterSlider({
  before,
  after,
  aspect,
  beforePosition = "center",
  afterPosition = "center",
}: Props) {
  const [pos, setPos] = useState(50);
  const box = useRef<HTMLDivElement>(null);
  const drag = useRef<{ id: number; x: number; y: number; active: boolean } | null>(null);

  const setFromClientX = (clientX: number) => {
    const rect = box.current?.getBoundingClientRect();
    if (!rect) return;
    const pct = ((clientX - rect.left) / rect.width) * 100;
    setPos(Math.min(100, Math.max(0, pct)));
  };

  const onPointerDown = (e: React.PointerEvent) => {
    const isMouse = e.pointerType === "mouse";
    drag.current = { id: e.pointerId, x: e.clientX, y: e.clientY, active: isMouse };
    if (isMouse) {
      box.current?.setPointerCapture(e.pointerId);
      setFromClientX(e.clientX);
    }
  };

  const onPointerMove = (e: React.PointerEvent) => {
    const d = drag.current;
    if (!d || d.id !== e.pointerId) return;
    if (!d.active) {
      const dx = Math.abs(e.clientX - d.x);
      const dy = Math.abs(e.clientY - d.y);
      if (dx > 6 && dx > dy) {
        d.active = true;
        box.current?.setPointerCapture(e.pointerId);
      } else {
        return;
      }
    }
    setFromClientX(e.clientX);
  };

  const end = () => {
    drag.current = null;
  };

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowLeft") setPos((p) => Math.max(0, p - 5));
    else if (e.key === "ArrowRight") setPos((p) => Math.min(100, p + 5));
    else if (e.key === "Home") setPos(0);
    else if (e.key === "End") setPos(100);
    else return;
    e.preventDefault();
  };

  return (
    <div
      ref={box}
      className="relative w-full select-none overflow-hidden rounded-xl bg-gray-100 cursor-ew-resize"
      style={{ aspectRatio: aspect, touchAction: "pan-y" }}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={end}
      onPointerCancel={end}
    >
      <Image
        src={before.src}
        alt={before.alt}
        fill
        draggable={false}
        sizes="(max-width: 768px) 100vw, 600px"
        className="object-cover pointer-events-none"
        style={{ objectPosition: beforePosition }}
      />
      <div className="absolute inset-0" style={{ clipPath: `inset(0 0 0 ${pos}%)` }}>
        <Image
          src={after.src}
          alt={after.alt}
          fill
          draggable={false}
          sizes="(max-width: 768px) 100vw, 600px"
          className="object-cover pointer-events-none"
          style={{ objectPosition: afterPosition }}
        />
      </div>

      <span className="pointer-events-none absolute top-3 left-3 bg-gray-700 px-2 py-1 text-xs font-bold uppercase tracking-wide text-white">
        Before
      </span>
      <span className="pointer-events-none absolute top-3 right-3 bg-[#E07B00] px-2 py-1 text-xs font-bold uppercase tracking-wide text-white">
        After
      </span>

      {/* Divider + handle */}
      <div
        className="pointer-events-none absolute inset-y-0 w-0.5 -translate-x-1/2 bg-white shadow-[0_0_6px_rgba(0,0,0,0.4)]"
        style={{ left: `${pos}%` }}
      />
      <button
        type="button"
        role="slider"
        aria-label="Drag to compare before and after"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={Math.round(pos)}
        onKeyDown={onKeyDown}
        className="absolute top-1/2 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white text-[#E07B00] shadow-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E07B00]"
        style={{ left: `${pos}%` }}
      >
        <ChevronLeft size={16} />
        <ChevronRight size={16} />
      </button>
    </div>
  );
}
