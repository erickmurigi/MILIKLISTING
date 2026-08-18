const ICONS = {
  empty: (
    <svg viewBox="0 0 24 24" fill="none" className="h-7 w-7 text-milik">
      <path d="M3 10.5 12 3l9 7.5" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M5 9.5V20a1 1 0 0 0 1 1h4v-6h4v6h4a1 1 0 0 0 1-1V9.5" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
  error: (
    <svg viewBox="0 0 24 24" fill="none" className="h-7 w-7 text-red-500">
      <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.75" />
      <path d="M12 8v5M12 16h.01" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
    </svg>
  ),
};

export default function EmptyState({ variant = "empty", title, description }) {
  const ring = variant === "error" ? "bg-red-50" : "bg-milik-bg";
  return (
    <div className="flex flex-col items-center justify-center rounded-2xl border border-slate-200 bg-white px-6 py-16 text-center shadow-card">
      <div className={`flex h-14 w-14 items-center justify-center rounded-full ${ring}`}>{ICONS[variant]}</div>
      <h3 className="font-heading mt-4 text-base font-bold text-slate-900">{title}</h3>
      <p className="mt-1.5 max-w-sm text-sm text-slate-500">{description}</p>
      {variant === "error" && (
        <a
          href="/"
          className="mt-5 inline-flex items-center rounded-lg bg-milik px-4 py-2 text-xs font-bold text-white transition-colors hover:bg-milik-dark"
        >
          Try again
        </a>
      )}
    </div>
  );
}
