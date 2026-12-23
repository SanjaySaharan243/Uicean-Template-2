import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { FAQ_ITEMS, OBJECTION_CARDS } from '../data/cadenceData';

export function ObjectionsSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="py-20 sm:py-28 bg-white">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
        <div className="max-w-[640px]">
          <p className="text-[13px] font-semibold text-[#787880] mb-3">
            Common Questions
          </p>
          <h2 className="text-[32px] sm:text-[42px] font-bold tracking-[-0.035em] leading-[1.1] text-[#151517] text-balance">
            Built to fit your workflow without disruption.
          </h2>
        </div>

        {/* 3 Proactive Objection Handling Blocks */}
        <div className="mt-10 grid md:grid-cols-3 gap-6">
          {OBJECTION_CARDS.map((card) => (
            <div
              key={card.question}
              className="rounded-[20px] bg-[#FCFCFA] border border-black/[0.07] p-6 sm:p-7"
            >
              <h3 className="text-[17px] font-bold tracking-[-0.015em] text-[#151517] leading-snug">
                {card.question}
              </h3>
              <p className="mt-3 text-[14.5px] leading-[1.6] text-[#57575e]">
                {card.answer}
              </p>
            </div>
          ))}
        </div>

        {/* Clean Accordion FAQ */}
        <div className="mt-14 max-w-[820px] divide-y divide-black/[0.08] border-y border-black/[0.08]">
          {FAQ_ITEMS.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div key={item.q}>
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  className="w-full py-5 flex items-center justify-between gap-4 text-left"
                >
                  <span className="text-[16px] font-semibold text-[#151517] leading-snug">
                    {item.q}
                  </span>
                  <ChevronDown
                    className={`w-4 h-4 text-[#787880] shrink-0 transition-transform duration-200 ${
                      isOpen ? 'rotate-180 text-[#151517]' : ''
                    }`}
                    aria-hidden="true"
                  />
                </button>
                {isOpen && (
                  <p className="pb-5 pr-8 text-[14.5px] leading-[1.65] text-[#57575e]">
                    {item.a}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
