// Plain <form method="GET">, no client JS required — works even with JS disabled,
// and keeps the results page fully server-rendered off the query string.
export default function FilterBar({ filters }) {
  const fieldClass =
    "w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-slate-900 placeholder:font-medium placeholder:text-slate-400 outline-none transition focus:border-milik focus:ring-4 focus:ring-milik/10";

  return (
    <form
      method="GET"
      action="/"
      className="grid grid-cols-2 gap-2.5 rounded-2xl border border-slate-200 bg-white p-2.5 shadow-soft sm:grid-cols-4 sm:gap-2 lg:grid-cols-10 lg:items-center lg:gap-2 lg:p-3"
    >
      <div className="col-span-2 sm:col-span-4 lg:col-span-2">
        <input type="text" name="town" defaultValue={filters.town} placeholder="Town or area, e.g. Kilimani" className={fieldClass} />
      </div>

      <div className="lg:col-span-1">
        <select name="unitType" defaultValue={filters.unitType} className={`${fieldClass} appearance-none`}>
          <option value="">Any type</option>
          <option value="studio">Studio</option>
          <option value="1bed">1 Bedroom</option>
          <option value="2bed">2 Bedroom</option>
          <option value="3bed">3 Bedroom</option>
          <option value="4bed">4 Bedroom</option>
          <option value="commercial">Commercial</option>
        </select>
      </div>

      <div className="lg:col-span-1">
        <select name="bedrooms" defaultValue={filters.bedrooms} className={`${fieldClass} appearance-none`}>
          <option value="">Any beds</option>
          <option value="1">1+ bed</option>
          <option value="2">2+ beds</option>
          <option value="3">3+ beds</option>
          <option value="4">4+ beds</option>
        </select>
      </div>

      <div className="lg:col-span-1">
        <select name="bathrooms" defaultValue={filters.bathrooms} className={`${fieldClass} appearance-none`}>
          <option value="">Any baths</option>
          <option value="1">1+ bath</option>
          <option value="2">2+ baths</option>
          <option value="3">3+ baths</option>
        </select>
      </div>

      <div className="lg:col-span-1">
        <select name="furnished" defaultValue={filters.furnished} className={`${fieldClass} appearance-none`}>
          <option value="">Any furnishing</option>
          <option value="furnished">Furnished</option>
          <option value="semi-furnished">Semi-furnished</option>
          <option value="unfurnished">Unfurnished</option>
        </select>
      </div>

      <div className="lg:col-span-1">
        <select name="petsAllowed" defaultValue={filters.petsAllowed} className={`${fieldClass} appearance-none`}>
          <option value="">Pets: Any</option>
          <option value="true">Pets allowed</option>
        </select>
      </div>

      <div className="lg:col-span-1">
        <input type="number" name="minRent" defaultValue={filters.minRent} placeholder="Min Rent" className={fieldClass} />
      </div>
      <div className="lg:col-span-1">
        <input type="number" name="maxRent" defaultValue={filters.maxRent} placeholder="Max Rent" className={fieldClass} />
      </div>

      <div className="col-span-2 sm:col-span-4 lg:col-span-1">
        <button
          type="submit"
          className="flex w-full items-center justify-center gap-1.5 rounded-xl bg-milik-orange px-4 py-3 text-sm font-bold text-white shadow-card transition-colors hover:bg-orange-600"
        >
          <svg viewBox="0 0 24 24" fill="none" className="h-4 w-4">
            <circle cx="11" cy="11" r="7" stroke="currentColor" strokeWidth="2" />
            <path d="m20 20-3.5-3.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          </svg>
          <span className="lg:hidden">Search</span>
        </button>
      </div>
    </form>
  );
}
