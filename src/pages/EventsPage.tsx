import * as React from "react";
import { ArrowRight, BadgeCheck, Clock3, MapPin } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { toHashHref } from "@/lib/router";
import { cn } from "@/lib/utils";

type EventType = "WEEKLY" | "MONTHLY" | "SPECIAL";
type EventFilter = "ALL" | EventType | "YOUTH";

const eventFilters: Array<{ label: string; value: EventFilter }> = [
  { label: "All Events", value: "ALL" },
  { label: "Weekly", value: "WEEKLY" },
  { label: "Monthly", value: "MONTHLY" },
  { label: "Special", value: "SPECIAL" },
  { label: "Youth & Kids", value: "YOUTH" },
];

const heroStats = [
  { value: "4", label: "Weekly Services" },
  { value: "4+", label: "Locations" },
  { value: "12", label: "Encounter Nights / Year" },
  { value: "∞", label: "Reasons To Come" },
] as const;

const upcomingEvents = [
  {
    day: "30",
    month: "MAR",
    title: "Sunday Worship Service",
    meta: "10:30 AM • London HQ • All Branches",
    description:
      "Our flagship weekly gathering. Expect powerful praise, Spirit-filled worship, and a life-changing message from the Word of God. All branches hold service simultaneously.",
    type: "WEEKLY" as EventType,
    isNew: true,
  },
  {
    day: "02",
    month: "APR",
    title: "Midweek Bible Study",
    meta: "7:00 - 8:00 PM • All Location",
    description:
      "A focused midweek deep dive into the Word of God. Practical, engaging, and equipping you for everyday life. Bring your Bible or Bible app and come ready to grow.",
    type: "WEEKLY" as EventType,
    isNew: true,
  },
  {
    day: "04",
    month: "APR",
    title: "Friday Prayer Meeting",
    meta: "7:00 - 8:00 PM • London HQ",
    description:
      "Corporate prayer that moves mountains. Join us as we press into God's presence together. God strengthens us and carries us into the weekend.",
    type: "WEEKLY" as EventType,
    isNew: true,
  },
  {
    day: "12",
    month: "APR",
    title: "Encounter Night",
    meta: "7:00 PM • Approx 2 hrs • London HQ",
    description:
      "A monthly special gathering for deep spiritual encounters, healing, and prophetic ministry. Come expecting a personal breakthrough - God shows up every time.",
    type: "MONTHLY" as EventType,
    isNew: false,
  },
  {
    day: "18",
    month: "APR",
    title: "Good Friday Service",
    meta: "10:00 AM • Approx 90 mins • All Location",
    description:
      "A reflective and powerful service commemorating the crucifixion and sacrifice of Jesus Christ. A deeply moving gathering that sets the tone for Easter weekend.",
    type: "SPECIAL" as EventType,
    isNew: false,
  },
  {
    day: "20",
    month: "APR",
    title: "Easter Sunday Celebration",
    meta: "10:00 AM • Approx 90 mins • All Location",
    description:
      "Celebrate the resurrection of Jesus Christ with the full Giants Cathedral family. Expect an explosive service of praise, joy, and a powerful Easter message.",
    type: "SPECIAL" as EventType,
    isNew: false,
  },
] as const;

const weeklyServices = [
  {
    number: "01-",
    title: "Sunday Service",
    schedule: "EVERY SUNDAY • 10:30 AM",
    description:
      "Our flagship weekly gathering. Expect powerful praise, the Word of God, and a life-changing message in a worship atmosphere where giants are awakened.",
    featured: true,
  },
  {
    number: "02-",
    title: "Bible Study",
    schedule: "WEDNESDAYS • 7:00 - 8:00 PM",
    description:
      "A midweek deep dive into God's Word equipping you for everyday living and spiritual growth.",
    featured: false,
  },
  {
    number: "03-",
    title: "Prayer Meeting",
    schedule: "FRIDAYS • 10:30 AM",
    description:
      "Corporate prayer that moves mountains. Come press into God's presence with the family.",
    featured: false,
  },
  {
    number: "04-",
    title: "Encounter Night",
    schedule: "MONTHLY • DATE ANNOUNCED",
    description:
      "A special monthly program for deep spiritual encounters, healing, and supernatural breakthrough.",
    featured: false,
  },
] as const;

