import * as React from "react";
import {
  ArrowRight,
  Gift,
  Mail,
  MapPin,
  MessageSquare,
  Phone,
  Plus,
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

const contactHighlights = [
  {
    icon: Mail,
    label: "Email Us",
    value: "info@giantscathedralrccg.ca",
  },
  {
    icon: Phone,
    label: "Call Us",
    value: "+1 (416) 281-7722",
  },
  {
    icon: MapPin,
    label: "Visit Us",
    value: "London, Ontario HQ",
  },
] as const;

const contactCards = [
  {
    icon: MessageSquare,
    eyebrow: "General Inquiries",
    email: "info@giantscathedralrccg.ca",
    description: "For general questions, information, and feedback.",
  },
  {
    icon: Gift,
    eyebrow: "Giving & Donations",
    email: "info@giantscathedralrccg.ca",
    description: "Tax receipts, giving queries, and donation records.",
  },
] as const;

const inquiryTypes = [
  "General Inquiry",
  "Plan A Visit",
  "Prayer Request",
  "Volunteering",
  "Giving & Tithes",
  "Other",
] as const;

const branchOptions = [
  "Any / Not sure",
  "London HQ",
  "Sarnia",
  "Tillsonburg",
  "St. Thomas",
] as const;

const faqItems = [
  {
    id: "register",
    question: "Do I need to register before coming?",
    answer:
      "You don’t need to register. You can simply walk in any Sunday at 10:30 AM. Filling out our Visit RSVP form helps us give you a more personalized welcome and lets us know you’re coming.",
  },
  {
    id: "denomination",
    question: "Is there a specific denomination or belief I need to hold?",
    answer:
      "Not at all. Whether you’re a lifelong Christian, just exploring faith, or somewhere in between, you are genuinely welcome here. We believe in meeting people where they are.",
  },
  {
    id: "giving",
    question: "Will I be asked to give money?",
    answer:
      "No one is pressured to give. If you’re visiting, our hope is simply that you encounter God, feel at home, and get to know the church family at your own pace.",
  },
  {
    id: "family",
    question: "Can I bring my whole family?",
    answer:
      "Absolutely. Giants Cathedral is a church for the whole family, and we love welcoming children, youth, parents, grandparents, and first-time guests together.",
  },
  {
    id: "doubts",
    question: "What if I’m not a Christian or have doubts?",
    answer:
      "You are still welcome. You do not need to have everything figured out before coming. Bring your questions, your doubts, and your curiosity — we’re glad to meet you as you are.",
  },
] as const;

const formLabelClassName =
  "font-condensed text-[11px] font-bold uppercase tracking-[0.14em] text-[#7c8a85] sm:text-[12px]";

const formInputClassName =
  "mt-2 h-12 rounded-md border-[#d9e4df] bg-[#fcfdfc] text-[#1f312d] placeholder:text-[#a2afaa] sm:h-[52px]";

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
        isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8",
        className,
      )}
      {...props}
    >
      {children}
    </section>
  );
}

