interface JonayedLogoProps {
  size?: 'sm' | 'md' | 'lg';
}

/**
 * Bold geometric JN monogram mark matching the crisp red-and-black visual identity
 * of the reference layout.
 */
export function JonayedLogo({ size = 'md' }: JonayedLogoProps) {
  const dimensions = {
    sm: 'w-8 h-8',
    md: 'w-9 h-9',
    lg: 'w-11 h-11',
  };

  return (
    <svg
      viewBox="0 0 44 44"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={`${dimensions[size]} shrink-0 block`}
    >
      {/* Bold crimson angled J */}
      <path
        d="M17.5 8V26.5C17.5 31.8 14.1 35 9.2 35C6.8 35 5.2 34.4 4 33.4"
        stroke="#E11D24"
        strokeWidth="5.2"
        strokeLinecap="square"
        strokeLinejoin="miter"
      />
      {/* Diagonal accent slash cut */}
      <path
        d="M14.2 33.5L22.5 11.5"
        stroke="#FFFFFF"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      {/* Bold charcoal-black N */}
      <path
        d="M23.5 34.5V10.5L36.5 34.5V10.5"
        stroke="#111317"
        strokeWidth="5.2"
        strokeLinecap="square"
        strokeLinejoin="miter"
      />
      {/* Sharp crimson corner dot */}
      <rect x="35.5" y="6" width="4.5" height="4.5" rx="1" fill="#E11D24" />
    </svg>
  );
}
