import { Instagram, Facebook } from "lucide-react";
import { Image } from "@/components/ui/image";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { toHashHref } from "@/lib/router";

const navigationLinks = [
  { label: "About Us", to: "/about" },
  { label: "Services", to: "/services" },
  { label: "Sermons", to: "/sermons" },
  { label: "Events", to: "/events" },
  { label: "Blog", to: "/blog" },
  { label: "Plan A Visit", to: "/visit" },
  { label: "Give Online", to: "/give" },
];

const serviceTimes = [
  { day: "Sundays", time: "10:30 AM" },
  { day: "Wednesdays", time: "7:00 PM" },
  { day: "Fridays", time: "7:00 PM" },
  { day: "Encounter night", time: "Monthly" },
];

const contactLinks = [
  {
    label: "info@giantscathedralrccg.ca",
    href: "mailto:info@giantscathedralrccg.ca",
  },
  { label: "giantscathedralrccg.ca", href: "#" },
  { label: "Privacy Policy", href: "#" },
  { label: "PIPEDA Compliance", href: "#" },
];

// X (Twitter) Icon Component
const XIcon = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor">
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
  </svg>
);

export default function Footer() {
  const { ref } = useScrollAnimation<HTMLElement>();

  return (
    <footer
      ref={ref}
      className="bg-gradient-to-b to-[#102f29] from-[#0C2320] relative overflow-hidden"
    >
      {/* Large Watermark Text */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none overflow-hidden">
        <span className="font-sans text-[12vw] md:text-[10vw] font-bold text-[#606A68] whitespace-nowrap leading-[120%] tracking-[2%] opacity-15">
          GIANTSCATHEDRAL
        </span>
      </div>

      {/* Main Footer Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16 lg:py-20">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 lg:gap-8">
          {/* Brand Column */}
          <div className="col-span-2 md:col-span-1">
            {/* Logo */}
            <div className="mb-4 md:mb-6">
              <a
                href={toHashHref("/")}
                className="inline-flex transition-transform hover:scale-[1.02]"
              >
                <Image
                  src="/RCCG-GC-2-white_trimmed.png"
                  alt="RCCG Giants Cathedral"
                  className="h-14 w-auto bg-transparent md:h-16"
                  width="980"
                  height="394"
                />
              </a>
            </div>

            {/* Tagline */}
            <p className="text-white/60 text-xs md:text-sm leading-relaxed mb-4 md:mb-6">
              A home of All-Round Giants where the Giant in You is Awakened,
              Sharpened & Deployed for the Fulfilment of God's Purpose and
              Blessings to Humanity.
            </p>

            {/* Social Icons */}
            <div className="flex gap-3 md:gap-4">
              <a
                href="#"
                aria-label="Instagram"
                className="text-white/60 hover:text-white transition-colors hover:scale-110"
              >
                <Instagram className="w-4 h-4 md:w-5 md:h-5" />
              </a>
              <a
                href="#"
                aria-label="X (Twitter)"
                className="text-white/60 hover:text-white transition-colors hover:scale-110"
              >
                <XIcon className="w-4 h-4 md:w-5 md:h-5" />
              </a>
              <a
                href="#"
                aria-label="Facebook"
                className="text-white/60 hover:text-white transition-colors hover:scale-110"
              >
                <Facebook className="w-4 h-4 md:w-5 md:h-5" />
              </a>
            </div>
          </div>

          {/* Navigation Column */}
          <div>
            <h4 className="font-display font-bold text-white text-sm md:text-lg mb-3 md:mb-6">
              Navigation
            </h4>
            <ul className="space-y-2 md:space-y-3">
              {navigationLinks.map((link, index) => (
                <li key={index}>
                  <a
                    href={toHashHref(link.to)}
                    className="text-white/60 hover:text-white transition-colors text-xs md:text-sm"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Service Times Column */}
          <div>
            <h4 className="font-display font-bold text-white text-sm md:text-lg mb-3 md:mb-6">
              Service Times
            </h4>
            <ul className="space-y-2 md:space-y-3">
              {serviceTimes.map((service, index) => (
                <li key={index} className="text-white/60 text-xs md:text-sm">
                  {service.day} • {service.time}
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Column */}
          <div>
            <h4 className="font-display font-bold text-white text-sm md:text-lg mb-3 md:mb-6">
              Contact
            </h4>
            <ul className="space-y-2 md:space-y-3">
              {contactLinks.map((link, index) => (
                <li key={index}>
                  <a
                    href={link.href}
                    className="text-white/60 hover:text-white transition-colors text-xs md:text-sm"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="relative z-10 border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 md:py-6">
          <p className="text-white/40 text-xs md:text-sm text-center md:text-left">
            RCCG Giants Cathedral <span className="mx-1 md:mx-2">©</span> 2025
            All Rights Reserved
          </p>
        </div>
      </div>
    </footer>
  );
}
