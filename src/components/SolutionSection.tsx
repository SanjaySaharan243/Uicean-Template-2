import { useState } from 'react';
import { Calendar, FileText, MessageSquare, CheckCircle2 } from 'lucide-react';

const PILLARS = [
  {
    id: 'calendar',
    icon: Calendar,
    title: 'One living calendar axis',
    summary:
      'Replace tangled Gantt sheets and flat to-do lists with a calm horizontal timeline everyone immediately understands.',
    previewTitle: 'Q4 Retail Campaign · Live Axis',
    previewRows: [
      { label: 'Creative Direction', span: 'W 14 – M 19', width: '48%', offset: '4%', done: true },
      { label: 'Hero System Sprint', span: 'T 20 – M 27', width: '56%', offset: '28%', done: false },
      { label: 'Motion Cutdowns', span: 'T 23 – T 30', width: '42%', offset: '52%', done: false },
    ],
  },
  {
    id: 'files',
    icon: FileText,
    title: 'Files anchored to the day',
    summary:
      'PDFs, Figma embeds, copy decks, and motion exports stay attached to the exact deliverable window — never buried in email.',
    previewTitle: 'Hero System Sprint · Attached Assets',
    previewFiles: [
      { name: 'Hero_System_Final.fig', meta: 'v4 · 31.7 MB · Approved by Maya' },
      { name: 'Type_Scale_Spec.pdf', meta: 'v2 · 2.1 MB · Updated 4h ago' },
      { name: 'Launch_Teaser_15s.mp4', meta: 'v1 · 64.3 MB · Ready for review' },
    ],
  },
  {
    id: 'convo',
    icon: MessageSquare,
    title: 'Conversations stay in context',
    summary:
      'Leave timestamped feedback directly on the phase or version being reviewed, so decisions never get lost in chat noise.',
    previewTitle: 'V1 Due · Review Thread',
    previewMessages: [
      { author: 'Claire Bennett', text: 'Trimmed the hero copy to 6 words for cleaner fold balance.', time: '10:12 AM' },
      { author: 'Liam Carter', text: 'Updated spacing in v4 and locked mobile wrap rules.', time: '10:28 AM' },
      { author: 'Maya Patel', text: 'Looks crisp. Approved for Friday client handoff.', time: '10:41 AM' },
    ],
  },
];

