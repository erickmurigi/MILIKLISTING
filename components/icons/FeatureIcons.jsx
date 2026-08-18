const base = "h-3.5 w-3.5 flex-shrink-0";

export function BedIcon({ className = base }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className}>
      <path d="M3 18v-6a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v3" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M13 15v-2a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M3 15h18v5M3 15v5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function BathIcon({ className = base }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className}>
      <path d="M4 12h16v2a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5v-2Z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
      <path d="M6 12V6.5A2.5 2.5 0 0 1 9 4c1 0 1.8.5 2.2 1.3" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      <path d="M4 19v1.5M18 19v1.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}

export function ParkingIcon({ className = base }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className}>
      <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.6" />
      <path d="M9.5 16V8h3.2a2.4 2.4 0 0 1 0 4.8H9.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function AreaIcon({ className = base }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className}>
      <rect x="4" y="4" width="16" height="16" rx="1.5" stroke="currentColor" strokeWidth="1.6" />
      <path d="M4 9h4V4M20 15h-4v5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function FurnishedIcon({ className = base }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className}>
      <path d="M5 20v-5.5a1.5 1.5 0 0 1 1.5-1.5h11a1.5 1.5 0 0 1 1.5 1.5V20M5 20h14M6.5 13V9.5A1.5 1.5 0 0 1 8 8h8a1.5 1.5 0 0 1 1.5 1.5V13" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function FloorIcon({ className = base }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className}>
      <path d="M3 21h18M5 21V9.5L12 4l7 5.5V21M9 21v-6h6v6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function PetsIcon({ className = base }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className}>
      <circle cx="7" cy="8" r="1.6" stroke="currentColor" strokeWidth="1.4" />
      <circle cx="12" cy="6" r="1.6" stroke="currentColor" strokeWidth="1.4" />
      <circle cx="17" cy="8" r="1.6" stroke="currentColor" strokeWidth="1.4" />
      <path d="M8.5 13.5c-2 .6-3 2-3 3.5A2.7 2.7 0 0 0 8 19.7c1-.6 2-.9 4-.9s3 .3 4 .9a2.7 2.7 0 0 0 2.5-2.7c0-1.5-1-2.9-3-3.5-1-1.6-2.2-2.5-3.5-2.5s-2.5.9-3.5 2.5Z" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" />
    </svg>
  );
}
