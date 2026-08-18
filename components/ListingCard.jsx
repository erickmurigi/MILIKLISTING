import Image from "next/image";
import Link from "next/link";
import { formatKES, listingTitle, listingLocation, primaryImage, availabilityLabel } from "../lib/format";
import { cloudinaryUrl } from "../lib/cloudinary";
import { BedIcon, BathIcon, ParkingIcon } from "./icons/FeatureIcons";

export default function ListingCard({ listing }) {
  const image = primaryImage(listing);
  const facts = [
    listing.bedrooms != null ? { icon: BedIcon, label: `${listing.bedrooms} bed` } : null,
    listing.bathrooms != null ? { icon: BathIcon, label: `${listing.bathrooms} bath` } : null,
    listing.parkingSpaces ? { icon: ParkingIcon, label: `${listing.parkingSpaces} parking` } : null,
  ].filter(Boolean);

  return (
    <Link
      href={`/listings/${listing._id}`}
      className="group block overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-card transition-all duration-200 hover:-translate-y-1 hover:border-milik-orange hover:shadow-card-hover"
    >
      <div className="relative aspect-[3/2] w-full overflow-hidden bg-slate-100">
        {image ? (
          <Image
            src={cloudinaryUrl(image, { width: 960, height: 640 })}
            alt={listingTitle(listing)}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, (max-width: 1280px) 33vw, 25vw"
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center text-slate-300">
            <svg viewBox="0 0 24 24" fill="none" className="h-10 w-10">
              <path d="M3 10.5 12 3l9 7.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              <path d="M5 9.5V20a1 1 0 0 0 1 1h4v-6h4v6h4a1 1 0 0 0 1-1V9.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>
        )}

        <div className="absolute left-2.5 top-2.5 flex gap-1.5">
          {listing.featured && (
            <span className="rounded-full bg-milik-orange px-2.5 py-1 text-[10px] font-extrabold uppercase tracking-wide text-white shadow-card">
              Featured
            </span>
          )}
          {listing.property?.verified && (
            <span className="flex items-center gap-1 rounded-full bg-white/95 px-2.5 py-1 text-[10px] font-extrabold uppercase tracking-wide text-milik shadow-card">
              <svg viewBox="0 0 20 20" fill="currentColor" className="h-2.5 w-2.5">
                <path d="M10 1.5 12.4 6l5 .73-3.6 3.5.85 4.97L10 12.9l-4.65 2.3.85-4.97L2.6 6.73l5-.73L10 1.5Z" />
              </svg>
              Verified
            </span>
          )}
        </div>

        <span className="absolute bottom-2.5 right-2.5 rounded-full bg-milik-orange px-2.5 py-1 text-[10px] font-bold text-white shadow-card">
          {availabilityLabel(listing)}
        </span>
      </div>

      <div className="p-3">
        <h3 className="font-heading truncate text-sm font-bold text-slate-900">{listingTitle(listing)}</h3>
        <p className="mt-0.5 flex items-center gap-1 truncate text-xs text-slate-500">
          <svg viewBox="0 0 24 24" fill="none" className="h-3.5 w-3.5 flex-shrink-0">
            <path d="M12 21s7-6.5 7-11.5A7 7 0 0 0 5 9.5C5 14.5 12 21 12 21Z" stroke="currentColor" strokeWidth="1.6" />
            <circle cx="12" cy="9.5" r="2.3" stroke="currentColor" strokeWidth="1.6" />
          </svg>
          {listingLocation(listing) || "Location on request"}
        </p>

        {facts.length > 0 && (
          <div className="mt-2 flex flex-wrap gap-x-3 gap-y-1 text-xs font-medium text-slate-500">
            {facts.map(({ icon: Icon, label }) => (
              <span key={label} className="flex items-center gap-1">
                <Icon className="h-3.5 w-3.5 flex-shrink-0 text-milik-accent" />
                {label}
              </span>
            ))}
          </div>
        )}

        <div className="mt-3 flex items-end justify-between border-t border-slate-100 pt-3">
          <span className="font-heading text-lg font-extrabold text-milik">
            {formatKES(listing.rent)}
            <span className="text-xs font-semibold text-slate-400">/mo</span>
          </span>
          {listing.rentNegotiable && (
            <span className="text-[11px] font-bold text-milik-accent">Negotiable</span>
          )}
        </div>
      </div>
    </Link>
  );
}
