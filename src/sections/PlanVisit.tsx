import { Button } from "@/components/ui/button";
import { ArrowRight, Clock, Users, Car, HeartHandshake } from "lucide-react";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";

const visitSteps = [
  {
    number: "01",
    title: "Arrive at 10:30 AM Sunday",
    description:
      "Our doors open 30 minutes early. Friendly greeters will welcome you and help you find your seat.",
    icon: Clock,
  },
  {
    number: "02",
    title: "Come Exactly as You Are",
    description:
      "No dress code. We're a warm, multicultural family — you'll feel at home from the first moment.",
    icon: HeartHandshake,
  },
  {
    number: "03",
    title: "Kids & Youth Are Welcome",
    description:
      "Dedicated programs for children and youth run simultaneously with the main adult service.",
    icon: Users,
  },
  {
    number: "04",
    title: "Free Parking Available",
    description:
      "Ample free parking is available at our London location. Contact us if you need specific directions.",
    icon: Car,
  },
];

export default function PlanVisit() {
  const { ref, isVisible } = useScrollAnimation<HTMLElement>();

  return (
    <section id="visit" ref={ref} className="bg-white py-12 md:py-16 lg:py-24 ">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 ">
        {/* Header */}
        <div
          className={`text-center mb-8 md:mb-12 lg:mb-16 transition-all duration-500  ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
          }`}
        >
          <p className="text-[#1A8A7A] text-xs md:text-sm font-semibold tracking-wider uppercase mb-2 md:mb-3">
            First Time?
          </p>
          <h2 className="font-display text-2xl sm:text-3xl md:text-4xl lg:text-5xl text-church-dark font-bold">
            Plan Your <span className="text-church-green">Visit</span>
          </h2>
        </div>

        {/* Content Grid */}
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-16 items-center ">
          {/* Image */}
          <div
            className={`relative transition-all duration-700 ${
              isVisible
                ? "opacity-100 translate-x-0"
                : "opacity-0 -translate-x-8"
            }`}
            style={{ transitionDelay: "200ms" }}
          >
            <div className="relative rounded-2xl overflow-hidden shadow-xl img-zoom">
              <img
                src="/plan-visit.jpg"
                alt="People greeting at church"
                className="w-full h-[300px] sm:h-[350px] lg:h-[450px] object-cover"
              />
            </div>
          </div>

          {/* Steps */}
          <div
            className={`transition-all duration-700 ${
              isVisible
                ? "opacity-100 translate-x-0"
                : "opacity-0 translate-x-8"
            }`}
            style={{ transitionDelay: "400ms" }}
          >
            <div className="grid sm:grid-cols-2 gap-4 md:gap-6">
              {visitSteps.map((step, index) => (
                <div
                  key={index}
                  className="group p-4 md:p-5 rounded-xl bg-church-cream hover:bg-church-green/5 transition-all duration-300 cursor-pointer hover:shadow-md"
                >
                  <div className="flex items-center gap-2 mb-2">
                    <step.icon className="w-4 h-4 text-church-green group-hover:scale-110 transition-transform" />
                    <span className="font-display text-lg md:text-xl text-church-green font-bold">
                      {step.number}
                    </span>
                  </div>
                  <h3 className="font-display text-sm md:text-base font-bold text-church-dark mb-1 md:mb-2 group-hover:text-church-green transition-colors">
                    {step.title}
                  </h3>
                  <p className="text-gray-600 text-xs md:text-sm leading-relaxed">
                    {step.description}
                  </p>
                </div>
              ))}
            </div>

            {/* CTA Button */}
            <div className="mt-6 md:mt-8">
              <Button className="w-full bg-church-green hover:bg-church-green-dark text-white py-5 md:py-6 transition-all hover:scale-[1.02] hover:shadow-lg">
                Plan My Visit
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
