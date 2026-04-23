import * as React from "react";
import {
  ArrowRight,
  Check,
  CreditCard,
  DollarSign,
  FileText,
  Info,
  Loader2,
  Lock,
  Wallet,
  type LucideIcon,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const presetAmounts = [25, 50, 100, 150, 200] as const;

const defaultFunds = [
  {
    value: "tithe",
    label: "Tithe",
    description: "Supports the ongoing ministry and operations of the church.",
  },
  {
    value: "offering",
    label: "Offering",
    description: "General offerings for church activities and programs.",
  },
  {
    value: "missions",
    label: "Missions",
    description: "Support our global mission work and outreach programs.",
  },
  {
    value: "building",
    label: "Building Fund",
    description: "Contributions towards our building and expansion projects.",
  },
] as const;

const defaultPaymentMethods = [
  {
    id: "apple-google",
    label: "Apple Pay / Google Pay",
    icon: Wallet,
    recommended: true,
  },
  { id: "card", label: "Credit / Debit Card", icon: CreditCard },
  { id: "etransfer", label: "Interac e-Transfer", icon: DollarSign },
] as const;

type Frequency = "onetime" | "monthly";

export type GiveFundOption = {
  value: string;
  label: string;
  description: string;
};

export type GivePaymentMethod = {
  id: string;
  label: string;
  icon: LucideIcon;
  recommended?: boolean;
};

type GivePaymentFormProps = {
  className?: string;
  style?: React.CSSProperties;
  funds?: readonly GiveFundOption[];
  paymentMethods?: readonly GivePaymentMethod[];
  locale?: string;
  currency?: string;
};

function formatCurrency(value: number, locale: string, currency: string) {
  return new Intl.NumberFormat(locale, {
    style: "currency",
    currency,
    maximumFractionDigits: 0,
  }).format(value);
}

function RadioDot({ checked }: { checked: boolean }) {
  return (
    <span className="flex h-4 w-4 items-center justify-center rounded-full border border-white/25">
      {checked ? <span className="h-2 w-2 rounded-full bg-church-gold" /> : null}
    </span>
  );
}

export default function GivePaymentForm({
  className,
  style,
  funds = defaultFunds,
  paymentMethods = defaultPaymentMethods,
  locale = "en-US",
  currency = "USD",
}: GivePaymentFormProps) {
  const [amount, setAmount] = React.useState<number>(50);
  const [isCustom, setIsCustom] = React.useState(false);
  const [customAmount, setCustomAmount] = React.useState("");
  const [frequency, setFrequency] = React.useState<Frequency>("monthly");
  const [selectedFund, setSelectedFund] = React.useState(funds[0]?.value ?? "");
  const [paymentMethod, setPaymentMethod] = React.useState(
    paymentMethods[0]?.id ?? "",
  );
  const [isSubmitting, setIsSubmitting] = React.useState(false);
  const [showSuccess, setShowSuccess] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);
  const successTimeoutRef = React.useRef<number | null>(null);

  React.useEffect(() => {
    if (!funds.some((fund) => fund.value === selectedFund)) {
      setSelectedFund(funds[0]?.value ?? "");
    }
  }, [funds, selectedFund]);

  React.useEffect(() => {
    if (!paymentMethods.some((method) => method.id === paymentMethod)) {
      setPaymentMethod(paymentMethods[0]?.id ?? "");
    }
  }, [paymentMethod, paymentMethods]);

  React.useEffect(() => {
    return () => {
      if (successTimeoutRef.current !== null) {
        window.clearTimeout(successTimeoutRef.current);
      }
    };
  }, []);

  const formattedAmount = React.useMemo(
    () => formatCurrency(amount || 0, locale, currency),
    [amount, currency, locale],
  );

  const currentFund = React.useMemo(
    () => funds.find((fund) => fund.value === selectedFund),
    [funds, selectedFund],
  );

  const handlePresetAmount = (nextAmount: number) => {
    setAmount(nextAmount);
    setIsCustom(false);
    setCustomAmount("");
    setError(null);
  };

  const handleCustomAmountChange = (
    event: React.ChangeEvent<HTMLInputElement>,
  ) => {
    const digits = event.target.value.replace(/[^0-9]/g, "");
    setCustomAmount(digits);
    setIsCustom(true);
    setAmount(digits ? Number(digits) : 0);
    setError(null);
  };

  const handleSubmit = async () => {
    if (!amount || Number.isNaN(amount) || amount <= 0) {
      setError("Please select an amount to continue.");
      return;
    }

    setError(null);
    setIsSubmitting(true);

    await new Promise<void>((resolve) => {
      window.setTimeout(resolve, 1500);
    });

    setIsSubmitting(false);
    setShowSuccess(true);

    if (successTimeoutRef.current !== null) {
      window.clearTimeout(successTimeoutRef.current);
    }

    successTimeoutRef.current = window.setTimeout(() => {
      setShowSuccess(false);
      successTimeoutRef.current = null;
    }, 2500);
  };

  return (
    <form
      className={cn(
        "rounded-2xl border border-white/10 bg-white/5 p-6 shadow-[0_20px_70px_rgba(0,0,0,0.35)] backdrop-blur-sm md:rounded-3xl md:p-8",
        className,
      )}
      style={style}
      onSubmit={(event) => {
        event.preventDefault();
        void handleSubmit();
      }}
    >
      <div>
        <p className="mb-3 text-xs font-medium uppercase tracking-wider text-white/60">
          Select Amount
        </p>
        <div className="flex flex-wrap gap-2">
          {presetAmounts.map((preset) => {
            const selected = !isCustom && amount === preset;

            return (
              <button
                key={preset}
                type="button"
                onClick={() => handlePresetAmount(preset)}
                className={cn(
                  "h-9 rounded-lg border px-4 text-sm font-medium transition-colors",
                  selected
                    ? "border-church-gold bg-church-gold text-white"
                    : "border-white/10 bg-white/5 text-white/80 hover:bg-white/10",
                )}
              >
                ${preset}
              </button>
            );
          })}

          <button
            type="button"
            onClick={() => {
              setIsCustom(true);
              setCustomAmount("");
              setAmount(0);
              setError(null);
            }}
            className={cn(
              "h-9 rounded-lg border px-4 text-sm font-medium transition-colors",
              isCustom
                ? "border-white/20 bg-white/10 text-white"
                : "border-white/10 bg-white/5 text-white/80 hover:bg-white/10",
            )}
          >
            Custom Amount
          </button>
        </div>

        {isCustom ? (
          <div className="mt-3">
            <div className="relative">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-sm text-white/60">
                $
              </span>
              <input
                inputMode="numeric"
                type="text"
                placeholder="Enter amount"
                value={customAmount}
                onChange={handleCustomAmountChange}
                className="h-10 w-full rounded-lg border border-white/10 bg-white/5 pl-7 pr-3 text-sm text-white placeholder:text-white/40 focus:outline-none focus:ring-2 focus:ring-church-gold/60"
              />
            </div>
          </div>
        ) : null}

        {error ? <p className="mt-3 text-xs text-church-gold">{error}</p> : null}
      </div>

      <div className="my-6 h-px bg-white/10" />

      <div>
        <p className="mb-3 text-xs font-medium uppercase tracking-wider text-white/60">
          Frequency
        </p>
        <div className="grid grid-cols-2 gap-3">
          <button
            type="button"
            onClick={() => setFrequency("onetime")}
            className={cn(
              "flex items-center justify-between rounded-xl border p-4 transition-colors",
              frequency === "onetime"
                ? "border-white/20 bg-white/5"
                : "border-white/10 hover:border-white/20",
            )}
          >
            <span className="text-sm font-medium text-white/70">One-time</span>
            <RadioDot checked={frequency === "onetime"} />
          </button>

          <button
            type="button"
            onClick={() => setFrequency("monthly")}
            className={cn(
              "flex items-center justify-between rounded-xl border p-4 transition-colors",
              frequency === "monthly"
                ? "border-church-gold/70 bg-church-gold/10"
                : "border-white/10 hover:border-white/20",
            )}
          >
            <span className="text-sm font-medium text-white">
              Monthly{" "}
              <span className="ml-2 rounded bg-church-gold px-2 py-0.5 text-[10px] text-white">
                RECOMMENDED
              </span>
            </span>
            <RadioDot checked={frequency === "monthly"} />
          </button>
        </div>
        <p className="mt-2 flex items-center gap-2 text-xs text-white/45">
          <Info className="h-4 w-4 text-church-gold/80" />
          Most people choose monthly giving to sustain our impact
        </p>
      </div>

      <div className="my-6 h-px bg-white/10" />

      <div>
        <p className="mb-3 text-xs font-medium uppercase tracking-wider text-white/60">
          Fund Designation
        </p>
        <div className="relative">
          <select
            value={selectedFund}
            onChange={(event) => setSelectedFund(event.target.value)}
            className="h-11 w-full appearance-none rounded-xl border border-white/10 bg-white/5 px-4 text-sm text-white focus:outline-none focus:ring-2 focus:ring-church-gold/60"
          >
            {funds.map((fund) => (
              <option key={fund.value} value={fund.value} className="bg-church-dark">
                {fund.label}
              </option>
            ))}
          </select>
          <div className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2">
            <svg
              className="h-5 w-5 text-white/45"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M19 9l-7 7-7-7"
              />
            </svg>
          </div>
        </div>
        <p className="mt-2 flex items-center gap-2 text-xs text-white/45">
          <Wallet className="h-4 w-4 text-church-gold/80" />
          {currentFund?.description}
        </p>
      </div>

      <div className="my-6 h-px bg-white/10" />

      <div>
        <p className="mb-3 text-xs font-medium uppercase tracking-wider text-white/60">
          Payment Method
        </p>
        <div className="space-y-3">
          {paymentMethods.map((method) => {
            const Icon = method.icon;
            const selected = paymentMethod === method.id;

            return (
              <button
                key={method.id}
                type="button"
                onClick={() => setPaymentMethod(method.id)}
                className={cn(
                  "flex w-full items-center justify-between rounded-xl border p-4 transition-colors",
                  selected
                    ? "border-church-gold/70 bg-church-gold/10"
                    : "border-white/10 hover:border-white/20",
                )}
              >
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-white/5">
                    <Icon className="h-5 w-5 text-white/80" />
                  </div>
                  <span className="text-sm font-medium text-white md:text-base">
                    {method.label}
                  </span>
                  {method.recommended ? (
                    <span className="ml-2 rounded bg-church-gold px-2 py-0.5 text-[10px] text-white">
                      RECOMMENDED
                    </span>
                  ) : null}
                </div>

                <RadioDot checked={selected} />
              </button>
            );
          })}
        </div>
      </div>

      <div className="mt-8">
        <p className="mb-3 text-xs text-white/45">
          You&apos;re giving <span className="text-white/75">{formattedAmount}</span>{" "}
          <span className="text-white/55">
            {frequency === "monthly" ? "monthly" : "one-time"}
          </span>
          .
        </p>

        <Button
          type="submit"
          className="w-full bg-church-gold py-6 text-base font-semibold text-white transition-all hover:scale-[1.02] hover:bg-church-gold/90 disabled:opacity-50 md:text-lg"
          disabled={isSubmitting}
        >
          {isSubmitting ? (
            <>
              <Loader2 className="mr-2 h-5 w-5 animate-spin" />
              Processing...
            </>
          ) : showSuccess ? (
            <>
              <Check className="mr-2 h-5 w-5" />
              Thank You!
            </>
          ) : (
            <>
              Give Now
              <ArrowRight className="ml-2 h-5 w-5" />
            </>
          )}
        </Button>

        <div className="mt-4 flex flex-wrap items-center justify-center gap-3 text-xs text-white/50">
          <span className="flex items-center gap-1">
            <Lock className="h-4 w-4" />
            Secure giving
          </span>
          <span className="hidden sm:inline">•</span>
          <span className="flex items-center gap-1">
            <FileText className="h-4 w-4" />
            Tax receipts available
          </span>
        </div>
      </div>
    </form>
  );
}
