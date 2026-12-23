import { useState } from 'react';
import { Check, Layers, Lock, Share2, SlidersHorizontal, Sparkles } from 'lucide-react';
import { TEAM_MEMBERS } from '../data/cadenceData';

const BENEFITS = [
  {
    id: 'approvals',
    icon: Lock,
    title: 'End vague “looks good” emails forever',
    detail: 'Structured version locks record exactly which frame was approved, by whom, and on which day.',
  },
  {
    id: 'links',
    icon: Share2,
    title: 'Share clean client timelines in one click',
    detail: 'Send a live view-only link with zero logins required. Clients see progress without interrupting deep work.',
  },
  {
    id: 'versions',
    icon: Layers,
    title: 'Keep every revision stack organized',
    detail: 'Compare drafts side by side inside the task drawer without ever naming a file final_v4_REAL.',
  },
  {
    id: 'capacity',
    icon: SlidersHorizontal,
    title: 'Spot overload before launch week hits',
    detail: 'Real-time team utilization shows who has breathing room and who needs a sprint shifted by two days.',
  },
];

const VERSIONS = [
  {
    id: 'v1',
    label: 'v1',
    title: 'Initial Campaign Frame',
    updated: 'Mon · 11:20 AM',
    note: 'First rough composition with placeholder headlines.',
    contrast: '#ECECE7',
    accent: '#9E9EA6',
  },
  {
    id: 'v2',
    label: 'v2',
    title: 'Typography & Crop Refinement',
    updated: 'Tue · 4:05 PM',
    note: 'Tightened optical tracking and softened daylight background.',
    contrast: '#E4E5DF',
    accent: '#57575e',
  },
  {
    id: 'v3',
    label: 'v3 Final',
    title: 'Launch-Ready Master',
    updated: 'Wed · 9:42 AM',
    note: 'Final approved copy, balanced CTA margins, and export specs ready.',
    contrast: '#F4FF9E',
    accent: '#151517',
  },
];

