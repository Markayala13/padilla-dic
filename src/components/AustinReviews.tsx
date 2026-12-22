"use client";

import { useRef } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, Star } from "lucide-react";
import { m as motion } from "framer-motion";
import { GOOGLE_REVIEWS_URL } from "@/lib/site";

const reviews = [
  {
    author: "Lisa Durr",
    rating: 5,
    text: "Prestige did a wonderful professional job on my kitchen backsplash. They were helpful and patient with me throughout the entire process. I would hire them again for my next tile job.",
  },
  {
    author: "Carolina Lopez",
    rating: 5,
    text: "If you're looking for a reliable bathroom remodeling company in the DFW area, Padilla's Prestige Remodeling is a great choice. They helped us redesign our shower, installed everything perfectly, and made the whole process smooth and stress-free.",
  },
  {
    author: "Roger Darnell",
    rating: 5,
    text: "My bathroom floor had to be replaced. He completely reframed the floor and made new. He was able to come on short notice. Did a really good job for a reasonable price. He did the sheet rock and painted bathroom. He installed the bathroom sink and completed the job to my wife and my satisfaction.",
  },
  {
    author: "Justice Armstrong",
    rating: 5,
    text: "For tile work and full room remodels, Mr. Padilla and his team are true professionals. They renovated my bathroom and repaired exterior siding, delivering clean lines, solid construction, and long-lasting quality.",
  },
  {
    author: "Steph",
    rating: 5,
    text: "Mr. Padilla and his team did an excellent job installing vinyl siding on our home in Richardson. The work was clean, straight, and properly secured. They paid close attention to detail and made sure everything was well sealed. The house looks updated and professionally finished. Highly recommended.",
  },
  {
    author: "Isarahi Lopez",
    rating: 5,
    text: "We hired Padilla's Prestige Remodeling for a full bathroom remodel in Carrollton, and the tile work was outstanding. The team paid great attention to detail, waterproofing, and clean finishes. Everything was done professionally and on schedule. Highly recommend them!",
  },
];

function StarRow({ count }: { count: number }) {
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: 5 }).map((_, i) => (
        <motion.div
          key={i}
          initial={{ scale: 0, opacity: 0 }}
          whileInView={{ scale: 1, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ type: "spring" as const, stiffness: 300, damping: 15, delay: i * 0.06 }}
        >
          <Star size={14} className={i < count ? "text-[#E07B00] fill-[#E07B00]" : "text-gray-200 fill-gray-200"} />
        </motion.div>
      ))}
    </div>
  );
}

export default function AustinReviews() {
  const track = useRef<HTMLDivElement>(null);
  const scrollByCard = (dir: 1 | -1) => {
    const el = track.current;
    if (!el) return;
    const card = el.querySelector<HTMLElement>("[data-review-card]");
    const step = card ? card.offsetWidth + 20 : el.clientWidth * 0.8;
    el.scrollBy({ left: dir * step, behavior: "smooth" });
  };

  return (
    <section id="reviews" className="bg-white py-16 md:py-24">
      <div className="max-w-7xl mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10"
        >
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">
              Dallas, TX Customer Reviews
            </h2>
            <div className="flex items-center gap-3">
              <div className="flex gap-0.5">
                {[1,2,3,4,5].map((i) => (
                  <Star key={i} size={18} className="text-[#E07B00] fill-[#E07B00]" />
                ))}
              </div>
              <span className="text-gray-600 text-sm">4.8 out of 5</span>
            </div>
          </div>
        </motion.div>

        {/* Swipeable carousel: native horizontal scroll with snap (finger swipe on phones) */}
        <div className="relative">
          <div
            ref={track}
            className="flex gap-5 overflow-x-auto snap-x snap-mandatory scroll-smooth pb-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
            aria-label="Customer reviews"
          >
            {reviews.map((r) => (
              <article
                key={r.author}
                data-review-card
                className="snap-start shrink-0 w-[85%] sm:w-[calc(50%-10px)] lg:w-[calc(33.333%-14px)] border border-gray-100 p-6 rounded-xl bg-white shadow-sm flex flex-col"
              >
                <div className="flex items-center gap-2 mb-1">
                  <Image src="/images/google-g.svg" alt="Google" width={20} height={20} className="h-5 w-5" />
                  <StarRow count={r.rating} />
                </div>
                <p className="text-sm text-gray-700 leading-relaxed mt-3 mb-4 flex-1">
                  &ldquo;{r.text}&rdquo;
                </p>
                <span className="text-sm font-semibold text-gray-900">{r.author}</span>
              </article>
            ))}
          </div>
          <div className="flex justify-center gap-3 mt-4">
            <button
              type="button"
              aria-label="Previous reviews"
              onClick={() => scrollByCard(-1)}
              className="w-10 h-10 rounded-full border border-gray-200 flex items-center justify-center text-gray-600 hover:border-[#E07B00] hover:text-[#E07B00] transition-colors"
            >
              <ChevronLeft size={18} />
            </button>
            <button
              type="button"
              aria-label="Next reviews"
              onClick={() => scrollByCard(1)}
              className="w-10 h-10 rounded-full border border-gray-200 flex items-center justify-center text-gray-600 hover:border-[#E07B00] hover:text-[#E07B00] transition-colors"
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="flex flex-col sm:flex-row items-center justify-center gap-3 mt-10"
        >
          <a
            href={GOOGLE_REVIEWS_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 border border-[#E07B00] text-[#E07B00] hover:bg-[#E07B00] hover:text-white font-bold px-8 py-4 rounded-full text-sm transition-colors"
          >
            Read all our reviews on Google
          </a>
          <a
            href={GOOGLE_REVIEWS_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-[#E07B00] hover:bg-[#B56000] text-white font-bold px-8 py-4 rounded-full text-sm transition-colors shadow-lg"
          >
            ⭐ Leave Us a Review
          </a>
        </motion.div>

      </div>
    </section>
  );
}
