import { useScrollAnimation } from '@/hooks/useScrollAnimation';
import { toHashHref } from "@/lib/router";

const tickerItems = [
  { label: 'NEW HERE? PLAN YOUR VISIT', href: toHashHref("/visit") },
  { label: 'SUNDAY SERVICE • 10:30 AM', href: toHashHref("/services") },
  { label: 'LONDON • SARNIA • TILLSONBURG • ST. THOMAS', href: toHashHref("/locations") },
  { label: 'MIDWEEK BIBLE STUDY • WEDNESDAY 7PM', href: toHashHref("/services") },
  { label: 'ENCOUNTER NIGHT • MONTHLY PROGRAM', href: toHashHref("/services") },
  { label: 'PRAYER MEETING • FRIDAYS', href: toHashHref("/services") },
];

export default function InfoTicker() {
  const { ref, isVisible } = useScrollAnimation<HTMLDivElement>();

  return (
    <div 
      id="ticker"
      ref={ref}
      className={`bg-church-green py-2.5 md:py-3 overflow-hidden transition-all duration-500 ${
        isVisible ? 'opacity-100' : 'opacity-0'
      }`}
    >
      <div className="flex animate-ticker whitespace-nowrap hover:pause">
        {[...tickerItems, ...tickerItems, ...tickerItems].map((item, index) => (
          <a
            key={index}
            href={item.href}
            className="inline-flex items-center text-white text-[10px] sm:text-xs md:text-sm font-medium tracking-wide px-4 sm:px-6 hover:text-white/80 transition-colors group"
          >
            <span className="w-1.5 h-1.5 bg-church-gold rounded-full mr-2 sm:mr-3 group-hover:scale-125 transition-transform" />
            <span className="group-hover:underline underline-offset-2">{item.label}</span>
          </a>
        ))}
      </div>
    </div>
  );
}