const eventTypeStyles: Record<
  EventType,
  { badge: string; meta: string; topBorder: string }
> = {
  WEEKLY: {
    badge: "bg-[#dff2ec] text-[#65b5a3]",
    meta: "text-[#63af9f]",
    topBorder: "border-t-[#5eb6a4]",
  },
  MONTHLY: {
    badge: "bg-[#f8eee0] text-[#d1a14b]",
    meta: "text-[#cc9840]",
    topBorder: "border-t-[#d6a048]",
  },
  SPECIAL: {
    badge: "bg-[#edf0ee] text-[#7d8984]",
    meta: "text-[#697470]",
    topBorder: "border-t-[#122e2a]",
  },
};

function EventCard({ event }: { event: (typeof upcomingEvents)[number] }) {
  const styles = eventTypeStyles[event.type];

  return (
    <article
      className={cn(
        "min-h-[240px] border border-[#eef2ef] border-t-[6px] bg-[#fcfcfb] px-4 py-5 sm:px-5",
        styles.topBorder,
      )}
    >
      <div className="flex items-start justify-between gap-4">
        <div className="flex min-w-0 items-end gap-2">
          <span className="font-display text-[2rem] font-bold leading-none text-[#16342f]">
            {event.day}
          </span>
          <span className="pb-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#90a09b]">
            {event.month}
          </span>
        </div>

        <span
          className={cn(
            "shrink-0 rounded-[3px] px-2 py-1 text-[8px] font-semibold uppercase tracking-[0.16em]",
            styles.badge,
          )}
        >
          {event.type}
        </span>
      </div>

      <h3 className="mt-4 font-sans text-[15px] font-semibold leading-5 text-[#173632]">
        {event.title}
      </h3>

      <p
        className={cn(
          "mt-3 text-[11px] font-medium leading-4 tracking-[-0.01em]",
          styles.meta,
        )}
      >
        {event.meta}
      </p>

      <p className="mt-4 text-[12px] leading-[1.8] text-[#6c7f7a] sm:leading-[1.9]">
        {event.description}
      </p>
    </article>
  );
}

