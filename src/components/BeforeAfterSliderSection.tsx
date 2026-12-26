"use client";

import { useState } from "react";
import BeforeAfterSlider from "@/components/BeforeAfterSlider";

// Only pairs where before and after are clearly the SAME bathroom (checked
// photo by photo: same window, door, walls). Titles are the existing gallery
// titles. Note: "after-abril.jpeg" is the original (before) photo and
// "before-abril.jpeg" the finished one — the file names are swapped.
// Pairs NOT used here because the match is not clear (see report):
// before-8/after-8, before-5/after-5, before-6/after-6,
// after-abril-d/before-abril-c, before-abril-e/after-abril-f.
const existingPairs = [
  {
    title: "Custom Tile Shower",
    before: { src: "/images/before-7.jpeg", alt: "Custom tile shower project before the remodel" },
    after: { src: "/images/after-7.jpeg", alt: "Custom tile shower project after the remodel" },
    aspect: "3 / 4",
  },
  {
    title: "Barrier-Free Shower",
    before: { src: "/images/before-9.jpeg", alt: "Barrier-free shower project before the remodel" },
    after: { src: "/images/after-9.jpeg", alt: "Barrier-free shower project after the remodel" },
    aspect: "4 / 3",
    beforePosition: "center 60%",
  },
  {
    title: "Master Shower Remodel",
    before: { src: "/images/after-abril.jpeg", alt: "Master shower remodel before" },
    after: { src: "/images/before-abril.jpeg", alt: "Master shower remodel after" },
    aspect: "2 / 1",
  },
  {
    title: "Shower Remodel",
    before: { src: "/images/before-abril-k.jpeg", alt: "Shower remodel before" },
    after: { src: "/images/after-abril-l.jpeg", alt: "Shower remodel after" },
    aspect: "1 / 1",
  },
];

