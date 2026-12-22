import BeforeAfterSlider from "@/components/BeforeAfterSlider";

// Only pairs where before and after are clearly the SAME bathroom (checked
// photo by photo: same window, door, walls). Titles are the existing gallery
// titles. Note: "after-abril.jpeg" is the original (before) photo and
// "before-abril.jpeg" the finished one — the file names are swapped.
// Pairs NOT used here because the match is not clear (see report):
// before-8/after-8, before-5/after-5, before-6/after-6,
// after-abril-d/before-abril-c, before-abril-e/after-abril-f.
const pairs = [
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

export default function BeforeAfterSliderSection() {
  return (
    <section id="before-after" className="bg-[#f8f5f6] py-16 md:py-24">
      <div className="max-w-6xl mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-10 text-center">
          Before &amp; After
        </h2>
        <div className="grid gap-8 md:grid-cols-2 items-start">
          {pairs.map((pair) => (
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
      </div>
    </section>
  );
}
