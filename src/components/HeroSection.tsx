import { useState } from 'react';
import { TimelineWorkspace } from './TimelineWorkspace';

interface HeroSectionProps {
  onOpenAuth: (mode: 'login' | 'signup', plan?: string) => void;
}

export function HeroSection({ onOpenAuth }: HeroSectionProps) {
  const [parallax, setParallax] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const relX = (e.clientX - rect.left) / rect.width - 0.5;
    const relY = (e.clientY - rect.top) / rect.height - 0.5;
    setParallax({ x: relX * 14, y: relY * 10 });
  };

  const handleMouseLeave = () => setParallax({ x: 0, y: 0 });

  return (
    <section
      id="top"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative overflow-hidden bg-white hero-ruled-lines pt-14 sm:pt-20 lg:pt-24 pb-16 sm:pb-24"
    >
      {/* Subtle radial vignette softening the ruled background lines like the screenshot */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 68% 58% at 50% 28%, rgba(255,255,255,0.22) 0%, rgba(255,255,255,0.88) 72%, #ffffff 100%)',
        }}
        aria-hidden="true"
      />

      {/* Floating tactile squircle tiles inspired directly by the reference screenshot */}
      <div className="pointer-events-none hidden lg:block" aria-hidden="true">
        {/* Top-left: Camera Lens Tile */}
        <div
          className="absolute top-[54px] left-[11%] xl:left-[15%]"
          style={{
            transform: `translate3d(${parallax.x * -1.1}px, ${parallax.y * -0.9}px, 0)`,
            transition: 'transform 240ms cubic-bezier(0.16, 1, 0.3, 1)',
          }}
        >
          <div className="floating-tile animate-float-a w-[76px] h-[76px] rounded-[22px] flex items-center justify-center">
            <div className="w-[46px] h-[46px] rounded-full bg-[#1b1b1e] shadow-inner flex items-center justify-center relative">
              <div className="w-[30px] h-[30px] rounded-full border border-white/15 bg-[#101012] flex items-center justify-center">
                <div className="w-[14px] h-[14px] rounded-full bg-gradient-to-br from-[#2d323b] via-[#0d0e11] to-[#1d1f24] relative">
                  <span className="absolute top-[2px] left-[2.5px] w-[4px] h-[4px] rounded-full bg-white/55 blur-[0.4px]" />
                </div>
              </div>
              <span className="absolute top-1 right-1 w-2 h-2 rounded-full bg-white/20" />
            </div>
          </div>
        </div>

        {/* Top-right: Monthly Dot Calendar Grid Tile */}
        <div
          className="absolute top-[86px] right-[11%] xl:right-[14%]"
          style={{
            transform: `translate3d(${parallax.x * 1.1}px, ${parallax.y * -1.0}px, 0)`,
            transition: 'transform 240ms cubic-bezier(0.16, 1, 0.3, 1)',
          }}
        >
          <div className="floating-tile animate-float-b w-[78px] h-[78px] rounded-[22px] p-4 grid grid-cols-5 gap-1.5 items-center justify-items-center">
            {Array.from({ length: 20 }).map((_, i) => (
              <span
                key={i}
                className={
                  i === 6
                    ? 'w-[5px] h-[5px] rounded-full bg-[#151517]'
                    : 'w-[3.5px] h-[3.5px] rounded-full bg-black/[0.16]'
                }
              />
            ))}
          </div>
        </div>

        {/* Mid-left: Date "28" Calendar Tile */}
        <div
          className="absolute top-[292px] left-[19%] xl:left-[23%]"
          style={{
            transform: `translate3d(${parallax.x * -0.75}px, ${parallax.y * 0.85}px, 0)`,
            transition: 'transform 240ms cubic-bezier(0.16, 1, 0.3, 1)',
          }}
        >
          <div className="floating-tile animate-float-c w-[74px] h-[74px] rounded-[20px] flex items-center justify-center">
            <span className="text-[29px] font-medium tracking-[-0.04em] text-[#151517] tabular-nums">
              28
            </span>
          </div>
        </div>

        {/* Mid-right: Overlapping Layers / Venn Tile */}
        <div
          className="absolute top-[336px] right-[20%] xl:right-[23%]"
          style={{
            transform: `translate3d(${parallax.x * 0.85}px, ${parallax.y * 0.9}px, 0)`,
            transition: 'transform 240ms cubic-bezier(0.16, 1, 0.3, 1)',
          }}
        >
          <div className="floating-tile animate-float-d w-[74px] h-[74px] rounded-[20px] flex items-center justify-center relative">
            <svg width="42" height="42" viewBox="0 0 42 42" fill="none">
              <circle cx="21" cy="14" r="8" fill="#18181b" />
              <circle cx="15" cy="25" r="8" fill="#bdbdc2" fillOpacity="0.72" />
              <circle cx="27" cy="25" r="8" fill="#dcdce0" fillOpacity="0.88" />
            </svg>
          </div>
        </div>

        {/* Lower-left: Brief Document Tile */}
        <div
          className="absolute top-[420px] left-[6%] xl:left-[8%]"
          style={{
            transform: `translate3d(${parallax.x * -0.6}px, ${parallax.y * 0.7}px, 0)`,
            transition: 'transform 240ms cubic-bezier(0.16, 1, 0.3, 1)',
          }}
        >
          <div className="floating-tile animate-float-b w-[72px] h-[72px] rounded-[20px] p-4 flex flex-col justify-center gap-2">
            <span className="w-7 h-1.5 rounded-full bg-[#151517]" />
            <span className="w-full h-[3px] rounded-full bg-black/[0.15]" />
            <span className="w-4/5 h-[3px] rounded-full bg-black/[0.12]" />
            <span className="w-3/5 h-[3px] rounded-full bg-black/[0.1]" />
          </div>
        </div>

        {/* Lower-right: Speech / Convo Tile */}
        <div
          className="absolute top-[436px] right-[5%] xl:right-[7%]"
          style={{
            transform: `translate3d(${parallax.x * 0.65}px, ${parallax.y * 0.75}px, 0)`,
            transition: 'transform 240ms cubic-bezier(0.16, 1, 0.3, 1)',
          }}
        >
          <div className="floating-tile animate-float-a w-[82px] h-[74px] rounded-[22px] rounded-br-[6px] p-4 flex flex-col justify-center gap-2">
            <div className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-[#151517]" />
              <span className="w-8 h-[3px] rounded-full bg-black/[0.14]" />
            </div>
            <span className="w-full h-[3px] rounded-full bg-black/[0.13]" />
            <span className="w-4/5 h-[3px] rounded-full bg-black/[0.11]" />
          </div>
        </div>
      </div>

      {/* Centered Hero Content */}
      <div className="relative z-10 max-w-[920px] mx-auto px-5 sm:px-8 text-center">
        <h1
          className="font-bold tracking-[-0.045em] leading-[1.03] text-[#151517] text-balance"
          style={{ fontSize: 'clamp(2.65rem, 6vw, 4.6rem)' }}
        >
          Organize your
          <br />
          projects in{' '}
          <span className="relative inline-block">
            <span
              className="absolute -inset-x-3 sm:-inset-x-4 bottom-[4%] top-[8%] rounded-full -z-10 blur-[6px] opacity-90"
              style={{
                background:
                  'linear-gradient(95deg, #F3FF8A 0%, #EAFF66 55%, #F4FF9B 100%)',
                transform: 'rotate(-1.2deg)',
              }}
              aria-hidden="true"
            />
            <span className="relative">time.</span>
          </span>
        </h1>

        <p className="mt-6 text-[17px] sm:text-[20px] leading-[1.5] text-[#4d4d54] max-w-[460px] mx-auto">
          Every file, note, convo and to-do.
          <br className="hidden sm:block" /> In a calendar.
        </p>

        <div className="mt-8 sm:mt-9 flex flex-col sm:flex-row items-center justify-center gap-3.5">
          <button
            type="button"
            onClick={() => onOpenAuth('signup')}
            className="inline-flex items-center gap-2.5 rounded-full bg-[#151517] text-white px-7 py-3.5 text-[15px] font-medium shadow-[0_12px_28px_-8px_rgba(21,21,23,0.45)] hover:bg-[#2a2a2e] active:scale-[0.98] transition-all whitespace-nowrap"
          >
            <span
              className="w-2 h-2 rounded-full bg-[#EEFF70] shrink-0"
              aria-hidden="true"
            />
            Start Free
          </button>
          <a
            href="#workspace"
            className="text-[14px] font-medium text-[#57575e] hover:text-[#151517] px-3 py-2 transition-colors whitespace-nowrap"
          >
            Try live timeline below
          </a>
        </div>
      </div>

      {/* Interactive Product Timeline Preview */}
      <div className="relative z-10 mt-14 sm:mt-16 px-4 sm:px-6 lg:px-8">
        <TimelineWorkspace />
      </div>
    </section>
  );
}
