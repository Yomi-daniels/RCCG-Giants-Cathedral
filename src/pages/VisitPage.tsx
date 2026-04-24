import * as React from "react";
import {
  ArrowRight,
  HeartHandshake,
  Plus,
  Shield,
  Sparkles,
  Users,
  X,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { toHashHref } from "@/lib/router";
import { cn } from "@/lib/utils";

const expectationTimeline = [
  {
    number: "1",
    time: "10:00 AM - Doors Open",
    title: "Arrival & Welcome",
    description:
      "Our greeters will meet you from the parking lot and help you find your way in. First-time guests are always given a warm, no-pressure welcome.",
  },
  {
    number: "2",
    time: "10:30 AM - Praise Begins",
    title: "Praise & Worship",
    description:
      "We begin with heartfelt worship, spirit-filled praise, and room for you to participate at your own pace.",
  },
  {
    number: "3",
    time: "11:00 AM",
    title: "The Message",
    description:
      "Expect a practical, Bible-based message that speaks to everyday life. The tone is life-giving, encouraging, and never condemning.",
  },
  {
    number: "4",
    time: "12:00 PM",
    title: "Altar Call & Prayer",
    description:
      "There is always space to respond, receive prayer, or simply reflect. Our prayer team is available for anyone who wants support.",
  },
  {
    number: "5",
    time: "After Service",
    title: "Fellowship & Connection",
    description:
      "After service, stay for conversation and meet the family. No one will pressure you or make you feel uncomfortable.",
  },
] as const;

const kidsCards = [
  {
    title: "Little Giants (0-4)",
    description:
      "A safe nursery environment with trusted caregivers for babies and toddlers.",
    icon: HeartHandshake,
  },
  {
    title: "Kids Church (5-11)",
    description:
      "Bible stories, games, and worship tailored for primary school children.",
    icon: Sparkles,
  },
  {
    title: "Youth (12-17)",
    description:
      "An energetic, relevant program for teenagers exploring faith and purpose.",
    icon: Users,
  },
  {
    title: "Safe & Secure",
    description:
      "All volunteers are background-checked and our check-in flow helps protect every child.",
    icon: Shield,
  },
] as const;

const visitChecklist = [
  {
    number: "01",
    title: "Arrive at 10:30 AM Sunday",
    description:
      "Our doors open 30 minutes early. Friendly greeters will welcome you and help you find your seat.",
  },
  {
    number: "02",
    title: "Come Exactly as You Are",
    description:
      "No dress code. We are a warm, multicultural family and you will feel at home from your first moment here.",
  },
  {
    number: "03",
    title: "Kids & Youth Are Welcome",
    description:
      "Dedicated programs for children and youth run during the main adult service.",
  },
  {
    number: "04",
    title: "Free Parking Available",
    description:
      "Ample free parking is available at our London location. Contact us if you need specific directions.",
  },
] as const;

const faqItems = [
  {
    id: "register",
    question: "Do I need to register before coming?",
    answer:
      "You do not need to register. You can simply walk in any Sunday at 10:30 AM. Filling out our RSVP helps us give you a more personal welcome and lets us know you are coming.",
  },
  {
    id: "denomination",
    question: "Is there a specific denomination or belief I need to hold?",
    answer:
      "Not at all. Whether you are a lifelong Christian, just exploring faith, or somewhere in between, you are genuinely welcome here. We believe in meeting people where they are.",
  },
  {
    id: "giving",
    question: "Will I be asked to give money?",
    answer:
      "No one is pressured to give. If you are visiting, our hope is simply that you encounter God, feel at home, and get to know the church family at your own pace.",
  },
  {
    id: "family",
    question: "Can I bring my whole family?",
    answer:
      "Absolutely. Giants Cathedral is a church for the whole family, and we love welcoming children, youth, parents, grandparents, and first-time guests together.",
  },
  {
    id: "doubts",
    question: "What if I am not a Christian or have doubts?",
    answer:
      "You are still welcome. You do not need to have everything figured out before coming. Bring your questions, your doubts, and your curiosity. We are glad to meet you as you are.",
  },
] as const;

const locationOptions = [
  "London HQ",
  "Sarnia",
  "Tillsonburg",
  "St. Thomas",
  "Not Sure Yet",
] as const;

const serviceOptions = [
  "Sunday Worship Service",
  "Midweek Bible Study",
  "Friday Prayer Meeting",
  "Encounter Night",
  "Not Sure Yet",
] as const;

const lightLabelClassName =
  "font-condensed text-[11px] font-bold uppercase tracking-[0.14em] text-[#6ea99f] sm:text-[12px]";

const darkLabelClassName =
  "font-condensed text-[11px] font-bold uppercase tracking-[0.14em] text-white/55 sm:text-[12px]";

const darkInputClassName =
  "mt-2 h-12 w-full min-w-0 rounded-md border border-white/10 bg-white/5 text-white placeholder:text-white/32 focus-visible:ring-[#d49a1e] sm:h-[50px]";

function RevealSection({
  children,
  className,
  ...props
}: React.ComponentProps<"section">) {
  const { ref, isVisible } = useScrollAnimation<HTMLElement>({
    threshold: 0.08,
  });

  return (
    <section
      ref={ref}
      className={cn(
        "transition-all duration-700",
        isVisible ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0",
        className,
      )}
      {...props}
    >
      {children}
    </section>
  );
}

export default function VisitPage() {
  const [selectedLocation, setSelectedLocation] = React.useState<
    string | undefined
  >();
  const [selectedService, setSelectedService] = React.useState<
    string | undefined
  >();
  const [consentChecked, setConsentChecked] = React.useState(false);
  const [openFaqs, setOpenFaqs] = React.useState<string[]>([
    "register",
    "denomination",
  ]);

  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  const toggleFaq = (faqId: string) => {
    setOpenFaqs((current) =>
      current.includes(faqId)
        ? current.filter((item) => item !== faqId)
        : [...current, faqId],
    );
  };

  return (
    <div className="bg-white text-[#18322d]">
      <section className="bg-[#071d19]">
        <div className="relative min-h-[520px] overflow-hidden sm:min-h-[600px] md:min-h-[640px] lg:min-h-[760px]">
          <img
            src="/plan-visit.jpg"
            alt="Members of the church warmly welcoming a first-time visitor"
            className="absolute inset-0 h-full w-full object-cover object-[62%_center] lg:object-[center_center]"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(90deg, rgba(15,44,38,0.98) 0%, rgba(11,36,31,0.97) 34%, rgba(10,34,30,0.95) 48%, rgba(10,34,30,0.82) 60%, rgba(10,34,30,0.48) 73%, rgba(10,34,30,0.14) 87%, rgba(10,34,30,0.04) 100%)",
            }}
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                "radial-gradient(circle at 0% 12%, rgba(31, 124, 106, 0.3) 0%, rgba(18, 72, 62, 0.16) 24%, rgba(7, 29, 25, 0) 56%)",
            }}
          />
          <div className="relative mx-auto flex min-h-[520px] max-w-7xl items-center px-5 py-12 sm:min-h-[600px] sm:px-8 sm:py-16 md:min-h-[640px] lg:min-h-[760px] lg:px-10">
            <div className="max-w-[620px]">
              <p className="font-condensed text-[12px] font-medium uppercase leading-[24px] tracking-[0] text-[#26b9a3]">
                first time here
              </p>
              <h1 className="mt-4 font-display text-[3.55rem] font-bold leading-[1.02] tracking-[0] text-white sm:text-[4.3rem] sm:leading-[0.98] lg:text-[6.1rem]">
                You&apos;re
                <br />
                Expected.
              </h1>
              <p className="mt-5 max-w-[36rem] text-[1rem] leading-[1.75] text-[#606A68] sm:mt-6 sm:text-[1.02rem] lg:text-[1.06rem]">
                No matter where you&apos;re coming from, you belong here.
                We&apos;ve been looking forward to meeting you. Here&apos;s
                everything you need to know about your first Sunday with us.
              </p>

              <div className="mt-8 flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
                <Button
                  type="button"
                  onClick={() => scrollToSection("visit-rsvp")}
                  className="h-12 w-full rounded-md bg-[#1ab196] px-6 text-sm font-medium text-white hover:bg-[#14957f] sm:w-auto"
                >
                  RSVP Your Visit
                  <ArrowRight className="h-4 w-4" />
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => scrollToSection("visit-expect")}
                  className="h-12 w-full rounded-md border-white/18 bg-transparent px-6 text-sm font-medium text-white hover:bg-white/10 hover:text-white sm:w-auto"
                >
                  What To Expect
                </Button>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-[#0A7A64]">
          <div className="mx-auto grid max-w-7xl items-start gap-5 px-5 py-6 sm:px-8 sm:py-7 lg:grid-cols-[1.2fr_0.8fr] lg:items-center lg:px-10">
            <blockquote className="font-display text-[1.45rem] font-bold leading-[1.18] tracking-[0] text-white sm:text-[2rem]">
              &quot;We don&apos;t care where you&apos;ve been. We only care
              where you&apos;re going.&quot;
            </blockquote>

            <div className="flex w-full max-w-[360px] items-center gap-3 rounded-md bg-[#0FA88A] px-4 py-4 text-white backdrop-blur-sm lg:justify-self-end">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white/14">
                <HeartHandshake className="h-5 w-5 text-[#FAE09A]" />
              </div>
              <div>
                <p className="mb-3 text-sm font-semibold">
                  Greeters will meet you
                </p>
                <p className="text-xs text-white/72">
                  From the parking lot to your seat.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <RevealSection
        id="visit-expect"
        className="scroll-mt-28 bg-white px-5 py-16 sm:px-8 md:py-20 lg:px-10 lg:py-24"
      >
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.82fr_1.18fr] lg:gap-16">
          <div className="max-w-none lg:max-w-[420px]">
            <p className={lightLabelClassName}>Your First Sunday</p>
            <h2 className="mt-4 font-display text-[2.35rem] font-bold leading-[1.02] tracking-[0] text-[#19312c] sm:text-[3.2rem] lg:text-[3.6rem]">
              What to Expect
            </h2>
            <p className="mt-5 text-[0.97rem] leading-[1.85] text-[#7d8a86] sm:text-[1rem]">
              A typical Sunday at Giants Cathedral lasts about 90 minutes and
              flows through worship, prayer, and a powerful message. Here is how
              the morning usually unfolds.
            </p>

            <div className="mt-8 border-l-4 border-[#36b29f] bg-[#dff4ef] px-5 py-5">
              <p className="font-display text-[1.15rem] italic leading-[1.65] text-[#2d6257]">
                &quot;For where two or three gather in my name, there am I with
                them.&quot;
              </p>
              <p className="mt-3 font-condensed text-[11px] font-bold uppercase tracking-[0.14em] text-[#2b9c89]">
                Matthew 18:20
              </p>
            </div>
          </div>

          <div className="relative">
            <div className="absolute bottom-0 left-[18px] top-3 hidden w-px bg-[#dcebe5] sm:block" />

            <div className="space-y-7">
              {expectationTimeline.map((item) => (
                <div
                  key={item.number}
                  className="relative grid gap-4 border-b border-[#e3ece8] pb-7 sm:grid-cols-[52px_1fr]"
                >
                  <div className="relative z-10 hidden sm:flex">
                    <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#19a88f] font-condensed text-[13px] font-bold text-white">
                      {item.number}
                    </div>
                  </div>

                  <div>
                    <div className="flex items-center gap-3 sm:hidden">
                      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#19a88f] font-condensed text-[13px] font-bold text-white">
                        {item.number}
                      </div>
                      <p className="font-condensed text-[11px] font-bold uppercase tracking-[0.14em] text-[#29b39d]">
                        {item.time}
                      </p>
                    </div>

                    <p className="hidden font-condensed text-[11px] font-bold uppercase tracking-[0.14em] text-[#29b39d] sm:block">
                      {item.time}
                    </p>
                    <h3 className="mt-2 text-[1.12rem] font-semibold text-[#203733]">
                      {item.title}
                    </h3>
                    <p className="mt-2 max-w-[560px] text-[0.95rem] leading-[1.82] text-[#7e8a86]">
                      {item.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </RevealSection>

      <RevealSection className="bg-[#dff4ef] px-5 py-16 sm:px-8 md:py-20 lg:px-10 lg:py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-[0.95fr_0.95fr] lg:gap-14">
          <div>
            <p className={lightLabelClassName}>For Your Family</p>
            <h2 className="mt-4 font-display text-[2.35rem] font-bold leading-[1.02] tracking-[0] text-[#19312c] sm:text-[3.15rem] lg:text-[3.55rem]">
              Your Kids Will
              <br />
              Love It Here
            </h2>
            <p className="mt-5 max-w-[520px] text-[0.96rem] leading-[1.85] text-[#6f847e] sm:text-[1rem]">
              While you are in the main service, your children are in safe, fun,
              and age-appropriate programs run by trusted, background-checked
              volunteers. You can worship freely knowing your family is cared
              for.
            </p>

            <div className="mt-8 grid gap-3 sm:grid-cols-2">
              {kidsCards.map((item) => {
                const Icon = item.icon;

                return (
                  <div
                    key={item.title}
                    className="border border-[#bfe3d9] bg-white px-4 py-4 shadow-[0_10px_30px_rgba(17,71,63,0.06)]"
                  >
                    <div className="flex items-center gap-2">
                      <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#e6f8f4] text-[#169f88]">
                        <Icon className="h-4 w-4" />
                      </div>
                      <h3 className="text-[1rem] font-semibold text-[#24403a]">
                        {item.title}
                      </h3>
                    </div>
                    <p className="mt-3 text-[0.9rem] leading-[1.75] text-[#728680]">
                      {item.description}
                    </p>
                  </div>
                );
              })}
            </div>

            <Button
              asChild
              className="mt-7 h-11 w-full rounded-md bg-[#16a58e] px-5 text-sm font-medium text-white hover:bg-[#138973] sm:w-auto"
            >
              <a href={toHashHref("/about")}>
                Learn Our Story
                <ArrowRight className="h-4 w-4" />
              </a>
            </Button>
          </div>

          <div className="relative aspect-[4/3] overflow-hidden shadow-[0_18px_50px_rgba(17,71,63,0.16)] sm:aspect-[16/10] lg:aspect-auto">
            <img
              src="/about-worship.jpg"
              alt="Children and families enjoying church community together"
              className="h-full min-h-[260px] w-full object-cover object-center sm:min-h-[320px] lg:min-h-[420px]"
            />
          </div>
        </div>
      </RevealSection>

      <RevealSection className="bg-white px-5 py-16 sm:px-8 md:py-20 lg:px-10 lg:py-24">
        <div className="mx-auto max-w-7xl">
          <div className="text-center">
            <p className={lightLabelClassName}>First Time?</p>
            <h2 className="mt-4 font-display text-[2.35rem] font-bold leading-[1.02] tracking-[0] text-[#19312c] sm:text-[3.2rem] lg:text-[3.6rem]">
              Plan Your Visit
            </h2>
          </div>

          <div className="mt-12 grid items-start gap-10 lg:grid-cols-[0.84fr_1.16fr] lg:gap-16">
            <div className="aspect-[4/3] overflow-hidden shadow-[0_16px_45px_rgba(19,49,44,0.14)] sm:aspect-[16/10] lg:aspect-auto">
              <img
                src="/plan-visit.jpg"
                alt="Guests arriving at church for Sunday service"
                className="h-full min-h-[250px] w-full object-cover object-[42%_center] sm:min-h-[320px] lg:min-h-[420px]"
              />
            </div>

            <div>
              <div className="grid gap-6 sm:grid-cols-2">
                {visitChecklist.map((item) => (
                  <div
                    key={item.number}
                    className="border-b border-[#e2ece7] pb-6 sm:min-h-[164px]"
                  >
                    <p className="font-condensed text-[12px] font-bold uppercase tracking-[0.14em] text-[#27b29d]">
                      {item.number}
                    </p>
                    <h3 className="mt-3 text-[1.12rem] font-semibold text-[#203733]">
                      {item.title}
                    </h3>
                    <p className="mt-3 text-[0.94rem] leading-[1.8] text-[#7c8a85]">
                      {item.description}
                    </p>
                  </div>
                ))}
              </div>

              <Button
                type="button"
                onClick={() => scrollToSection("visit-rsvp")}
                className="mt-8 h-11 w-full rounded-md bg-[#16a58e] text-sm font-medium text-white hover:bg-[#138973] sm:max-w-[340px]"
              >
                Plan My Visit
                <ArrowRight className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>
      </RevealSection>

      <RevealSection className="bg-white px-5 py-16 sm:px-8 md:py-20 lg:px-10 lg:py-24">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.78fr_1.22fr] lg:gap-16">
          <div className="max-w-none lg:max-w-[360px]">
            <p className={lightLabelClassName}>Common Questions</p>
            <h2 className="mt-4 font-display text-[2.35rem] font-bold leading-[1.02] tracking-[0] text-[#19312c] sm:text-[3.2rem] lg:text-[3.6rem]">
              Still Have
              <br />
              Questions?
            </h2>
            <p className="mt-5 text-[0.97rem] leading-[1.82] text-[#7d8a86]">
              Here are answers to the questions first-time visitors ask most. If
              yours is not here, just reach out. We are happy to help.
            </p>

            <Button
              asChild
              className="mt-7 h-11 w-full rounded-md bg-[#16a58e] px-5 text-sm font-medium text-white hover:bg-[#138973] sm:w-auto"
            >
              <a href={toHashHref("/about")}>
                Learn Our Story
                <ArrowRight className="h-4 w-4" />
              </a>
            </Button>
          </div>

          <div className="border-t border-[#dce7e2]">
            {faqItems.map((item) => {
              const isOpen = openFaqs.includes(item.id);

              return (
                <div key={item.id} className="border-b border-[#dce7e2] py-6">
                  <button
                    type="button"
                    onClick={() => toggleFaq(item.id)}
                    className="flex w-full items-start justify-between gap-4 text-left sm:gap-5"
                    aria-expanded={isOpen}
                  >
                    <span className="min-w-0 text-[1.04rem] font-medium leading-[1.6] text-[#213834] sm:text-[1.12rem]">
                      {item.question}
                    </span>
                    <span
                      className={cn(
                        "mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full border transition-colors",
                        isOpen
                          ? "border-[#7acdbc] text-[#2b9b88]"
                          : "border-[#c6d4cf] text-[#7f8a86]",
                      )}
                    >
                      {isOpen ? (
                        <X className="h-3.5 w-3.5" />
                      ) : (
                        <Plus className="h-3.5 w-3.5" />
                      )}
                    </span>
                  </button>

                  {isOpen ? (
                    <p className="mt-4 max-w-[780px] text-[0.96rem] leading-[1.85] text-[#7d8a86]">
                      {item.answer}
                    </p>
                  ) : null}
                </div>
              );
            })}
          </div>
        </div>
      </RevealSection>

      <RevealSection
        id="visit-rsvp"
        className="scroll-mt-28 relative overflow-hidden bg-[#071d19] px-5 py-16 sm:px-8 md:py-20 lg:px-10 lg:py-24"
      >
        <div className="pointer-events-none absolute bottom-0 left-0 right-0 overflow-hidden">
          <p className="translate-y-[28%] whitespace-nowrap text-center font-display text-[4rem] font-bold tracking-[0] text-white/[0.03] sm:text-[7rem] lg:text-[10rem] xl:text-[12rem]">
            GIANT CATHEDRAL
          </p>
        </div>

        <div className="relative mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.82fr_1.18fr] lg:gap-16">
          <div className="max-w-none lg:max-w-[360px]">
            <p className="font-condensed text-[12px] font-bold uppercase tracking-[0.16em] text-[#d49a1e]">
              Let Us Know
            </p>
            <h2 className="mt-4 font-display text-[2.35rem] font-bold leading-[1.02] tracking-[0] text-white sm:text-[3.2rem] lg:text-[3.6rem]">
              RSVP Your
              <br />
              First Visit
            </h2>
            <p className="mt-6 text-[0.97rem] leading-[1.85] text-white/46">
              Fill in the short form and we will be ready to give you a warm,
              personal welcome when you arrive. No obligation. We just want to
              make your first Sunday special.
            </p>
          </div>

          <form
            className="grid min-w-0 gap-5"
            onSubmit={(event) => {
              event.preventDefault();
            }}
          >
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="visit-first-name"
                  className={darkLabelClassName}
                >
                  First Name
                </label>
                <Input
                  id="visit-first-name"
                  placeholder="John"
                  className={darkInputClassName}
                />
              </div>
              <div>
                <label htmlFor="visit-last-name" className={darkLabelClassName}>
                  Last Name
                </label>
                <Input
                  id="visit-last-name"
                  placeholder="Doe"
                  className={darkInputClassName}
                />
              </div>
            </div>

            <div>
              <label htmlFor="visit-email" className={darkLabelClassName}>
                Email Address
              </label>
              <Input
                id="visit-email"
                type="email"
                placeholder="johndoe@example.com"
                className={darkInputClassName}
              />
            </div>

            <div>
              <label htmlFor="visit-phone" className={darkLabelClassName}>
                Phone Number (Optional)
              </label>
              <Input
                id="visit-phone"
                type="tel"
                placeholder="+1 (000) 000-0000"
                className={darkInputClassName}
              />
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className={darkLabelClassName}>Which Location</label>
                <Select
                  value={selectedLocation}
                  onValueChange={(value) => setSelectedLocation(value)}
                >
                  <SelectTrigger
                    className={cn(
                      "mt-2 w-full min-w-0 rounded-md border border-white/10 bg-white/5 text-white focus:ring-[#d49a1e]",
                      darkInputClassName,
                    )}
                  >
                    <SelectValue placeholder="Select a location" />
                  </SelectTrigger>
                  <SelectContent>
                    {locationOptions.map((option) => (
                      <SelectItem key={option} value={option}>
                        {option}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div>
                <label className={darkLabelClassName}>Which Service</label>
                <Select
                  value={selectedService}
                  onValueChange={(value) => setSelectedService(value)}
                >
                  <SelectTrigger
                    className={cn(
                      "mt-2 w-full min-w-0 rounded-md border border-white/10 bg-white/5 text-white focus:ring-[#d49a1e]",
                      darkInputClassName,
                    )}
                  >
                    <SelectValue placeholder="Select an option" />
                  </SelectTrigger>
                  <SelectContent>
                    {serviceOptions.map((option) => (
                      <SelectItem key={option} value={option}>
                        {option}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div>
              <label htmlFor="visit-notes" className={darkLabelClassName}>
                Notes / Prayer Requests
              </label>
              <Textarea
                id="visit-notes"
                placeholder="Special needs, questions, or anything you want us to know."
                className="mt-2 min-h-[132px] rounded-md border border-white/10 bg-white/5 text-white placeholder:text-white/32 focus-visible:ring-[#d49a1e]"
              />
            </div>

            <div className="grid grid-cols-[auto_1fr] items-start gap-3">
              <Checkbox
                id="visit-consent"
                checked={consentChecked}
                onCheckedChange={(checked) =>
                  setConsentChecked(checked === true)
                }
                className="mt-1 border-white/20 data-[state=checked]:border-[#d49a1e] data-[state=checked]:bg-[#d49a1e]"
              />
              <label
                htmlFor="visit-consent"
                className="text-[0.92rem] leading-[1.8] text-white/46"
              >
                I agree to the{" "}
                <a
                  href="#"
                  className="text-[#26b9a3] underline underline-offset-4"
                >
                  privacy policy
                </a>
                . My information will only be used to prepare for my visit and
                will not be shared with third parties. (PIPEDA compliant)
              </label>
            </div>

            <Button
              type="submit"
              className="h-12 w-full rounded-md bg-[#d49a1e] text-sm font-medium text-white hover:bg-[#ba8717] sm:h-14"
            >
              Submit RSVP
              <ArrowRight className="h-4 w-4" />
            </Button>
          </form>
        </div>
      </RevealSection>
    </div>
  );
}