const newPairs = [
  { n: "01", title: "Open Living Area", aspect: "457 / 609", before: "Room before the remodel in Dallas–Fort Worth", after: "Finished open living area after the remodel in Dallas–Fort Worth" },
  { n: "02", title: "Living Room Remodel", aspect: "476 / 631", before: "Living room before the remodel in Dallas–Fort Worth", after: "Living room after the remodel in Dallas–Fort Worth" },
  { n: "03", title: "Kitchen Remodel", aspect: "489 / 641", before: "Kitchen before the remodel in Dallas–Fort Worth", after: "Kitchen after the remodel in Dallas–Fort Worth" },
  { n: "04", title: "Bathroom Remodel", aspect: "581 / 436", before: "Bathroom before the remodel in Dallas–Fort Worth", after: "Bathroom after the remodel in Dallas–Fort Worth" },
  { n: "05", title: "Tub and Shower Update", aspect: "434 / 575", before: "Bathroom with tub before the remodel in Dallas–Fort Worth", after: "Bathroom after the tub and shower update in Dallas–Fort Worth" },
  { n: "06", title: "Bathroom Rebuild", aspect: "593 / 445", before: "Bathroom during demolition in Dallas–Fort Worth", after: "Bathroom after the rebuild in Dallas–Fort Worth" },
  { n: "07", title: "Room Rebuild", aspect: "499 / 374", before: "Room during framing in Dallas–Fort Worth", after: "Finished room after the rebuild in Dallas–Fort Worth" },
  { n: "08", title: "Hall Bathroom", aspect: "592 / 444", before: "Hall bathroom before the remodel in Dallas–Fort Worth", after: "Hall bathroom after the remodel in Dallas–Fort Worth" },
  { n: "09", title: "Tub Surround", aspect: "542 / 712", before: "Tub surround before the remodel in Dallas–Fort Worth", after: "Tub surround after the remodel in Dallas–Fort Worth" },
  { n: "10", title: "Attic Bathroom", aspect: "705 / 529", before: "Attic bathroom before the remodel in Dallas–Fort Worth", after: "Attic bathroom after the remodel in Dallas–Fort Worth" },
  { n: "11", title: "Tub-to-Shower Conversion", aspect: "458 / 610", before: "Tub before the shower conversion in Dallas–Fort Worth", after: "Walk-in shower after the tub conversion in Dallas–Fort Worth" },
  { n: "12", title: "Shower Conversion", aspect: "639 / 479", before: "Bathroom before the shower conversion in Dallas–Fort Worth", after: "Bathroom after the shower conversion in Dallas–Fort Worth" },
  { n: "13", title: "Tub Replacement", aspect: "554 / 729", before: "Old tub surround before the remodel in Dallas–Fort Worth", after: "New shower after the tub replacement in Dallas–Fort Worth" },
  { n: "14", title: "Shower Remodel", aspect: "515 / 688", before: "Shower before the remodel in Dallas–Fort Worth", after: "Shower after the remodel in Dallas–Fort Worth" },
  { n: "15", title: "Guest Bath Shower", aspect: "517 / 690", before: "Guest bathroom before the remodel in Dallas–Fort Worth", after: "Guest bathroom shower after the remodel in Dallas–Fort Worth" },
  { n: "16", title: "Tile Shower", aspect: "412 / 550", before: "Shower before the tile remodel in Dallas–Fort Worth", after: "Tile shower after the remodel in Dallas–Fort Worth" },
  { n: "17", title: "Glass Shower", aspect: "627 / 627", before: "Shower before the glass enclosure in Dallas–Fort Worth", after: "Glass shower after the remodel in Dallas–Fort Worth" },
  { n: "18", title: "Kitchen Update", aspect: "599 / 449", before: "Kitchen before the remodel in Dallas–Fort Worth", after: "Kitchen after the remodel in Dallas–Fort Worth" },
  { n: "19", title: "Tub Bathroom", aspect: "728 / 545", before: "Bathroom with tub before the remodel in Dallas–Fort Worth", after: "Bathroom with tub after the remodel in Dallas–Fort Worth" },
  { n: "20", title: "Kitchen Finish", aspect: "531 / 398", before: "Kitchen before the remodel in Dallas–Fort Worth", after: "Kitchen after the remodel in Dallas–Fort Worth" },
].map((pair) => ({
  title: pair.title,
  aspect: pair.aspect,
  before: { src: `/images/ba-par-${pair.n}-antes.jpg`, alt: pair.before },
  after: { src: `/images/ba-par-${pair.n}-despues.jpg`, alt: pair.after },
}));

type Pair = {
  title: string;
  before: { src: string; alt: string };
  after: { src: string; alt: string };
  aspect: string;
  beforePosition?: string;
};

const pairs: Pair[] = [...existingPairs, ...newPairs];
const INITIAL_COUNT = 6;

export default function BeforeAfterSliderSection() {
  const [showAll, setShowAll] = useState(false);
  const visible = showAll ? pairs : pairs.slice(0, INITIAL_COUNT);

  return (
    <section id="before-after" className="bg-[#f8f5f6] py-16 md:py-24 scroll-mt-[140px] md:scroll-mt-[200px]">
      <div className="max-w-6xl mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-10 text-center">
          Before &amp; After
        </h2>
        <div className="grid gap-8 md:grid-cols-2 items-start">
          {visible.map((pair) => (
            <figure key={pair.title}>
              <BeforeAfterSlider
                before={pair.before}
                after={pair.after}
                aspect={pair.aspect}
                beforePosition={pair.beforePosition}
              />
              <figcaption className="mt-3 text-sm font-semibold text-gray-700">{pair.title}</figcaption>
            </figure>
          ))}
        </div>
        {!showAll && pairs.length > INITIAL_COUNT && (
          <div className="mt-10 flex justify-center">
            <button
              type="button"
              onClick={() => setShowAll(true)}
              className="inline-flex items-center justify-center bg-[#E07B00] hover:bg-[#B56000] text-white font-bold px-8 py-3.5 rounded-full text-base transition-colors"
            >
              Show More
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