export default function ContactPage() {
  const [selectedInquiry, setSelectedInquiry] = React.useState<string>(
    inquiryTypes[0],
  );
  const [selectedBranch, setSelectedBranch] = React.useState<string>(
    branchOptions[0],
  );
  const [consentChecked, setConsentChecked] = React.useState(false);
  const [openFaqs, setOpenFaqs] = React.useState<string[]>([
    "register",
    "denomination",
  ]);

  const toggleFaq = (faqId: string) => {
    setOpenFaqs((current) =>
      current.includes(faqId)
        ? current.filter((item) => item !== faqId)
        : [...current, faqId],
    );
  };

  return (
    <div className="bg-white">
      <section className="bg-white">
        <div className="grid min-h-[520px] lg:min-h-[640px] lg:grid-cols-[58%_42%]">
          <div className="relative overflow-hidden bg-[#0c2320]">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(53,157,132,0.08),transparent_42%)]" />
            <div className="absolute inset-y-0 right-0 hidden w-40 bg-gradient-to-l from-[#0c2320] via-[#0c2320]/96 to-transparent lg:block" />

            <div className="relative flex h-[80vh] items-center ">
              <div className="w-full px-6 py-10 sm:px-10 md:px-14 lg:px-16 xl:px-24">
                <div className="max-w-[680px]">
                  <p className="font-condensed text-[14px] font-medium uppercase tracking-[2%] leading-[24px] text-[#66cfbe]">
                    Get In Touch
                  </p>
                  <h1 className="mt-4 font-display text-[4rem] font-bold leading-[0.92] tracking-[-0.05em] text-white sm:text-[4.8rem] lg:text-[5.8rem] xl:text-[6.2rem]">
                    We'd Love to
                    <br />
                    Hear from
                    <br />
                    You.
                  </h1>
                  <p className="mt-8 max-w-[620px] text-[18px] leading-[30px] text-[#606A68] ">
                    Whether you have a question, need prayer, want to volunteer,
                    or just want to say hello, we are here and happy to connect
                    with you.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="relative min-h-[320px] overflow-hidden lg:min-h-[640px]">
            <img
              src="/plan-visit.jpg"
              alt="A member of the church community at Giants Cathedral"
              className="h-full w-full object-cover object-[58%_center] brightness-[0.42] saturate-[0.78]"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#0c2320] via-[#0c2320]/70 via-16% to-[#0c2320]/12" />
          </div>
        </div>

        <div className="bg-[#4b8f7f]">
          <div className="mx-auto grid max-w-7xl gap-6 px-4 py-6 sm:px-6 md:grid-cols-3 lg:px-8">
            {contactHighlights.map((item) => {
              const Icon = item.icon;

              return (
                <div
                  key={item.label}
                  className="flex items-center gap-4 border-white/18 md:border-l md:pl-6 first:border-l-0 first:pl-0"
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-white/18 text-white">
                    <Icon className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="font-condensed text-[12px] font-bold uppercase tracking-[0.14em] text-[#d5eee7]">
                      {item.label}
                    </p>
                    <p className="mt-1 text-[1rem] font-medium text-white">
                      {item.value}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <RevealSection className="bg-[#f7f8f4] py-16 md:py-20 lg:py-24">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-[0.9fr_1.1fr] lg:gap-14 lg:px-8">
          <div className="max-w-[440px]">
            <p className="font-condensed text-[14px] font-bold uppercase tracking-[0.14em] text-[#63c8b5]">
              Contact Information
            </p>
            <h2 className="mt-4 font-display text-[3.25rem] font-bold leading-[0.95] tracking-[-0.05em] text-[#19312c] sm:text-[4rem]">
              Reach Us Anytime
            </h2>
            <p className="mt-6 text-[1rem] leading-[1.8] text-[#7a8a85]">
              We try to respond to all messages within 1–2 business days. For
              urgent matters, please call us directly.
            </p>

            <div className="mt-8 space-y-4">
              {contactCards.map((item) => {
                const Icon = item.icon;

                return (
                  <div
                    key={item.eyebrow}
                    className="border border-[#dbe8e2] bg-white px-5 py-5 shadow-[0_16px_35px_rgba(12,35,32,0.05)]"
                  >
                    <div className="flex gap-4">
                      <div className="mt-1 flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#e7f5f0] text-[#73a79b]">
                        <Icon className="h-4 w-4" />
                      </div>
                      <div>
                        <p className="font-condensed text-[12px] font-bold uppercase tracking-[0.14em] text-[#9baaa4]">
                          {item.eyebrow}
                        </p>
                        <p className="mt-1 text-[1.03rem] font-semibold text-[#263a36]">
                          {item.email}
                        </p>
                        <p className="mt-1 text-[0.95rem] leading-[1.7] text-[#7d8b86]">
                          {item.description}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="overflow-hidden border border-[#e3ebe7] bg-white px-4 py-6 shadow-[0_18px_45px_rgba(12,35,32,0.05)] sm:px-7 sm:py-8 lg:px-9 lg:py-9">
            <p className="font-condensed text-[14px] font-bold uppercase tracking-[0.14em] text-[#63c8b5]">
              Send A Message
            </p>
            <h2 className="mt-4 font-display text-[2.65rem] font-bold leading-[0.92] tracking-[-0.05em] text-[#19312c] sm:text-[3.35rem] lg:text-[3.85rem]">
              How Can We
              <span className="block">Help You?</span>
            </h2>
            <p className="mt-5 max-w-[620px] text-[0.96rem] leading-[1.8] text-[#7c8a85] sm:text-[0.98rem]">
              Fill in the form below and a member of our team will get back to
              you within 1–2 business days.
            </p>

            <form
              className="mt-8 space-y-5 sm:space-y-6"
              onSubmit={(event) => {
                event.preventDefault();
              }}
            >
              <fieldset>
                <legend className={formLabelClassName}>
                  Reason For Message
                </legend>
                <div className="mt-3 grid grid-cols-1 gap-2.5 min-[420px]:grid-cols-2 sm:grid-cols-3">
                  {inquiryTypes.map((type) => (
                    <button
                      key={type}
                      type="button"
                      onClick={() => setSelectedInquiry(type)}
                      aria-pressed={selectedInquiry === type}
                      className={cn(
                        "flex min-h-[48px] items-center justify-center rounded-md border px-4 py-3 text-center text-[0.88rem] leading-[1.35] transition-colors",
                        selectedInquiry === type
                          ? "border-[#6bc8b7] bg-[#e8f8f4] text-[#225e53]"
                          : "border-[#d9e4df] bg-[#f9fbf9] text-[#7d8a86] hover:border-[#b8d9d0] hover:text-[#506660]",
                      )}
                    >
                      {type}
                    </button>
                  ))}
                </div>
              </fieldset>

              <div className="grid gap-4 sm:grid-cols-2 sm:gap-5">
                <div>
                  <label
                    htmlFor="first-name"
                    className={formLabelClassName}
                  >
                    First Name
                  </label>
                  <Input
                    id="first-name"
                    placeholder="John"
                    className={formInputClassName}
                  />
                </div>
                <div>
                  <label
                    htmlFor="last-name"
                    className={formLabelClassName}
                  >
                    Last Name
                  </label>
                  <Input
                    id="last-name"
                    placeholder="Doe"
                    className={formInputClassName}
                  />
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2 sm:gap-5">
                <div>
                  <label
                    htmlFor="email-address"
                    className={formLabelClassName}
                  >
                    Email Address
                  </label>
                  <Input
                    id="email-address"
                    type="email"
                    placeholder="johndoe@example.com"
                    className={formInputClassName}
                  />
                </div>
                <div>
                  <label
                    htmlFor="phone-number"
                    className={formLabelClassName}
                  >
                    Phone Number (Optional)
                  </label>
                  <Input
                    id="phone-number"
                    type="tel"
                    placeholder="+1 (000) 000-0000"
                    className={formInputClassName}
                  />
                </div>
              </div>

              <div>
                <label className="font-condensed text-[12px] font-bold uppercase tracking-[0.14em] text-[#7c8a85]">
                  Which Location
                </label>
                <Select
                  value={selectedBranch}
                  onValueChange={(value) => setSelectedBranch(value)}
                >
                  <SelectTrigger
                    className={cn(
                      "mt-2 w-full rounded-md border-[#d9e4df] bg-[#fcfdfc] text-[#1f312d]",
                      formInputClassName,
                    )}
                  >
                    <SelectValue placeholder="Select a location" />
                  </SelectTrigger>
                  <SelectContent>
                    {branchOptions.map((branch) => (
                      <SelectItem key={branch} value={branch}>
                        {branch}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div>
                <label
                  htmlFor="message"
                  className={formLabelClassName}
                >
                  Your Message
                </label>
                <Textarea
                  id="message"
                  placeholder="Tell us how we can help you"
                  className="mt-2 min-h-[132px] rounded-md border-[#d9e4df] bg-[#fcfdfc] text-[#1f312d] placeholder:text-[#a2afaa] sm:min-h-[146px]"
                />
              </div>

              <div className="grid grid-cols-[auto_1fr] items-start gap-3 sm:gap-4">
                <Checkbox
                  id="privacy-consent"
                  checked={consentChecked}
                  onCheckedChange={(checked) =>
                    setConsentChecked(checked === true)
                  }
                  className="mt-1 border-[#c8d8d3] data-[state=checked]:border-[#2ab29b] data-[state=checked]:bg-[#2ab29b]"
                />
                <label
                  htmlFor="privacy-consent"
                  className="text-[0.92rem] leading-[1.8] text-[#7b8b86]"
                >
                  I agree to the{" "}
                  <a
                    href="#"
                    className="text-[#2b9b88] underline underline-offset-4"
                  >
                    privacy policy
                  </a>
                  . My information will only be used to prepare for my visit and
                  will not be shared with third parties. (PIPEDA compliant)
                </label>
              </div>

              <Button
                type="submit"
                className="h-12 w-full rounded-md bg-[#2ab29b] text-[0.98rem] font-medium text-white hover:bg-[#219985] sm:h-14 sm:text-base"
              >
                Send Message
                <ArrowRight className="h-4 w-4" />
              </Button>

              <p className="text-center text-[0.88rem] leading-[1.7] text-[#8b9894]">
                We respond within 1–2 business days. For urgent matters, please{" "}
                <a href="tel:+14162817722" className="text-[#2b9b88] underline">
                  call us directly
                </a>
                .
              </p>
            </form>
          </div>
        </div>
      </RevealSection>

      <RevealSection className="bg-white py-16 md:py-20 lg:py-24">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-[0.78fr_1.22fr] lg:gap-16 lg:px-8">
          <div className="max-w-[360px]">
            <p className="font-condensed text-[14px] font-bold uppercase tracking-[0.14em] text-[#63c8b5]">
              Common Questions
            </p>
            <h2 className="mt-4 font-display text-[3.2rem] font-bold leading-[0.95] tracking-[-0.05em] text-[#19312c] sm:text-[4rem]">
              Still Have
              <br />
              Questions?
            </h2>
            <p className="mt-5 text-[0.98rem] leading-[1.82] text-[#7b8a85]">
              Here are answers to the questions first-time visitors ask most. If
              yours isn’t here, just reach out — we’re happy to help.
            </p>

            <div className="mt-7">
              <Button
                asChild
                className="h-12 rounded-md bg-[#2ab29b] px-6 text-sm font-medium text-white hover:bg-[#219985]"
              >
                <a href={toHashHref("/about")}>
                  Learn Our Story
                  <ArrowRight className="h-4 w-4" />
                </a>
              </Button>
            </div>
          </div>

          <div className="border-t border-[#dfe8e4]">
            {faqItems.map((item) => {
              const isOpen = openFaqs.includes(item.id);

              return (
                <div key={item.id} className="border-b border-[#dfe8e4] py-6">
                  <button
                    type="button"
                    onClick={() => toggleFaq(item.id)}
                    className="flex w-full items-start justify-between gap-6 text-left"
                  >
                    <span className="text-[1.18rem] font-semibold leading-[1.5] text-[#233834]">
                      {item.question}
                    </span>
                    <span
                      className={cn(
                        "mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full border transition-colors",
                        isOpen
                          ? "border-[#7acdbc] text-[#369f8b]"
                          : "border-[#c8d5d0] text-[#7d8b86]",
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
                    <p className="mt-4 max-w-[820px] text-[0.98rem] leading-[1.82] text-[#7d8a86]">
                      {item.answer}
                    </p>
                  ) : null}
                </div>
              );
            })}
          </div>
        </div>
      </RevealSection>
    </div>
  );
}
