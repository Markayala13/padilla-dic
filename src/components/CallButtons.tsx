import { Phone } from "lucide-react";
import { PHONE_DISPLAY, PHONE_TEL } from "@/lib/site";

/** Call + free consultation buttons. The consultation button jumps to the
 *  consultation form rendered on the same page (#consultation). */
export default function CallButtons({ light = false }: { light?: boolean }) {
  return (
    <div className="flex flex-col sm:flex-row gap-3">
      <a
        href={PHONE_TEL}
        className={`inline-flex items-center justify-center gap-2 font-bold px-7 py-3.5 rounded-full text-base transition-colors ${
          light
            ? "bg-white text-[#E07B00] hover:bg-white/90"
            : "bg-[#E07B00] hover:bg-[#B56000] text-white"
        }`}
      >
        <Phone size={18} />
        Call {PHONE_DISPLAY}
      </a>
      <a
        href="#consultation"
        className={`inline-flex items-center justify-center font-semibold px-7 py-3.5 rounded-full text-base border transition-colors ${
          light
            ? "border-white text-white hover:bg-white hover:text-[#E07B00]"
            : "border-[#E07B00] text-[#E07B00] hover:bg-[#E07B00] hover:text-white"
        }`}
      >
        Free Consultation
      </a>
    </div>
  );
}