export function SolutionSection() {
  const [activePillar, setActivePillar] = useState(PILLARS[0].id);
  const current = PILLARS.find((p) => p.id === activePillar) ?? PILLARS[0];

  return (
    <section
      id="solution"
      className="py-20 sm:py-28 bg-[#F8F8F5] border-y border-black/[0.06]"
    >
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Interactive Visual Stage */}
          <div className="lg:col-span-7 order-2 lg:order-1">
            <div className="rounded-[24px] bg-white border border-black/[0.08] p-6 sm:p-8 shadow-[0_24px_60px_-24px_rgba(21,21,23,0.09)] min-h-[340px] flex flex-col justify-between">
              <div className="flex items-center justify-between pb-4 border-b border-black/[0.06]">
                <span className="text-[13px] font-semibold text-[#151517]">
                  {current.previewTitle}
                </span>
                <span className="text-[11px] font-mono text-[#787880]">
                  T 21 Today
                </span>
              </div>

              {current.id === 'calendar' && current.previewRows && (
                <div className="py-7 space-y-5 relative">
                  <div
                    className="absolute top-2 bottom-2 left-[42%] w-[1.5px] bg-[#151517]/70 pointer-events-none"
                    aria-hidden="true"
                  />
                  {current.previewRows.map((row) => (
                    <div key={row.label} className="relative h-12 flex items-center">
                      <div
                        className={`h-11 rounded-full px-4 flex items-center justify-between gap-2 text-[13px] font-medium transition-all ${
                          row.done
                            ? 'bg-[#F4F4F0] text-[#57575e] border border-black/[0.07]'
                            : 'bg-white text-[#151517] border border-black/[0.14] shadow-sm'
                        }`}
                        style={{ marginLeft: row.offset, width: row.width }}
                      >
                        <span className="truncate">{row.label}</span>
                        <span className="text-[11px] font-mono text-[#787880] hidden sm:inline shrink-0">
                          {row.span}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {current.id === 'files' && current.previewFiles && (
                <div className="py-5 space-y-3">
                  {current.previewFiles.map((file, i) => (
                    <div
                      key={file.name}
                      className={`p-4 rounded-xl border flex items-center justify-between gap-3 ${
                        i === 0
                          ? 'bg-[#F8FBE2] border-[#151517]/20'
                          : 'bg-[#FCFCFA] border-black/[0.07]'
                      }`}
                    >
                      <div className="min-w-0">
                        <p className="text-[14px] font-semibold text-[#151517] truncate">
                          {file.name}
                        </p>
                        <p className="text-[12px] text-[#57575e] mt-0.5 truncate">
                          {file.meta}
                        </p>
                      </div>
                      <CheckCircle2
                        className={`w-4 h-4 shrink-0 ${
                          i === 0 ? 'text-[#151517]' : 'text-black/20'
                        }`}
                        aria-hidden="true"
                      />
                    </div>
                  ))}
                </div>
              )}

              {current.id === 'convo' && current.previewMessages && (
                <div className="py-5 space-y-3">
                  {current.previewMessages.map((msg) => (
                    <div
                      key={msg.author}
                      className="p-4 rounded-xl bg-[#FCFCFA] border border-black/[0.07]"
                    >
                      <div className="flex items-center justify-between text-[12px]">
                        <span className="font-semibold text-[#151517]">{msg.author}</span>
                        <span className="font-mono text-[#787880] tabular-nums">{msg.time}</span>
                      </div>
                      <p className="mt-1.5 text-[13.5px] text-[#45454c] leading-relaxed">
                        {msg.text}
                      </p>
                    </div>
                  ))}
                </div>
              )}

              <div className="pt-4 border-t border-black/[0.06] flex items-center justify-between text-[12px] text-[#787880]">
                <span>No switching tabs or hunting links</span>
                <span className="font-medium text-[#151517]">Single source of truth</span>
              </div>
            </div>
          </div>

          {/* Right Narrative & Pillar Switcher */}
          <div className="lg:col-span-5 order-1 lg:order-2">
            <p className="text-[13px] font-semibold text-[#787880] mb-3">
              The Solution
            </p>
            <h2 className="text-[32px] sm:text-[40px] font-bold tracking-[-0.035em] leading-[1.1] text-[#151517] text-balance">
              Everything your project needs, placed on the{' '}
              <span className="relative inline-block">
                <span
                  className="absolute -inset-x-1.5 bottom-[4%] top-[14%] bg-[#EEFF7A] rounded -z-0 opacity-85"
                  aria-hidden="true"
                />
                <span className="relative z-10">timeline.</span>
              </span>
            </h2>
            <p className="mt-4 text-[16px] leading-[1.6] text-[#57575e]">
              Cadence unites project scheduling, asset storage, and team conversation inside one crisp calendar built for how creative teams actually think.
            </p>

            <div className="mt-8 space-y-2.5">
              {PILLARS.map((pillar) => {
                const Icon = pillar.icon;
                const active = pillar.id === activePillar;
                return (
                  <button
                    key={pillar.id}
                    type="button"
                    onClick={() => setActivePillar(pillar.id)}
                    className={`w-full text-left p-4 rounded-2xl border transition-all ${
                      active
                        ? 'bg-white border-[#151517]/20 shadow-sm'
                        : 'bg-transparent border-transparent hover:bg-black/[0.03]'
                    }`}
                  >
                    <div className="flex items-start gap-3">
                      <span
                        className={`w-9 h-9 rounded-xl shrink-0 inline-flex items-center justify-center transition-colors ${
                          active
                            ? 'bg-[#151517] text-[#EFFF73]'
                            : 'bg-black/[0.06] text-[#151517]'
                        }`}
                      >
                        <Icon className="w-4 h-4" aria-hidden="true" />
                      </span>
                      <div>
                        <h3 className="text-[15px] font-semibold text-[#151517]">
                          {pillar.title}
                        </h3>
                        <p className="mt-1 text-[13.5px] leading-[1.55] text-[#57575e]">
                          {pillar.summary}
                        </p>
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
