import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

const services = [
  {
    number: "01",
    title: "Sunday Service",
    schedule: "EVERY SUNDAY • 10:30 AM",
    description:
      "Our flagship weekly gathering featuring powerful praise, worship, and a life-changing message.",
    featured: true,
  },
  {
    number: "02",
    title: "Bible Study",
    schedule: "WEDNESDAYS • 7:00 - 8:00 PM",
    description:
      "A midweek deep dive into the Word equipping you for living and spiritual growth.",
    featured: false,
  },
  {
    number: "03",
    title: "Prayer Meeting",
    schedule: "FRIDAYS • 10:30 AM",
    description:
      "Come together in prayer and fellowship, building presence with the family.",
    featured: false,
  },
  {
    number: "04",
    title: "Encounter Night",
    schedule: "MONTHLY • DATE ANNOUNCED",
    description:
      "A special monthly program for spiritual encounters, healing, and supernatural breakthroughs.",
    featured: false,
  },
];

export default function Services() {
  const { ref, isVisible } = useScrollAnimation<HTMLElement>();

  return (
    <section
      id="services"
      ref={ref}
      className="bg-gradient-to-b from-[#102723] to-[#0D1F1B] py-12 md:py-16 lg:py-24"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div
          className={`flex flex-col lg:flex-row lg:items-start lg:justify-between mb-8 md:mb-12 lg:mb-16 transition-all duration-500 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
          }`}
        >
          <div>
            <p className="text-[#0FA88A] text-[12px] font-bold tracking-[0.16em] leading-[20px] uppercase mb-2 opacity-80">
              GATHER WITH US
            </p>
            <h2 className="font-display text-[48px] max-sm:text-3xl leading-[56px] tracking-[-4%]  text-white font-bold">
              Our <span className="text-[#0FA88A]">Weekly</span>
              <br className="hidden sm:block" />
              Services
            </h2>
          </div>
          <p className="text-[#6B7673] mt-4 lg:mt-8 max-w-md text-sm md:text-base leading-relaxed">
            Every gathering is an encounter with God. Come as you are — leave
            transformed.
          </p>
        </div>

        {/* Service Cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 lg:gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className={`relative p-6 md:p-7 lg:p-8 transition-all duration-500 cursor-pointer shadow-[0_10px_30px_rgba(0,0,0,0.25)] ${
                service.featured
                  ? "bg-church-green text-white border-t-2 border-t-[#76E2CF]"
                  : "bg-[#132B26] text-white border border-white/5 hover:bg-[#17332D]"
              } ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
              style={{ transitionDelay: `${200 + index * 100}ms` }}
            >
              {/* Number */}
              <span
                className={`font-display text-2xl md:text-3xl font-bold ${
                  service.featured ? "text-white/50" : "text-[#0FA88A]"
                }`}
              >
                {service.number}-
              </span>

              {/* Content */}
              <h3 className="font-display text-lg md:text-xl lg:text-2xl font-bold mt-4 mb-5">
                {service.title}
              </h3>

              <p
                className={`text-[10px] md:text-xs font-semibold tracking-[0.14em] uppercase ${
                  service.featured ? "text-white/70" : "text-[#0FA88A]"
                }`}
              >
                {service.schedule}
              </p>

              <div
                className={`h-px w-full my-4 ${
                  service.featured ? "bg-white/25" : "bg-white/10"
                }`}
              />

              <p
                className={`text-xs md:text-sm leading-relaxed ${
                  service.featured ? "text-white/85" : "text-white/55"
                }`}
              >
                {service.description}
              </p>
            </div>
          ))}
        </div>

        <div
          className={`flex justify-center mt-10 md:mt-12 transition-all duration-500 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
          }`}
          style={{ transitionDelay: "750ms" }}
        >
          <Button className="bg-[#0FA88A] hover:bg-church-green-dark text-white px-8">
            Get Directions
            <ArrowRight className="w-4 h-4 ml-2" />
          </Button>
        </div>
      </div>
    </section>
  );
}
