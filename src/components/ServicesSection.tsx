"use client";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { m as motion } from "framer-motion";

// One card per published service (9): photo, name and link to its own page.
// The list comes from src/lib/services.ts via the home page (see page.tsx),
// so it always matches the service pages, the nav menus and the footer.
export type ServiceCard = {
  name: string;
  href: string;
  /** Hero photo of the service. Missing only until its photos are added. */
  image?: { src: string; alt: string };
};

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12 } },
};

const cardVariants = {
  hidden: { opacity: 0, y: 70, scale: 0.95 },
  visible: {
    opacity: 1, y: 0, scale: 1,
    transition: { type: "spring" as const, stiffness: 70, damping: 18 },
  },
};

const headingVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0 },
};

export default function ServicesSection({ services }: { services: ServiceCard[] }) {
  return (
    <section id="services" className="bg-[#f8f5f6] py-16 md:py-24">
      <div className="max-w-7xl mx-auto px-4">

        <motion.div
          variants={headingVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-3">Services We Offer</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Bathroom remodeling, showers, flooring, kitchens, interiors and home additions across Dallas–Fort Worth — done by our own team, with waterproofing done right.
          </p>
        </motion.div>

        {/* 9 cards: 1 column on phones, 2 on tablets, 3 + 3 + 3 on desktop */}
        <motion.ul
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.05 }}
          className="flex flex-wrap justify-center gap-6"
        >
          {services.map((service) => (
            <motion.li
              key={service.href}
              variants={cardVariants}
              whileHover={{ y: -12, transition: { type: "spring", stiffness: 400, damping: 25 } }}
              data-service-card
              className="group relative overflow-hidden bg-white shadow-sm hover:shadow-2xl transition-shadow duration-500 w-full sm:w-[calc((100%-1.5rem)/2)] lg:w-[calc((100%-3rem)/3)]"
            >
              <Link href={service.href} className="block h-full">
                <div className="h-56 overflow-hidden relative">
                  {service.image ? (
                    <Image
                      src={service.image.src}
                      alt={service.image.alt}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                  ) : (
                    <div className="absolute inset-0 flex items-center justify-center bg-[#f0f0f0]">
                      <Image
                        src="/images/logo-padilla.png"
                        alt="Padilla Prestige Remodeling"
                        width={110}
                        height={110}
                        className="rounded-full opacity-80"
                      />
                    </div>
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-[#E07B00] transition-colors duration-300">{service.name}</h3>
                  <span className="inline-flex items-center gap-2 text-sm font-semibold text-[#E07B00] group-hover:gap-3 transition-all">
                    View Service <ArrowRight size={15} />
                  </span>
                </div>
                <div className="absolute bottom-0 left-0 h-0.5 w-0 bg-[#E07B00] group-hover:w-full transition-all duration-500" />
              </Link>
            </motion.li>
          ))}
        </motion.ul>

      </div>
    </section>
  );
}
