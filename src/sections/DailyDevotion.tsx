import { Button } from "@/components/ui/button";
import { ArrowRight, Share2, Bookmark } from "lucide-react";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { useState } from "react";

export default function DailyDevotion() {
  const { ref, isVisible } = useScrollAnimation<HTMLElement>();
  const [isBookmarked, setIsBookmarked] = useState(false);
  const [showShareToast, setShowShareToast] = useState(false);

  const handleShare = async () => {
    const verse =
      '"Your word is a lamp to my feet and a light to my path." - Psalm 119:105';

    if (navigator.share) {
      try {
        await navigator.share({
          title: "Daily Devotion - Giants Cathedral",
          text: verse,
        });
      } catch {
        // User cancelled
      }
    } else {
      // Fallback: copy to clipboard
      navigator.clipboard.writeText(verse);
      setShowShareToast(true);
      setTimeout(() => setShowShareToast(false), 2000);
    }
  };

  return (
    <section ref={ref} className="bg-[#C8E8E2] py-10 sm:py-12 md:py-16 lg:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div
          className={`flex flex-col gap-5 md:flex-row md:items-end md:justify-between md:gap-8 mb-6 sm:mb-8 md:mb-12 transition-all duration-500 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
          }`}
        >
          <div className="max-w-2xl">
            <p className="text-church-green text-sm leading-6 font-semibold uppercase mb-1">
              Daily Devotion
            </p>
            <h2 className="font-display text-3xl leading-tight sm:text-4xl md:text-[48px] md:leading-[56px] text-church-dark font-bold">
              Start Everyday With{" "}
              <span className="text-[#0FA88A] sm:block">Open Heavens</span>
            </h2>
          </div>
          <Button
            className={`w-full sm:w-fit md:shrink-0 bg-[#0FA88A] hover:bg-church-green-dark text-white transition-all hover:scale-105 ${
              isVisible ? "opacity-100" : "opacity-0"
            }`}
            style={{ transitionDelay: "200ms" }}
          >
            Read Today's Devotional
            <ArrowRight className="w-4 h-4 ml-2" />
          </Button>
        </div>

        {/* Bible Verse Card */}
        <div
          className={`relative transition-all duration-700 py-3 sm:py-6 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
          style={{ transitionDelay: "300ms" }}
        >
          {/* Inner Content */}
          <div
            className="relative z-10 mx-auto w-full max-w-[920px] h-[250px] min-[400px]:h-[290px] sm:h-[420px] md:h-[520px] overflow-hidden text-center px-3 sm:px-5 bg-[length:100%_100%] md:bg-cover bg-center bg-no-repeat"
            style={{
              backgroundImage: "url('/Union.png')",
            }}
          >
            {/* Action Buttons */}
            <div className="absolute top-7 right-8 min-[400px]:top-9 min-[400px]:right-10 sm:top-1/4 sm:right-[12%] flex gap-2 z-20">
              <button
                onClick={() => setIsBookmarked(!isBookmarked)}
                className={`p-2 sm:p-3 rounded-full transition-all ${
                  isBookmarked
                    ? "bg-church-gold text-white"
                    : "bg-white/10 text-white/60 hover:bg-white/20 hover:text-white"
                }`}
                aria-label={isBookmarked ? "Remove bookmark" : "Add bookmark"}
              >
                <Bookmark
                  className="w-4 h-4 sm:w-5 sm:h-5"
                  fill={isBookmarked ? "currentColor" : "none"}
                />
              </button>
              <button
                onClick={handleShare}
                className="p-2 sm:p-3 rounded-full bg-white/10 text-white/60 hover:bg-white/20 hover:text-white transition-all"
                aria-label="Share verse"
              >
                <Share2 className="w-4 h-4 sm:w-5 sm:h-5" />
              </button>
            </div>

            <div className="relative px-7 pt-16 pb-8 min-[400px]:px-10 min-[400px]:pt-20 sm:px-6 sm:py-8 md:px-10 md:py-12 lg:px-16 lg:py-16 h-full flex flex-col justify-center">
              <p className="font-display text-base min-[400px]:text-lg sm:text-xl md:text-2xl lg:text-3xl xl:text-4xl text-white italic leading-relaxed mb-3 sm:mb-4 md:mb-6">
                "Your word is a lamp to my feet and a light to my path."
              </p>
              <p className="text-church-green font-semibold text-sm sm:text-base md:text-lg">
                Psalm 119:105
              </p>
            </div>
          </div>
        </div>

        {/* Share Toast */}
        {showShareToast && (
          <div className="fixed bottom-4 left-1/2 -translate-x-1/2 bg-church-dark text-white px-4 py-2 rounded-lg shadow-lg z-50 animate-fade-in-up">
            Copied to clipboard!
          </div>
        )}
      </div>
    </section>
  );
}