export function FeaturesSection() {
  const [activeBenefit, setActiveBenefit] = useState(BENEFITS[0].id);
  const [selectedVersion, setSelectedVersion] = useState('v3');
  const [approvedVersion, setApprovedVersion] = useState<string | null>(null);
  const [sprintShift, setSprintShift] = useState(0); // -2 to +4 days

  const version = VERSIONS.find((v) => v.id === selectedVersion) ?? VERSIONS[2];
  const isApproved = approvedVersion === version.id;

  const memberLoads = [
    { member: TEAM_MEMBERS.maya, load: Math.max(42, Math.min(98, 76 - sprintShift * 6)) },
    { member: TEAM_MEMBERS.liam, load: Math.max(38, Math.min(98, 92 - sprintShift * 8)) },
    { member: TEAM_MEMBERS.claire, load: Math.max(35, Math.min(95, 58 + sprintShift * 4)) },
    { member: TEAM_MEMBERS.devon, load: Math.max(40, Math.min(96, 68 + sprintShift * 5)) },
  ];

  return (
    <section
      id="features"
      className="py-20 sm:py-28 bg-[#F8F8F5] border-y border-black/[0.06]"
    >
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8 space-y-20 sm:space-y-24">
        {/* Block 1: Lead with benefit, follow with feature */}
        <div className="grid lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-5">
            <p className="text-[13px] font-semibold text-[#787880] mb-3">
              Features & Benefits
            </p>
            <h2 className="text-[32px] sm:text-[42px] font-bold tracking-[-0.035em] leading-[1.08] text-[#151517] text-balance">
              Less chasing. More craft time.
            </h2>
            <p className="mt-4 text-[16px] leading-[1.6] text-[#57575e]">
              Every capability inside Cadence exists to cut coordination overhead so creative and product teams can stay focused on the actual deliverable.
            </p>
          </div>

          <div className="lg:col-span-7 grid sm:grid-cols-2 gap-4">
            {BENEFITS.map((item) => {
              const Icon = item.icon;
              const active = activeBenefit === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveBenefit(item.id)}
                  className={`text-left p-6 rounded-[20px] border transition-all ${
                    active
                      ? 'bg-white border-[#151517]/20 shadow-[0_14px_32px_-18px_rgba(21,21,23,0.16)]'
                      : 'bg-white/60 border-black/[0.07] hover:bg-white'
                  }`}
                >
                  <span
                    className={`w-9 h-9 rounded-xl inline-flex items-center justify-center mb-4 transition-colors ${
                      active
                        ? 'bg-[#151517] text-[#EFFF73]'
                        : 'bg-[#F0F0EC] text-[#151517]'
                    }`}
                  >
                    <Icon className="w-4 h-4" aria-hidden="true" />
                  </span>
                  <h3 className="text-[16px] font-semibold tracking-[-0.015em] text-[#151517] leading-snug">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-[13.5px] leading-[1.55] text-[#57575e]">
                    {item.detail}
                  </p>
                </button>
              );
            })}
          </div>
        </div>

        {/* Block 2: Interactive Version Stack & Approval Card */}
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <div className="lg:col-span-7 rounded-[24px] bg-white border border-black/[0.08] p-6 sm:p-8 shadow-[0_24px_60px_-28px_rgba(21,21,23,0.1)]">
            <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-black/[0.06]">
              <div>
                <p className="text-[14px] font-semibold text-[#151517]">
                  Hero_System_Master.fig
                </p>
                <p className="text-[12px] text-[#787880]">{version.updated}</p>
              </div>
              <div className="flex items-center gap-1 p-1 bg-[#F4F4F0] rounded-lg">
                {VERSIONS.map((v) => (
                  <button
                    key={v.id}
                    type="button"
                    onClick={() => setSelectedVersion(v.id)}
                    className={`px-3 py-1 rounded-md text-[12px] font-medium transition-all ${
                      selectedVersion === v.id
                        ? 'bg-white text-[#151517] shadow-sm'
                        : 'text-[#57575e] hover:text-[#151517]'
                    }`}
                  >
                    {v.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Graphic Preview Surface */}
            <div
              className="mt-5 rounded-2xl p-6 sm:p-8 transition-colors duration-300 border border-black/[0.06] flex flex-col justify-between min-h-[190px]"
              style={{ backgroundColor: version.contrast }}
            >
              <div className="flex items-center justify-between text-[11px] font-mono text-[#151517]/70">
                <span>Frame 1440 × 900</span>
                <span>{version.label}</span>
              </div>
              <div className="my-4">
                <p className="text-[22px] sm:text-[26px] font-bold tracking-[-0.03em] text-[#151517]">
                  {version.title}
                </p>
                <p className="mt-1.5 text-[13.5px] text-[#151517]/75 max-w-[440px]">
                  {version.note}
                </p>
              </div>
              <div className="flex items-center gap-2">
                <span className="h-2 w-16 rounded-full" style={{ backgroundColor: version.accent }} />
                <span className="h-2 w-8 rounded-full bg-black/15" />
                <span className="h-2 w-6 rounded-full bg-black/10" />
              </div>
            </div>

            <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
              <span className="text-[12.5px] text-[#57575e]">
                {isApproved
                  ? `${version.label} locked and approved for production.`
                  : 'Click to lock this version for client handoff.'}
              </span>
              <button
                type="button"
                onClick={() => setApprovedVersion(isApproved ? null : version.id)}
                className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-[13px] font-medium transition-all ${
                  isApproved
                    ? 'bg-[#EEFF7A] text-[#151517] border border-[#151517]/20'
                    : 'bg-[#151517] text-white hover:bg-[#2a2a2e]'
                }`}
              >
                {isApproved ? (
                  <>
                    <Check className="w-3.5 h-3.5" />
                    Approved ({version.label})
                  </>
                ) : (
                  <>
                    <Sparkles className="w-3.5 h-3.5 text-[#EFFF73]" />
                    Approve {version.label}
                  </>
                )}
              </button>
            </div>
          </div>

          <div className="lg:col-span-5">
            <h3 className="text-[28px] sm:text-[34px] font-bold tracking-[-0.03em] leading-[1.15] text-[#151517]">
              Approvals that stick to the exact version.
            </h3>
            <p className="mt-4 text-[15.5px] leading-[1.6] text-[#57575e]">
              Switch between drafts right inside the calendar drawer. When a stakeholder approves a frame, Cadence freezes that version with a clear timestamp so nobody ships an outdated export.
            </p>
            <ul className="mt-6 space-y-2.5 text-[14px] text-[#3a3a40]">
              <li className="flex items-center gap-2.5">
                <Check className="w-4 h-4 text-[#151517] shrink-0" />
                One-click sign-off without leaving the timeline
              </li>
              <li className="flex items-center gap-2.5">
                <Check className="w-4 h-4 text-[#151517] shrink-0" />
                Automatic changelog across every draft uploaded
              </li>
              <li className="flex items-center gap-2.5">
                <Check className="w-4 h-4 text-[#151517] shrink-0" />
                Full-res asset preview for PDF, image, and video
              </li>
            </ul>
          </div>
        </div>

        {/* Block 3: Interactive Team Load Rebalancer */}
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <div className="lg:col-span-5 order-2 lg:order-1">
            <h3 className="text-[28px] sm:text-[34px] font-bold tracking-[-0.03em] leading-[1.15] text-[#151517]">
              Balance workloads with a single drag.
            </h3>
            <p className="mt-4 text-[15.5px] leading-[1.6] text-[#57575e]">
              Drag the sprint offset slider to see how nudging a launch phase by a couple of days immediately relieves bottlenecks across design and production.
            </p>
            <div className="mt-7 p-4 rounded-2xl bg-white border border-black/[0.08]">
              <div className="flex items-center justify-between text-[13px] mb-2">
                <label htmlFor="sprint-shift-range" className="font-semibold text-[#151517]">
                  Shift Design Sprint
                </label>
                <span className="font-mono tabular-nums text-[#57575e]">
                  {sprintShift === 0
                    ? 'On schedule'
                    : sprintShift > 0
                      ? `+${sprintShift} days later`
                      : `${sprintShift} days earlier`}
                </span>
              </div>
              <input
                id="sprint-shift-range"
                type="range"
                min={-2}
                max={4}
                step={1}
                value={sprintShift}
                onChange={(e) => setSprintShift(Number(e.target.value))}
                className="w-full accent-[#151517] cursor-pointer"
              />
              <div className="flex justify-between text-[11px] font-mono text-[#787880] mt-1">
                <span>−2d</span>
                <span>Current</span>
                <span>+4d</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 order-1 lg:order-2 rounded-[24px] bg-white border border-black/[0.08] p-6 sm:p-8 shadow-[0_24px_60px_-28px_rgba(21,21,23,0.1)]">
            <div className="flex items-center justify-between pb-4 border-b border-black/[0.06]">
              <span className="text-[14px] font-semibold text-[#151517]">
                Weekly Studio Capacity
              </span>
              <span className="text-[12px] text-[#787880] tabular-nums">
                Target &lt; 85% utilization
              </span>
            </div>
            <div className="mt-6 space-y-5">
              {memberLoads.map(({ member, load }) => {
                const overloaded = load > 85;
                return (
                  <div key={member.id}>
                    <div className="flex items-center justify-between text-[13px] mb-1.5">
                      <div className="flex items-center gap-2.5">
                        <span
                          style={{ backgroundColor: member.bg, color: member.fg }}
                          className="w-7 h-7 rounded-full text-[10px] font-bold inline-flex items-center justify-center"
                        >
                          {member.initials}
                        </span>
                        <span className="font-semibold text-[#151517]">{member.name}</span>
                        <span className="text-[12px] text-[#787880] hidden sm:inline">
                          · {member.role}
                        </span>
                      </div>
                      <span
                        className={`font-mono text-[12px] tabular-nums font-medium ${
                          overloaded ? 'text-[#9a3412]' : 'text-[#57575e]'
                        }`}
                      >
                        {load}%{overloaded ? ' · High' : ' · Balanced'}
                      </span>
                    </div>
                    <div className="h-2.5 rounded-full bg-[#F1F1EC] overflow-hidden">
                      <div
                        className="h-full rounded-full transition-all duration-300"
                        style={{
                          width: `${load}%`,
                          backgroundColor: overloaded ? '#151517' : '#D5EA3E',
                        }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
