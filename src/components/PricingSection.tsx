import { useState } from 'react';
import { Check } from 'lucide-react';
import { PRICING_PLANS } from '../data/cadenceData';

interface PricingSectionProps {
  onSelectPlan: (planName: string) => void;
}

export function PricingSection({ onSelectPlan }: PricingSectionProps) {
  const [annual, setAnnual] = useState(true);

  return (
    <section
      id="pricing"
      className="py-20 sm:py-28 bg-[#F8F8F5] border-y border-black/[0.06]"
    >
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="max-w-[560px]">
            <p className="text-[13px] font-semibold text-[#787880] mb-3">
              Pricing
            </p>
            <h2 className="text-[32px] sm:text-[42px] font-bold tracking-[-0.035em] leading-[1.1] text-[#151517] text-balance">
              Simple pricing that scales with your studio.
            </h2>
          </div>

          <div
            className="inline-flex items-center p-1 bg-white border border-black/[0.08] rounded-full self-start"
            role="group"
            aria-label="Billing interval"
          >
            <button
              type="button"
              onClick={() => setAnnual(false)}
              className={`px-4 py-1.5 rounded-full text-[13px] font-medium transition-all ${
                !annual
                  ? 'bg-[#151517] text-white'
                  : 'text-[#57575e] hover:text-[#151517]'
              }`}
            >
              Monthly
            </button>
            <button
              type="button"
              onClick={() => setAnnual(true)}
              className={`px-4 py-1.5 rounded-full text-[13px] font-medium transition-all ${
                annual
                  ? 'bg-[#151517] text-white'
                  : 'text-[#57575e] hover:text-[#151517]'
              }`}
            >
              Annual · Save 20%
            </button>
          </div>
        </div>

        <div className="mt-10 grid md:grid-cols-3 gap-6 items-stretch">
          {PRICING_PLANS.map((plan) => {
            const price = annual ? plan.annualPrice : plan.monthlyPrice;
            return (
              <div
                key={plan.id}
                className={`rounded-[24px] p-7 sm:p-8 flex flex-col justify-between transition-all ${
                  plan.highlight
                    ? 'bg-white border-2 border-[#151517] shadow-[0_24px_60px_-24px_rgba(21,21,23,0.16)]'
                    : 'bg-white border border-black/[0.08]'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between">
                    <h3 className="text-[20px] font-bold text-[#151517]">
                      {plan.name}
                    </h3>
                    {plan.highlight && (
                      <span className="text-[11px] font-semibold bg-[#EEFF7A] text-[#151517] px-2.5 py-0.5 rounded-full">
                        Most Popular
                      </span>
                    )}
                  </div>
                  <p className="mt-2 text-[14px] text-[#57575e] leading-snug">
                    {plan.tagline}
                  </p>

                  <div className="mt-6 flex items-baseline gap-1.5">
                    <span className="text-[44px] font-bold tracking-[-0.04em] text-[#151517] tabular-nums leading-none">
                      ${price}
                    </span>
                    <span className="text-[13px] text-[#787880]">
                      {price === 0 ? 'free forever' : 'per seat / month'}
                    </span>
                  </div>

                  <ul className="mt-7 space-y-3 border-t border-black/[0.06] pt-6">
                    {plan.features.map((feat) => (
                      <li
                        key={feat}
                        className="flex items-start gap-2.5 text-[14px] text-[#3a3a40] leading-snug"
                      >
                        <Check
                          className="w-4 h-4 text-[#151517] shrink-0 mt-0.5"
                          aria-hidden="true"
                        />
                        {feat}
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  type="button"
                  onClick={() => onSelectPlan(plan.name)}
                  className={`mt-8 w-full rounded-full py-3 text-[14px] font-medium transition-all ${
                    plan.highlight
                      ? 'bg-[#151517] text-white hover:bg-[#2a2a2e]'
                      : 'bg-[#F4F4F0] text-[#151517] hover:bg-[#E7E7E0]'
                  }`}
                >
                  {plan.cta}
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
