export default function NotFound() {
  return (
    <div className="mx-auto flex max-w-2xl flex-col items-center px-4 py-24 text-center">
      <div className="flex h-14 w-14 items-center justify-center rounded-full bg-milik-bg">
        <svg viewBox="0 0 24 24" fill="none" className="h-7 w-7 text-milik">
          <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.75" />
          <path d="M9.5 9.5h.01M14.5 9.5h.01M8.5 15c1-1.2 2.2-1.8 3.5-1.8s2.5.6 3.5 1.8" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
        </svg>
      </div>
      <h1 className="font-heading mt-4 text-xl font-extrabold text-slate-900">Listing not found</h1>
      <p className="mt-1.5 text-sm text-slate-500">This unit may have been rented out or removed.</p>
      <a href="/" className="mt-5 inline-flex items-center rounded-xl bg-milik px-4 py-2.5 text-sm font-bold text-white shadow-card transition-colors hover:bg-milik-dark">
        &larr; Back to search
      </a>
    </div>
  );
}
