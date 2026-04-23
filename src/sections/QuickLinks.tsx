import { ArrowRight } from "lucide-react";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { toHashHref } from "@/lib/router";

const quickLinks = [
  {
    number: "01",
    title: "New here?",
    description: "Everything you need to know before your first Sunday with us",
    cta: "PLAN YOUR VISIT",
    href: toHashHref("/visit"),
  },
  {
    number: "02",
    title: "Watch Sermons",
    description: "Stream powerful messages from our pastor anytime, anywhere",
    cta: "WATCH NOW",
    href: toHashHref("/sermons"),
  },
  {
    number: "03",
    title: "Give Online",
    description:
      "Support the vision. Your generosity makes an enormous difference.",
    cta: "GIVE TODAY",
    href: toHashHref("/give"),
  },
];

export default function QuickLinks() {
  const { ref, isVisible } = useScrollAnimation<HTMLElement>();

  return (
    <section ref={ref} className=" py-1 l bg-[#0C2320] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-0 md:gap-8 lg:gap-0 h-full">
          {quickLinks.map((link, index) => (
            <div
              key={index}
              className={` p-6 md:p-8 border-[#081A17] border-x-[1px] transition-all duration-500 card-lift py-16 ${
                isVisible
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-8"
              }`}
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              <span className="font-display text-4xl md:text-5xl lg:text-6xl text-[#C8E8E2] font-bold group-hover:text-church-green/40 transition-colors">
                {link.number}
              </span>
              <h3 className="font-display text-xl md:text-2xl text-white font-bold mt-4 mb-3 group-hover:text-church-green transition-colors">
                {link.title}
              </h3>
              <p className="text-[#606A68] mb-6 leading-relaxed text-sm md:text-base">
                {link.description}
              </p>
              <a
                href={link.href}
                className="inline-flex items-center text-[#0FA88A] font-semibold text-sm tracking-[2%] leading-[24px] hover:gap-4 gap-2 transition-all group/link"
              >
                {link.cta}
                <ArrowRight className="w-4 h-4 transition-transform group-hover/link:translate-x-1" />
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
