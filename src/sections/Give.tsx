import GivePaymentForm from "@/components/GivePaymentForm";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";

export default function Give() {
  const { ref, isVisible } = useScrollAnimation<HTMLElement>();

  return (
    <section
      id="give"
      ref={ref}
      className="bg-gradient-to-b from-[#102723] to-[#0D1F1B] py-12 md:py-16 lg:py-24"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-start">
          {/* Left Content */}
          <div
            className={`transition-all duration-700 ${
              isVisible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-8"
            }`}
          >
            <p className="text-church-gold text-[12px] font-bold tracking-[0.16em] leading-[20px] uppercase mb-2 opacity-80">
              SUPPORT THE VISION
            </p>
            <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold mb-6">
              <span className="text-white">Give with a</span>
              <br />
              <span className="text-church-gold">Cheerful Heart</span>
            </h2>
            <p className="text-white/65 leading-relaxed max-w-md text-sm md:text-base">
              Your generosity fuels our mission to bring hope, healing, and
              community to our city and beyond. Every gift makes a lasting
              impact.
            </p>
          </div>

          <div
            className={`transition-all duration-700 ${
              isVisible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-8"
            }`}
            style={{ transitionDelay: "200ms" }}
          >
            <GivePaymentForm />
          </div>
        </div>
      </div>
    </section>
  );
}
