import { PARTNER_BRANDS } from '../data/cadenceData';

export function CompaniesStrip() {
  return (
    <section
      aria-label="Companies using Cadence"
      className="border-y border-black/[0.06] bg-[#FCFCFA] py-12 sm:py-14"
    >
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
        <p className="text-center text-[13px] font-medium text-[#787880] mb-8">
          Trusted by 4,200+ creative studios, product teams, and independent directors
        </p>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-y-6 gap-x-8 items-center justify-items-center">
          {PARTNER_BRANDS.map((brand) => (
            <span
              key={brand.name}
              className={`${brand.style} text-[#151517]/55 hover:text-[#151517] transition-colors select-none whitespace-nowrap`}
            >
              {brand.name}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
