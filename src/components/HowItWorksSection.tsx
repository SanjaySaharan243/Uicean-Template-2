import { useState } from 'react';
import { CalendarPlus, Paperclip, SendHorizontal } from 'lucide-react';

const STEPS = [
  {
    number: '01',
    icon: CalendarPlus,
    title: 'Map phases on the calendar',
    description:
      'Add a project name and lay out rough dates for Concepting, Design, and Production. Import a CSV or start fresh in under 60 seconds.',
    caption: 'Drag bars as scope evolves',
  },
  {
    number: '02',
    icon: Paperclip,
    title: 'Drop files & notes right on the task',
    description:
      'Attach briefs, Figma links, copy docs, and review clips straight inside the timeline bar they belong to. Nothing gets stranded in nested folders.',
    caption: 'Automatic version history',
  },
  {
    number: '03',
    icon: SendHorizontal,
    title: 'Share one link & ship on time',
    description:
      'Clients and stakeholders view live milestones without creating accounts. Collect approvals inline and retire repetitive Monday status calls.',
    caption: 'Zero status meetings needed',
  },
];

export function HowItWorksSection() {
  const [activeStep, setActiveStep] = useState(0);

  return (
    <section id="how-it-works" className="py-20 sm:py-28 bg-white">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
        <div className="max-w-[640px]">
          <p className="text-[13px] font-semibold text-[#787880] mb-3">
            How It Works
          </p>
          <h2 className="text-[32px] sm:text-[42px] font-bold tracking-[-0.035em] leading-[1.1] text-[#151517] text-balance">
            From messy brief to calm launch in three simple steps.
          </h2>
        </div>

        <div className="mt-12 grid md:grid-cols-3 gap-6 items-stretch">
          {STEPS.map((step, index) => {
            const Icon = step.icon;
            const active = activeStep === index;
            return (
              <button
                key={step.number}
                type="button"
                onClick={() => setActiveStep(index)}
                className={`text-left rounded-[22px] p-7 border transition-all flex flex-col justify-between ${
                  active
                    ? 'bg-[#151517] text-white border-[#151517] shadow-[0_24px_48px_-20px_rgba(21,21,23,0.3)]'
                    : 'bg-[#FCFCFA] text-[#151517] border-black/[0.08] hover:border-black/25'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <span
                      className={`font-mono text-[13px] font-medium tabular-nums ${
                        active ? 'text-[#EFFF73]' : 'text-[#787880]'
                      }`}
                    >
                      Step {step.number}
                    </span>
                    <span
                      className={`w-10 h-10 rounded-xl inline-flex items-center justify-center ${
                        active
                          ? 'bg-white/10 text-[#EFFF73]'
                          : 'bg-[#F0F0EC] text-[#151517]'
                      }`}
                    >
                      <Icon className="w-4 h-4" aria-hidden="true" />
                    </span>
                  </div>

                  <h3 className="text-[20px] font-bold tracking-[-0.02em] leading-snug">
                    {step.title}
                  </h3>
                  <p
                    className={`mt-3 text-[14.5px] leading-[1.6] ${
                      active ? 'text-white/75' : 'text-[#57575e]'
                    }`}
                  >
                    {step.description}
                  </p>
                </div>

                <div
                  className={`mt-8 pt-4 border-t text-[12px] font-medium ${
                    active
                      ? 'border-white/15 text-[#EFFF73]'
                      : 'border-black/[0.06] text-[#787880]'
                  }`}
                >
                  {step.caption}
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
