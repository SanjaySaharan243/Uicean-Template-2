interface CadenceLogoProps {
  className?: string;
  size?: number;
  inverted?: boolean;
}

export function CadenceLogo({ className = '', size = 24, inverted = false }: CadenceLogoProps) {
  const strokeColor = inverted ? '#FFFFFF' : '#151517';
  const accentColor = inverted ? '#EFFF73' : '#151517';

  return (
    <span className={`inline-flex items-center gap-2.5 select-none ${className}`}>
      <svg
        width={size}
        height={size}
        viewBox="0 0 28 28"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        {/* Modular octagonal time-ring emblem inspired by calm calendar cadence */}
        <path
          d="M11 3.5h6M21.5 6.5l3 3M24.5 11v6M24.5 18.5l-3 3M17 24.5h-6M6.5 21.5l-3-3M3.5 17v-6M3.5 9.5l3-3"
          stroke={strokeColor}
          strokeWidth="2.8"
          strokeLinecap="round"
        />
        <circle cx="14" cy="14" r="3" fill={accentColor} opacity={inverted ? 1 : 0.08} />
      </svg>
      <span
        className={`text-[18px] font-bold tracking-[-0.03em] leading-none whitespace-nowrap ${
          inverted ? 'text-white' : 'text-[#151517]'
        }`}
      >
        Cadence
      </span>
    </span>
  );
}
