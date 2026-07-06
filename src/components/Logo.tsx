export default function Logo({ size = 30 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="logo-grad" x1="0" y1="0" x2="40" y2="40" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#7c3aed" />
          <stop offset="55%" stopColor="#a855f7" />
          <stop offset="100%" stopColor="#c026d3" />
        </linearGradient>
      </defs>
      <path d="M4 8 C 14 8, 14 20, 20 20" stroke="url(#logo-grad)" strokeWidth="2.4" strokeLinecap="round" />
      <path d="M4 20 C 14 20, 14 20, 20 20" stroke="url(#logo-grad)" strokeWidth="2.4" strokeLinecap="round" opacity="0.6" />
      <path d="M4 32 C 14 32, 14 20, 20 20" stroke="url(#logo-grad)" strokeWidth="2.4" strokeLinecap="round" />
      <path d="M20 20 C 26 20, 26 8, 36 8" stroke="url(#logo-grad)" strokeWidth="2.4" strokeLinecap="round" />
      <path d="M20 20 C 26 20, 26 32, 36 32" stroke="url(#logo-grad)" strokeWidth="2.4" strokeLinecap="round" />
      <circle cx="20" cy="20" r="3.6" fill="url(#logo-grad)" />
    </svg>
  );
}