export default function EventsPage() {
  const [activeFilter, setActiveFilter] = React.useState<EventFilter>("ALL");

  const filteredEvents = upcomingEvents.filter((event) => {
    if (activeFilter === "ALL") return true;
    if (activeFilter === "YOUTH") return false;
    return event.type === activeFilter;
  });

  const encounterCalendarUrl =
    "https://calendar.google.com/calendar/render?action=TEMPLATE&text=Encounter+Night+-+Giants+Cathedral&details=Monthly+special+service+at+Giants+Cathedral&location=London%2C+Ontario";

  return (
    <div className="w-full overflow-hidden bg-[#f7faf8] text-[#173632]">
      <div className="w-full overflow-hidden bg-white">
        <section className="w-full min-w-0 bg-[#102723] xl:grid xl:grid-cols-[57%_43%]">
          <div className="relative min-w-0 overflow-hidden px-5 py-12 sm:px-10 sm:py-14 md:px-12 lg:px-16 lg:py-20 xl:px-20">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_16%_18%,rgba(86,176,156,0.08),transparent_24%),radial-gradient(circle_at_78%_72%,rgba(214,160,72,0.06),transparent_18%)]" />

            <div className="relative w-full max-w-[540px]">
              <p className="font-condensed text-[14px] font-bold uppercase tracking-[2%] leading-[24px] text-[#C8E8E2]">
                What&apos;s Happening
              </p>

              <h1 className="mt-2 font-display text-[3.45rem] font-bold leading-[0.94] tracking-[0] text-[#f7f4ef] min-[380px]:text-[4rem] sm:text-[5rem] sm:leading-[0.95] lg:text-[96px] lg:leading-[104px]">
                Event &amp;
                <br />
                Calendar
              </h1>

              <p className="mt-6 max-w-[470px] text-[15px] leading-7 text-[#9baaa5] sm:mt-8 sm:text-[18px] sm:leading-[30px] lg:text-[#61716b]">
                From weekly gatherings to special programs - there&apos;s always
                something happening at Giants Cathedral. Find an event and join
                the family.
              </p>

              <div className="mt-10 grid w-full max-w-[649px] grid-cols-2 gap-x-5 gap-y-6 sm:mt-16 sm:grid-cols-4 sm:gap-6">
                {heroStats.map((stat) => (
                  <div key={stat.label}>
                    <div className="font-display text-[36px] font-bold leading-none text-[#D4880A] sm:text-[48px]">
                      {stat.value}
                    </div>
                    <p className="mt-2 text-[9px] font-semibold uppercase leading-4 tracking-[0.08em] text-[#95a29f] sm:leading-6 lg:text-[#606A68]">
                      {stat.label}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="relative min-h-[260px] w-full min-w-0 sm:min-h-[340px] xl:min-h-[560px]">
            <img
              src="/sermon-featured.jpg"
              alt="Members enjoying fellowship at Giants Cathedral"
              className="absolute inset-0 h-full w-full object-cover object-[72%_center]"
            />
            <div className="absolute inset-y-0 left-[-4%] hidden w-[44%] bg-[linear-gradient(90deg,#102723_0%,rgba(16,39,35,0.94)_22%,rgba(16,39,35,0.62)_52%,rgba(16,39,35,0.18)_82%,rgba(16,39,35,0)_100%)] xl:block" />
            <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(16,39,35,0.08)_0%,rgba(16,39,35,0.03)_38%,rgba(16,39,35,0.14)_100%)]" />
          </div>
        </section>

        <section className="w-full border-b border-[#edf2ef] bg-[#F0FAF7]">
          <div className="mx-auto grid w-full min-w-0 max-w-[1180px] gap-8 px-4 py-10 sm:px-6 sm:py-14 md:px-8 lg:grid-cols-[minmax(0,480px)_minmax(0,1fr)] lg:items-center lg:gap-14 lg:px-10 lg:py-16">
            <div className="relative mx-auto w-full max-w-[480px] overflow-hidden rounded-[14px] shadow-[0_18px_40px_rgba(14,36,31,0.08)] lg:mx-0">
              <span className="absolute left-4 top-4 z-10 rounded-sm bg-[#d6a048] px-3 py-1 font-condensed text-[9px] font-semibold uppercase tracking-[0.16em] text-[#173632]">
                Feature Event
              </span>

              <img
                src="/about-worship.jpg"
                alt="Congregation worshipping during Encounter Night"
                className="aspect-[4/3] h-auto w-full object-cover object-[46%_36%] sm:aspect-auto sm:h-[470px]"
              />
              <div className="absolute bottom-4 left-4 flex items-end gap-1 rounded-md bg-[#173632] px-3 py-2 text-white shadow-lg">
                <span className="font-display text-[26px] font-bold leading-none">
                  30
                </span>
                <span className="pb-1 text-[9px] font-semibold uppercase tracking-[0.14em] text-white/78">
                  Mar
                </span>
              </div>
            </div>

            <div className="min-w-0 max-w-[720px]">
              <div className="bg-[#FEF8EC]  w-[140px] flex items-center justify-center rounded-[4px]">
                <p className="font-condensed text-[14px] font-medium uppercase tracking-[2%] leading-[24px] text-[#7A4A10] p-l-[4px] p-r-[4px] p-t-[8px] p-b-[8px]">
                  Monthly Special
                </p>
              </div>

              <h2 className="mt-4 font-display text-4xl font-bold leading-[1.02] tracking-normal text-[#16342f] sm:text-[3rem] sm:leading-[0.95] lg:text-[3.35rem]">
                Encounter <span className="text-[#55b4a1]">Night</span>
              </h2>

              <p className="mt-5 max-w-[650px] text-[14px] leading-[26px] text-[#606A68]">
                A powerful monthly gathering set apart for deep spiritual
                encounters, healing, prophetic ministry, and supernatural
                breakthrough. This is not your average service - come expecting
                a personal encounter with God.
              </p>

              <div className="mt-7 space-y-3">
                {[
                  {
                    icon: Clock3,
                    text: "Saturday, April 12 • 7:00 PM • approximately 2 hours",
                  },
                  {
                    icon: MapPin,
                    text: "London HQ • London, Ontario",
                  },
                  {
                    icon: BadgeCheck,
                    text: "Free Entry • All are welcome • No registration required",
                  },
                ].map((detail) => (
                  <div
                    key={detail.text}
                    className="flex items-start gap-3 px-0 py-2 sm:items-center sm:px-4 sm:py-3"
                  >
                    <div className="flex h-[32px] w-[32px] shrink-0 items-center justify-center rounded-[8px] bg-[#C8E8E2] text-[#0D1F1C]">
                      <detail.icon className="h-4 w-4" />
                    </div>
                    <p className="text-[12px] font-medium leading-5 text-[#617570] sm:text-[13px]">
                      {detail.text}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                <Button
                  asChild
                  className="h-[48px] w-full rounded-md bg-[#4fb29d] px-[16px] py-[8px] text-[16px] font-medium leading-[22px] text-white hover:bg-[#3f9f8c] sm:w-auto"
                >
                  <a href={toHashHref("/visit")} className=" ">
                    Plan Your Visit
                  </a>
                </Button>

                <Button
                  asChild
                  variant="outline"
                  className="h-[48px] w-full rounded-md border-[#0FA88A] bg-transparent px-[16px] py-[8px] text-[16px] font-medium leading-[22px] text-[#0FA88A] hover:bg-[#f6faf8] sm:w-auto"
                >
                  <a
                    href={encounterCalendarUrl}
                    target="_blank"
                    rel="noreferrer"
                  >
                    Add To Calendar
                  </a>
                </Button>
              </div>
            </div>
          </div>
        </section>

        <section id="upcoming-events" className="w-full">
          <div className="mx-auto w-full min-w-0 max-w-[1180px] px-4 pt-5 sm:px-6 md:px-8 lg:px-10">
            <div className="border-b border-[#ebf1ee]">
              <div className="flex flex-wrap gap-x-5 gap-y-3 pb-4 sm:gap-x-7">
                {eventFilters.map((filter) => {
                  const isActive = activeFilter === filter.value;

                  return (
                    <button
                      key={filter.value}
                      type="button"
                      onClick={() => setActiveFilter(filter.value)}
                      className={cn(
                        "relative pb-2 font-condensed text-[14px] font-semibold uppercase tracking-[2%] leading-[24px] transition-colors",
                        isActive
                          ? "text-[#55b4a1]"
                          : "text-[#9aa8a4] hover:text-[#55b4a1]",
                      )}
                    >
                      {filter.label}
                      <span
                        className={cn(
                          "absolute inset-x-0 bottom-0 h-[2px] bg-[#55b4a1] transition-opacity",
                          isActive ? "opacity-100" : "opacity-0",
                        )}
                      />
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="pt-12">
              <h2 className="font-display text-4xl font-bold leading-[1.02] tracking-normal text-[#16342f] sm:text-[3rem] sm:leading-[0.95]">
                Upcoming <span className="text-[#55b4a1]">Events</span>
              </h2>

              {filteredEvents.length > 0 ? (
                <div className="mt-10 grid min-w-0 gap-5 md:grid-cols-2 xl:grid-cols-3">
                  {filteredEvents.map((event) => (
                    <EventCard
                      key={`${event.day}-${event.title}`}
                      event={event}
                    />
                  ))}
                </div>
              ) : (
                <div className="mt-10 border border-[#e7eeeb] bg-[#fbfbfa] px-6 py-8 text-[13px] text-[#6c7f7a] ">
                  Youth &amp; Kids events will appear here when they are
                  announced.
                </div>
              )}
            </div>
          </div>
        </section>

        <section className="mt-12 w-full bg-[#102b26] sm:mt-16">
          <div className="mx-auto w-full min-w-0 max-w-[1180px] px-4 py-12 sm:px-6 sm:py-16 md:px-8 lg:px-10 lg:py-20">
            <div className="grid min-w-0 gap-6 lg:grid-cols-[minmax(0,0.72fr)_minmax(0,1.28fr)] lg:items-start">
              <div>
                <p className="font-condensed text-[14px] font-bold uppercase tracking-[2%] leading-[24px] text-[#4fb29d]">
                  Gather With Us
                </p>
                <h2 className="mt-4 font-display text-4xl font-bold leading-[1.02] tracking-normal text-white sm:text-[3rem] sm:leading-[0.95]">
                  Our <span className="text-[#0FA88A]">Weekly</span> Services
                </h2>
              </div>

              <p className="max-w-[560px] text-[15px] leading-[1.8] text-white/50 lg:justify-self-end lg:text-[16px] lg:leading-[1.9] lg:text-white/40">
                Every gathering is an encounter with God. Come as you are and
                leave transformed.
              </p>
            </div>

            <div className="mt-12 grid min-w-0 gap-4 md:grid-cols-2 xl:grid-cols-4">
              {weeklyServices.map((service) => (
                <article
                  key={service.number}
                  className={cn(
                    "min-h-[250px] border px-5 py-6",
                    service.featured
                      ? "border-t-[#60bba8] bg-[#0A7A64] border-0 border-t-[6px] text-white"
                      : "border-[#193a34] bg-[#0C2320] text-white",
                  )}
                >
                  <div
                    className={cn(
                      "font-display text-[22px] font-bold leading-none",
                      service.featured ? "text-white" : "text-[#4fb29d]",
                    )}
                  >
                    {service.number}
                  </div>

                  <h3 className="mt-8 font-sans text-[16px] font-semibold text-white">
                    {service.title}
                  </h3>

                  <div
                    className={cn(
                      "mt-4 h-px w-full",
                      service.featured ? "bg-white/28" : "bg-[#2a4d46]",
                    )}
                  />

                  <p
                    className={cn(
                      "mt-3 text-[10px] font-semibold uppercase tracking-[0.12em]",
                      service.featured ? "text-white/72" : "text-[#6fb7a7]",
                    )}
                  >
                    {service.schedule}
                  </p>

                  <p
                    className={cn(
                      "mt-5 text-[12px] leading-[1.8]",
                      service.featured ? "text-white/84" : "text-white/42",
                    )}
                  >
                    {service.description}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="flex w-full items-center justify-center bg-[#C8E8E2]">
          <div className="mx-auto flex w-full min-w-0 max-w-[1180px] flex-col gap-8 px-4 py-12 sm:px-6 sm:py-14 md:px-8 lg:flex-row lg:items-center lg:justify-between lg:px-10 lg:py-16">
            <div className="max-w-[440px]">
              <p className="font-condensed text-[10px] font-bold uppercase tracking-[0.16em] text-[#4fb29d]">
                Stay In The Loop
              </p>
              <h2 className="mt-4 font-display text-4xl font-bold leading-tight text-[#16342f] sm:text-[48px] sm:leading-[56px]">
                Never Miss An Event
              </h2>
              <p className="mt-4 text-[13px] leading-[1.85] text-[#697d78]">
                Subscribe and get upcoming events, announcements, and Open
                Heavens devotional delivered to your inbox every week.
              </p>
            </div>

            <form
              className="flex w-full max-w-[430px] flex-col gap-3 sm:flex-row"
              onSubmit={(event) => event.preventDefault()}
            >
              <label htmlFor="event-newsletter" className="sr-only">
                Your email address
              </label>
              <Input
                id="event-newsletter"
                type="email"
                placeholder="Your email address"
                className="h-[48px] rounded-md border-[#d0dfda] bg-[#C0D4D0] px-[8px] py-[16px] text-[16px] text-[#606A68] placeholder:text-[#98a8a3]"
              />
              <Button
                type="submit"
                className="h-[48px] rounded-md bg-[#4fb29d] px-[8px] py-[16px] text-[14px] font-medium text-white hover:bg-[#3f9f8c] sm:w-auto"
              >
                Subscribe
                <ArrowRight className="h-4 w-4" />
              </Button>
            </form>
          </div>
        </section>
      </div>
    </div>
  );
}
