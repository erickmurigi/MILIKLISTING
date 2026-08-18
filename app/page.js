import FilterBar from "../components/FilterBar";
import ListingCard from "../components/ListingCard";
import EmptyState from "../components/EmptyState";
import { searchListings } from "../lib/api";

export default async function HomePage({ searchParams }) {
  const params = await searchParams;
  const filters = {
    town: params?.town || "",
    unitType: params?.unitType || "",
    minRent: params?.minRent || "",
    maxRent: params?.maxRent || "",
    bedrooms: params?.bedrooms || "",
    bathrooms: params?.bathrooms || "",
    furnished: params?.furnished || "",
    petsAllowed: params?.petsAllowed || "",
    page: params?.page || "1",
  };

  let listings = [];
  let total = 0;
  let pages = 1;
  let loadError = null;

  try {
    const result = await searchListings(filters);
    listings = result.listings || [];
    total = result.total || 0;
    pages = result.pages || 1;
  } catch (err) {
    loadError = err.message;
  }

  const currentPage = Number(filters.page) || 1;
  const hasActiveFilters = Boolean(
    filters.town || filters.unitType || filters.minRent || filters.maxRent ||
    filters.bedrooms || filters.bathrooms || filters.furnished || filters.petsAllowed
  );

  return (
    <div>
      <section className="border-b border-slate-200 bg-white">
        <div className="mx-auto max-w-[1600px] px-4 py-3 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h1 className="font-heading text-xl font-extrabold tracking-tight text-slate-900 sm:text-2xl">
              Find a place to <span className="text-milik-orange">rent</span>
            </h1>
            <p className="mt-1 text-xs text-slate-500">
              {total > 0
                ? `${total} vacant unit${total === 1 ? "" : "s"} listed by property managers on Milik`
                : "Browse rentals listed directly by verified property managers"}
            </p>
          </div>

          <div className="mt-3">
            <FilterBar filters={filters} />
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1600px] px-4 py-6 sm:px-6 lg:px-8">
        {loadError && (
          <EmptyState
            variant="error"
            title="Couldn't load listings"
            description="The listings service is unreachable right now. Please try again shortly."
          />
        )}

        {!loadError && listings.length === 0 && (
          <EmptyState
            variant="empty"
            title={hasActiveFilters ? "No listings match your search" : "No listings yet"}
            description={
              hasActiveFilters
                ? "Try widening your filters or clearing them to see everything available."
                : "Once a property manager on Milik lists a vacant unit, it'll show up here."
            }
          />
        )}

        {!loadError && listings.length > 0 && (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {listings.map((listing) => (
              <ListingCard key={listing._id} listing={listing} />
            ))}
          </div>
        )}

        {pages > 1 && (
          <div className="mt-6 flex justify-center gap-2">
            {Array.from({ length: pages }, (_, i) => i + 1).map((pageNum) => {
              const query = new URLSearchParams({ ...filters, page: String(pageNum) });
              return (
                <a
                  key={pageNum}
                  href={`/?${query.toString()}`}
                  className={`flex h-9 w-9 items-center justify-center rounded-lg border text-sm font-bold transition-colors ${
                    pageNum === currentPage
                      ? "border-milik bg-milik text-white shadow-card"
                      : "border-slate-200 bg-white text-slate-600 hover:border-milik hover:text-milik"
                  }`}
                >
                  {pageNum}
                </a>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
}
