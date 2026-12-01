interface BrandLogoProps {
  className?: string;
  showWordmark?: boolean;
  compact?: boolean;
}

/**
 * Vector reconstruction of the S V Global Trading L.L.C. monogram
 * in its official cobalt blue (#0E81C4) and vivid orange (#EC760B),
 * paired with the clean English wordmark.
 */
export function BrandLogo({
  className = '',
  showWordmark = true,
  compact = false,
}: BrandLogoProps) {
  return (
    <span className={`inline-flex items-center gap-3 select-none ${className}`}>
      <svg
        viewBox="0 0 120 96"
        className={compact ? 'h-8 w-auto shrink-0' : 'h-9 w-auto shrink-0'}
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        {/* Blue 'S' geometric stroke */}
        <path
          d="M14 8C10.8 8 8.6 11.4 10.1 14.3L31.5 54.4L39.6 70.2H11.5C9.6 70.2 8 71.8 8 73.7V84.5C8 86.4 9.6 88 11.5 88H61.5C64.2 88 66.1 85.2 64.9 82.8L38.2 31.2C37.4 29.6 38.5 27.6 40.3 27.6H61.8C63.7 27.6 65.2 26.1 65.2 24.2V11.4C65.2 9.5 63.7 8 61.8 8H14Z"
          fill="#0E81C4"
        />
        {/* Orange 'V' geometric stroke */}
        <path
          d="M44.5 22.8C43.1 22.8 42.2 24.3 42.8 25.5L68.4 76.2L73.6 86.3C74.4 87.9 76.7 87.9 77.5 86.3L111.5 11.1C112.2 9.6 111.1 8 109.5 8H97.2C96.3 8 95.5 8.5 95.1 9.3L76.1 51.8C75.5 53.2 73.5 53.2 72.9 51.8L59.4 24.1C59 23.3 58.2 22.8 57.3 22.8H44.5Z"
          fill="#EC760B"
        />
      </svg>

      {showWordmark && (
        <span className="font-sans text-[13px] sm:text-sm font-bold tracking-[0.12em] uppercase text-[#0E81C4]">
          S V GLOBAL TRADING L.L.C.
        </span>
      )}
    </span>
  );
}
