import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";

type EventType = "WEEKLY" | "MONTHLY" | "SPECIAL";

const events: Array<{
  day: string;
  month: string;
  title: string;
  meta: string;
  description: string;
  type: EventType;
}> = [
  {
    day: "30",
    month: "MAR",
    title: "Sunday Worship Service",
    meta: "10:30 AM • London HQ • All Branches",
    description:
      "Our flagship weekly gathering. Expect powerful praise, Spirit-filled worship, and a life-changing message from the Word of God. All branches hold service simultaneously.",
    type: "WEEKLY",
  },
  {
    day: "02",
    month: "APR",
    title: "Midweek Bible Study",
    meta: "7:00 - 8:00 PM • All Location",
    description:
      "A focused midweek deep dive into God's Word. Practical, engaging, and equipping you for everyday life. Bring your Bible or Bible app and come ready to grow.",
    type: "WEEKLY",
  },
  {
    day: "04",
    month: "APR",
    title: "Friday Prayer Meeting",
    meta: "7:00 - 8:00 PM • London HQ",
    description:
      "Corporate prayer that moves mountains. Join us as we press into God's presence together. A powerful way to close out the week and carry God's strength into the weekend.",
    type: "WEEKLY",
  },
  {
    day: "12",
    month: "APR",
    title: "Encounter Night",
    meta: "7:00 PM • Approx 2 hrs • London HQ",
    description:
      "A monthly special gathering for deep spiritual encounters, healing, and prophetic ministry. Come expecting a personal breakthrough — God shows up every time.",
    type: "MONTHLY",
  },
  {
    day: "18",
    month: "APR",
    title: "Good Friday Service",
    meta: "10:00 AM • Approx 90 mins • All Location",
    description:
      "A reflective and powerful service commemorating the crucifixion and sacrifice of Jesus Christ. A deeply moving gathering that sets the tone for Easter weekend.",
    type: "SPECIAL",
  },
  {
    day: "20",
    month: "APR",
    title: "Easter Sunday Celebration",
    meta: "10:00 AM • Approx 90 mins • All Location",
    description:
      "Celebrate the resurrection of Jesus Christ with the full Giants Cathedral family! Expect an explosive service of praise, joy, and a powerful Easter message.",
    type: "SPECIAL",
  },
];

const EVENT_TYPE_STYLES: Record<EventType, { topBar: string; pill: string }> = {
  WEEKLY: {
    topBar: "bg-[#0FA88A]",
    pill: "bg-[#0FA88A]/10 text-[#0FA88A]",
  },
  MONTHLY: {
    topBar: "bg-church-gold",
    pill: "bg-church-gold/20 text-church-gold",
  },
  SPECIAL: {
    topBar: "bg-church-dark",
    pill: "bg-church-dark/10 text-church-dark",
  },
};

export default function Events() {
  const { ref, isVisible } = useScrollAnimation<HTMLElement>();

  return (
    <section
      id="events"
      ref={ref}
      className="bg-church-cream py-12 md:py-16 lg:py-24"
    >
      <div className="max-w-[1120px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div
          className={`text-center mb-10 md:mb-12 lg:mb-16 transition-all duration-500 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
          }`}
        >
          <p className="text-[#0FA88A] text-[12px] font-bold tracking-[0.16em] leading-[20px] uppercase mb-2 opacity-80">
            WHAT'S COMING
          </p>
          <h2 className="font-display text-2xl sm:text-3xl md:text-4xl lg:text-5xl text-church-dark font-bold">
            Upcoming <span className="text-[#0FA88A]">Events</span>
          </h2>
        </div>

        {/* Events Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-7 mb-10 md:mb-12">
          {events.map((event, index) => (
            <div
              key={index}
              className={`bg-white border border-black/5 shadow-xs transition-all duration-500 ${
                isVisible
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-8"
              }`}
              style={{ transitionDelay: `${200 + index * 100}ms` }}
            >
              <div
                className={`h-1 w-full ${EVENT_TYPE_STYLES[event.type].topBar}`}
              />

              <div className="p-6">
                {/* Date & Type */}
                <div className="flex justify-between items-start mb-4">
                  <div className="flex items-baseline gap-2">
                    <span className="font-display text-3xl font-bold text-church-dark">
                      {event.day}
                    </span>
                    <span className="text-xs text-gray-500 font-semibold">
                      {event.month}
                    </span>
                  </div>
                  <span
                    className={`px-2.5 py-1 text-[10px] font-semibold rounded ${EVENT_TYPE_STYLES[event.type].pill}`}
                  >
                    {event.type}
                  </span>
                </div>

                {/* Content */}
                <h3 className="font-display text-base md:text-lg font-bold text-church-dark mb-2">
                  {event.title}
                </h3>
                <p className="text-xs font-medium mb-3">
                  {event.meta.split("•").map((part, metaIndex) => {
                    const value = part.trim();
                    if (!value) return null;

                    const isTime = /(\bAM\b|\bPM\b)/i.test(value);
                    const isDuration =
                      /\b(approx|mins?|minutes?|hrs?|hours?)\b/i.test(value);

                    const textClass = isTime
                      ? "text-gray-500"
                      : isDuration
                        ? "text-[#D4880A]"
                        : "text-[#0FA88A]";

                    return (
                      <span key={`${event.title}-meta-${metaIndex}`}>
                        {metaIndex > 0 && (
                          <span className="text-gray-400 mx-1.5">•</span>
                        )}
                        <span className={textClass}>{value}</span>
                      </span>
                    );
                  })}
                </p>
                <p className="text-gray-600 text-xs md:text-sm leading-relaxed">
                  {event.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div
          className={`text-center transition-all duration-500 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
          }`}
          style={{ transitionDelay: "800ms" }}
        >
          <Button className="bg-[#0FA88A] hover:bg-[#0FA88A]-dark text-white px-10">
            See All Events
            <ArrowRight className="w-4 h-4 ml-2" />
          </Button>
        </div>
      </div>
    </section>
  );
}
