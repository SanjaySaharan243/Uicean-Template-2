import { useState } from 'react';
import { ArrowRight, Clock, AlertCircle } from 'lucide-react';
import { PROBLEM_SCENARIOS } from '../data/cadenceData';

export function ProblemSection() {
  const [activeId, setActiveId] = useState(PROBLEM_SCENARIOS[0].id);
  const scenario =
    PROBLEM_SCENARIOS.find((s) => s.id === activeId) ?? PROBLEM_SCENARIOS[0];

  return (
    <section id="problem" className="py-20 sm:py-28 bg-white">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
        <div className="max-w-[700px]">
          <p className="text-[13px] font-semibold text-[#787880] mb-3">
            The Problem
          </p>
          <h2 className="text-[32px] sm:text-[42px] font-bold tracking-[-0.035em] leading-[1.1] text-[#151517] text-balance">
            Great work stalls when context lives in six different tabs.
          </h2>
          <p className="mt-4 text-[16px] sm:text-[17px] leading-[1.6] text-[#57575e]">
            Creative projects are inherently visual and chronological. Cramming them into flat chat logs and disconnected folders forces teams to spend more time hunting than making.
          </p>
        </div>

        {/* Interactive Pain-Point Tabs */}
        <div className="mt-10 flex flex-wrap gap-2" role="tablist" aria-label="Common project pain points">
          {PROBLEM_SCENARIOS.map((item) => {
            const active = item.id === activeId;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveId(item.id)}
                className={`px-4 py-2 rounded-full text-[13px] font-medium transition-all whitespace-nowrap ${
                  active
                    ? 'bg-[#151517] text-white'
                    : 'bg-[#F5F5F2] text-[#57575e] hover:text-[#151517] hover:bg-[#ECECE7]'
                }`}
              >
                {item.tabLabel}
              </button>
            );
          })}
        </div>

        {/* Asymmetric Agitation Canvas */}
        <div className="mt-8 grid lg:grid-cols-12 gap-6 items-stretch">
          {/* Left narrative + quantified cost */}
          <div className="lg:col-span-5 rounded-[22px] bg-[#F8F8F5] border border-black/[0.06] p-7 sm:p-8 flex flex-col justify-between">
            <div>
              <h3 className="text-[24px] sm:text-[26px] font-bold tracking-[-0.025em] leading-[1.2] text-[#151517]">
                {scenario.headline}
              </h3>
              <p className="mt-3.5 text-[15px] leading-[1.6] text-[#57575e]">
                {scenario.description}
              </p>
            </div>

            <div className="mt-8 pt-6 border-t border-black/[0.08]">
              <div className="flex items-baseline gap-2.5">
                <Clock className="w-4 h-4 text-[#151517] self-center" aria-hidden="true" />
                <span className="text-[32px] font-bold tracking-[-0.03em] text-[#151517] tabular-nums">
                  {scenario.hoursLost}
                </span>
              </div>
              <p className="mt-1 text-[13px] text-[#57575e] leading-snug">
                {scenario.costDetail}
              </p>
            </div>
          </div>

          {/* Right visual chaos fragments + resolution bridge */}
          <div className="lg:col-span-7 rounded-[22px] bg-white border border-black/[0.08] p-6 sm:p-8 flex flex-col justify-between">
            <div className="space-y-3.5">
              {scenario.chaosItems.map((frag, idx) => (
                <div
                  key={`${scenario.id}-${idx}`}
                  className="p-4 rounded-xl bg-[#FCFCFA] border border-black/[0.07] transition-transform duration-200 hover:-translate-y-0.5"
                >
                  <div className="flex items-center justify-between gap-3 text-[12px] text-[#787880]">
                    <span className="inline-flex items-center gap-1.5 font-medium text-[#4a4a52]">
                      <AlertCircle className="w-3.5 h-3.5 text-[#151517]/60" aria-hidden="true" />
                      {frag.source}
                    </span>
                    <span className="font-mono tabular-nums">{frag.age}</span>
                  </div>
                  <p className="mt-1.5 text-[14px] font-semibold text-[#151517]">
                    {frag.title}
                  </p>
                  <p className="mt-1 text-[13px] text-[#57575e] leading-relaxed">
                    {frag.snippet}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-6 pt-5 border-t border-black/[0.06] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <p className="text-[13px] text-[#151517] leading-relaxed max-w-[440px]">
                <span className="bg-[#EEFF7A] px-1.5 py-0.5 rounded font-semibold mr-1.5">
                  With Cadence
                </span>
                {scenario.cadenceFix}
              </p>
              <a
                href="#solution"
                className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#151517] hover:opacity-70 whitespace-nowrap shrink-0"
              >
                See how
                <ArrowRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
