import { Button } from "@/components/ui/button";
import { ArrowRight, Flame, BookOpen, Send, Globe } from "lucide-react";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";

const features = [
  {
    icon: Flame,
    title: "Awakened",
    description: "Igniting your God-given potential through the Holy Spirit",
  },
  {
    icon: BookOpen,
    title: "Sharpened",
    description: "Growing through the Word, discipleship, and community",
  },
  {
    icon: Send,
    title: "Deployed",
    description:
      "Sent out to fulfil God's purpose and be a blessing to humanity",
  },
  {
    icon: Globe,
    title: "Connected",
    description: "Part of a global RCCG family spanning 190+ nations worldwide",
  },
];

export default function About() {
  const { ref, isVisible } = useScrollAnimation<HTMLElement>();

  return (
    <section
      id="about"
      ref={ref}
      className="bg-church-cream py-12 md:py-16 lg:py-24"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-start">
          {/* Image */}
          <div
            className={`relative transition-all duration-700 ${
              isVisible
                ? "opacity-100 translate-x-0"
                : "opacity-0 -translate-x-8"
            }`}
          >
            <div className="relative rounded-2xl overflow-hidden">
              <img
                src="/about-worship.jpg"
                alt="People worshipping"
                className="w-full h-[520px] sm:h-[600px] lg:h-[680px] object-cover"
              />
            </div>
          </div>

          {/* Content */}
          <div
            className={`transition-all duration-700 delay-200 w-full max-w-xl ${
              isVisible
                ? "opacity-100 translate-x-0"
                : "opacity-0 translate-x-8"
            }`}
          >
            <p className="text-[#0FA88A] text-[12px] font-bold tracking-[0.16em] leading-[20px] uppercase mb-2 opacity-80">
              About Us
            </p>
            <h2 className="font-display text-[44px] sm:text-[52px] leading-[1.05] tracking-[-0.04em] text-church-dark font-bold mb-5">
              A Place Where
              <br />
              <span className="text-[#0FA88A]">Giants</span> Are Made
            </h2>
            <p className="text-gray-600 leading-[26px] tracking-[0] mb-10 text-[16px]">
              Giants Cathedral is a vibrant, Spirit-filled parish of the
              Redeemed Christian Church of God (RCCG), one of the
              fastest-growing churches in the world. We are a multicultural
              family united by faith, purpose, and love — committed to building
              all-round champions for God.
            </p>

            {/* Feature Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-10">
              {features.map((feature, index) => (
                <div
                  key={index}
                  className={`p-6 bg-[#D6F0EB] border border-[#C7E6DF] border-l-4 border-l-[#0FA88A] ${
                    isVisible
                      ? "opacity-100 translate-y-0"
                      : "opacity-0 translate-y-4"
                  }`}
                  style={{ transitionDelay: `${400 + index * 100}ms` }}
                >
                  <div className="flex items-center gap-3 mb-3">
                    <feature.icon className="w-5 h-5 text-[#0A7A64]" />
                    <h4 className="font-display font-bold text-[#0A7A64] text-lg">
                      {feature.title}
                    </h4>
                  </div>
                  <p className="text-sm text-[#0A7A64] leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              ))}
            </div>

            <div className="flex justify-center">
              <Button className="bg-church-green hover:bg-church-green-dark text-white px-10">
                Learn Our Story
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
