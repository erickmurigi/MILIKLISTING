import Image from "next/image";
import { notFound } from "next/navigation";
import { getListingDetail } from "../../../lib/api";
import { formatKES, listingTitle, listingLocation, availabilityLabel } from "../../../lib/format";
import { cloudinaryUrl } from "../../../lib/cloudinary";
import LeadForm from "../../../components/LeadForm";
import { BedIcon, BathIcon, ParkingIcon, AreaIcon, FurnishedIcon, FloorIcon, PetsIcon } from "../../../components/icons/FeatureIcons";

async function fetchListing(id) {
  try {
    const result = await getListingDetail(id);
    return result.listing;
  } catch {
    return null;
  }
}

export async function generateMetadata({ params }) {
  const { id } = await params;
  const listing = await fetchListing(id);
  if (!listing) return { title: "Listing not found" };
  return {
    title: listingTitle(listing),
    description: listing.description || `${listingTitle(listing)} — ${formatKES(listing.rent)}/month in ${listingLocation(listing)}.`,
  };
}

const CATEGORY_LABEL = {
  road: "Road", school: "School", hospital: "Hospital",
  shopping: "Shopping", transport: "Transport", security: "Security", other: "Nearby",
};

function DefaultFactIcon({ className = "h-4 w-4 text-milik" }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className}>
      <path d="M9 12.5 11 14.5 15.5 10" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  );
}

export default async function ListingDetailPage({ params }) {
  const { id } = await params;
  const listing = await fetchListing(id);
  if (!listing) notFound();

  const property = listing.property || {};
  const business = listing.business || {};
  const images = listing.images || [];
  const allAmenities = [...(listing.amenities || []), ...(property.amenities || [])];

  const facts = [
    listing.bedrooms != null ? { icon: BedIcon, label: `${listing.bedrooms} Bedrooms` } : null,
    listing.bathrooms != null ? { icon: BathIcon, label: `${listing.bathrooms} Bathrooms` } : null,
    listing.parkingSpaces > 0 ? { icon: ParkingIcon, label: `${listing.parkingSpaces} Parking` } : null,
    listing.areaSqFt > 0 ? { icon: AreaIcon, label: `${listing.areaSqFt} Sq Ft` } : null,
    listing.furnished ? { icon: FurnishedIcon, label: listing.furnished.replace(/^./, (c) => c.toUpperCase()) } : null,
    listing.floorNumber ? { icon: FloorIcon, label: `Floor: ${listing.floorNumber}` } : null,
    listing.petsAllowed ? { icon: PetsIcon, label: "Pets Allowed" } : null,
    property.propertyType ? { icon: DefaultFactIcon, label: property.propertyType } : null,
    property.yearBuilt ? { icon: DefaultFactIcon, label: `Built ${property.yearBuilt}` } : null,
  ].filter(Boolean);

  const contact = property.listingContact || {};
  const contactPhone = contact.phone || business.phoneNo || "";
  const contactEmail = contact.email || business.email || "";
  const preferredMethod = contact.preferredMethod || "phone";
  const hasContact = Boolean(contactPhone || contact.whatsapp || contactEmail || property.specificContactInfo);

  return (
    <div className="mx-auto max-w-7xl px-4 py-4 sm:px-6 lg:px-8">
      <a href="/" className="inline-flex items-center gap-1 text-xs font-bold text-milik transition-colors hover:text-milik-orange">
        <svg viewBox="0 0 24 24" fill="none" className="h-3.5 w-3.5"><path d="M15 5 8 12l7 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
        Back to search
      </a>

      <div className="mt-3 grid grid-cols-1 gap-6 lg:grid-cols-3">
        <div className="space-y-5 lg:col-span-2">
          {images.length > 0 ? (
            <div className="overflow-hidden rounded-2xl shadow-card">
              {images.length === 1 ? (
                /* Single image — full-width hero, 2× for retina */
                <div className="relative aspect-[16/9]">
                  <Image src={cloudinaryUrl(images[0], { width: 1440, height: 810 })} alt={listingTitle(listing)} fill sizes="(min-width:1024px) 66vw, 100vw" className="object-cover" priority />
                </div>
              ) : images.length === 2 ? (
                /* Two images — 50/50, each half the content column */
                <div className="grid grid-cols-2 gap-1 aspect-[16/9]">
                  <div className="relative">
                    <Image src={cloudinaryUrl(images[0], { width: 960, height: 640 })} alt={listingTitle(listing)} fill sizes="(min-width:1024px) 33vw, 50vw" className="object-cover" priority />
                  </div>
                  <div className="relative">
                    <Image src={cloudinaryUrl(images[1], { width: 960, height: 640 })} alt="" fill sizes="(min-width:1024px) 33vw, 50vw" className="object-cover" />
                  </div>
                </div>
              ) : images.length === 3 ? (
                /* Three images — large left half-height pair on right */
                <div className="grid grid-cols-2 grid-rows-2 gap-1 aspect-[16/9]">
                  <div className="relative row-span-2">
                    <Image src={cloudinaryUrl(images[0], { width: 960, height: 720 })} alt={listingTitle(listing)} fill sizes="(min-width:1024px) 33vw, 50vw" className="object-cover" priority />
                  </div>
                  <div className="relative">
                    <Image src={cloudinaryUrl(images[1], { width: 640, height: 480 })} alt="" fill sizes="(min-width:1024px) 22vw, 50vw" className="object-cover" />
                  </div>
                  <div className="relative">
                    <Image src={cloudinaryUrl(images[2], { width: 640, height: 480 })} alt="" fill sizes="(min-width:1024px) 22vw, 50vw" className="object-cover" />
                  </div>
                </div>
              ) : (
                /* 4+ images — large hero left ⅔ + 2×2 thumbnail grid */
                <div className="grid grid-cols-3 grid-rows-2 gap-1 aspect-[16/9]">
                  <div className="relative col-span-2 row-span-2">
                    <Image src={cloudinaryUrl(images[0], { width: 1280, height: 854 })} alt={listingTitle(listing)} fill sizes="(min-width:1024px) 44vw, 100vw" className="object-cover" priority />
                  </div>
                  {images.slice(1, 3).map((img, i) => (
                    <div key={i} className="relative">
                      <Image src={cloudinaryUrl(img, { width: 640, height: 427 })} alt="" fill sizes="(min-width:1024px) 22vw, 50vw" className="object-cover" />
                    </div>
                  ))}
                </div>
              )}
            </div>
          ) : (
            <div className="flex aspect-[16/9] items-center justify-center rounded-2xl bg-slate-100 text-slate-300">
              <svg viewBox="0 0 24 24" fill="none" className="h-12 w-12">
                <path d="M3 10.5 12 3l9 7.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                <path d="M5 9.5V20a1 1 0 0 0 1 1h4v-6h4v6h4a1 1 0 0 0 1-1V9.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>
          )}

          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-full bg-milik-orange px-3 py-1 text-[11px] font-extrabold uppercase tracking-wide text-white">
                {availabilityLabel(listing)}
              </span>
              {property.verified && (
                <span className="flex items-center gap-1 rounded-full bg-milik-accent/10 px-3 py-1 text-[11px] font-extrabold uppercase tracking-wide text-milik-accent">
                  Verified on Milik
                </span>
              )}
            </div>
            <h1 className="font-heading mt-3 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
              {listingTitle(listing)}
            </h1>
            <p className="mt-1 flex items-center gap-1.5 text-sm text-slate-500">
              <svg viewBox="0 0 24 24" fill="none" className="h-4 w-4 flex-shrink-0">
                <path d="M12 21s7-6.5 7-11.5A7 7 0 0 0 5 9.5C5 14.5 12 21 12 21Z" stroke="currentColor" strokeWidth="1.6" />
                <circle cx="12" cy="9.5" r="2.3" stroke="currentColor" strokeWidth="1.6" />
              </svg>
              {listingLocation(listing) ? (
                property.coordinates?.lat
                  ? <a href={`https://www.google.com/maps?q=${property.coordinates.lat},${property.coordinates.lng}`} target="_blank" rel="noopener noreferrer" className="hover:text-milik-orange transition-colors">{listingLocation(listing)}</a>
                  : listingLocation(listing)
              ) : "Location on request"}
            </p>

            {facts.length > 0 && (
              <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-3">
                {facts.map(({ icon: Icon, label }) => (
                  <div key={label} className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-xs font-semibold text-slate-700">
                    <Icon className="h-4 w-4 flex-shrink-0 text-milik" />
                    {label}
                  </div>
                ))}
              </div>
            )}
          </div>

          {listing.description && (
            <div>
              <h2 className="font-heading text-sm font-extrabold text-slate-900">Description</h2>
              <p className="mt-2 whitespace-pre-line text-sm leading-relaxed text-slate-600">{listing.description}</p>
            </div>
          )}

          {property.description && (
            <div>
              <h2 className="font-heading text-sm font-extrabold text-slate-900">About {property.propertyName}</h2>
              <p className="mt-2 whitespace-pre-line text-sm leading-relaxed text-slate-600">{property.description}</p>
            </div>
          )}

          {allAmenities.length > 0 && (
            <div>
              <h2 className="font-heading text-sm font-extrabold text-slate-900">Amenities</h2>
              <div className="mt-2 flex flex-wrap gap-2">
                {allAmenities.map((a, i) => (
                  <span key={i} className="rounded-full bg-milik-bg px-3 py-1.5 text-xs font-semibold text-slate-700">{a}</span>
                ))}
              </div>
            </div>
          )}

          {property.nearbyPoints?.length > 0 && (
            <div>
              <h2 className="font-heading text-sm font-extrabold text-slate-900">What&apos;s Nearby</h2>
              <ul className="mt-2 space-y-2">
                {property.nearbyPoints.map((point, i) => (
                  <li key={i} className="flex items-start gap-2 text-sm text-slate-600">
                    <span className="mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-milik-accent" />
                    <span>
                      <span className="font-bold text-slate-700">{CATEGORY_LABEL[point.category] || "Nearby"}:</span>{" "}
                      {point.label}{point.distance ? ` — ${point.distance}` : ""}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {property.coordinates?.lat && property.coordinates?.lng && (
            <div>
              <h2 className="font-heading text-sm font-extrabold text-slate-900">Location</h2>
              <div className="mt-2 overflow-hidden rounded-2xl border border-slate-200 shadow-card" style={{ height: 260 }}>
                <iframe
                  title="Property location"
                  width="100%"
                  height="260"
                  style={{ border: 0 }}
                  loading="lazy"
                  src={`https://www.openstreetmap.org/export/embed.html?bbox=${property.coordinates.lng - 0.006},${property.coordinates.lat - 0.006},${property.coordinates.lng + 0.006},${property.coordinates.lat + 0.006}&layer=mapnik&marker=${property.coordinates.lat},${property.coordinates.lng}`}
                />
              </div>
              <a
                href={`https://www.google.com/maps?q=${property.coordinates.lat},${property.coordinates.lng}`}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-1.5 inline-flex items-center gap-1 text-xs font-bold text-milik hover:text-milik-orange transition-colors"
              >
                Open in Google Maps →
              </a>
            </div>
          )}

          {(listing.videoUrl || listing.virtualTourUrl || property.videoUrl || property.virtualTourUrl) && (
            <div className="flex flex-wrap gap-3">
              {listing.videoUrl && (
                <a href={listing.videoUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-bold text-milik shadow-card transition-colors hover:border-milik">
                  Watch Video &rarr;
                </a>
              )}
              {listing.virtualTourUrl && (
                <a href={listing.virtualTourUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-bold text-milik shadow-card transition-colors hover:border-milik">
                  Virtual Tour &rarr;
                </a>
              )}
              {!listing.videoUrl && property.videoUrl && (
                <a href={property.videoUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-bold text-milik shadow-card transition-colors hover:border-milik">
                  Property Video &rarr;
                </a>
              )}
              {!listing.virtualTourUrl && property.virtualTourUrl && (
                <a href={property.virtualTourUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-bold text-milik shadow-card transition-colors hover:border-milik">
                  Property Tour &rarr;
                </a>
              )}
            </div>
          )}
        </div>

        <div className="lg:col-span-1">
          <div className="sticky top-20 space-y-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-soft">
            <div>
              <div className="font-heading text-3xl font-extrabold text-milik">
                {formatKES(listing.rent)}
                <span className="text-sm font-semibold text-slate-400">/month</span>
              </div>
              {(() => {
                const freq = listing.billingFrequency;
                const PERIODS = { quarterly: { months: 3, label: "quarterly" }, semi_annual: { months: 6, label: "every 6 months" }, annual: { months: 12, label: "annually" } };
                const period = PERIODS[freq];
                if (!period) return null;
                const periodAmount = (listing.rent || 0) * period.months;
                return (
                  <p className="mt-0.5 text-xs font-semibold text-milik-orange">
                    Billed {period.label} — {formatKES(periodAmount)} per payment
                  </p>
                );
              })()}
              <div className="mt-1 flex items-center gap-2 text-xs text-slate-500">
                <span>Deposit: {formatKES(listing.deposit)}</span>
                {listing.rentNegotiable && <span className="font-bold text-milik-accent">Negotiable</span>}
              </div>
              {listing.minimumLeaseTermMonths > 0 && (
                <p className="mt-1 text-xs text-slate-500">Minimum lease: {listing.minimumLeaseTermMonths} months</p>
              )}
            </div>

            <div className="flex items-center gap-2.5 border-t border-slate-100 pt-4">
              {business.logo ? (
                <Image src={cloudinaryUrl(business.logo, { width: 72, height: 72 })} alt={business.companyName || ""} width={36} height={36} className="h-9 w-9 rounded-full border border-slate-200 object-cover" />
              ) : (
                <div className="flex h-9 w-9 items-center justify-center rounded-full bg-milik-bg text-xs font-extrabold text-milik">
                  {(business.companyName || "M")[0]}
                </div>
              )}
              <div>
                <p className="text-sm font-bold text-slate-900">{contact.name || business.companyName || "Property Manager"}</p>
                <p className="text-[11px] text-slate-400">Listed on Milik</p>
              </div>
            </div>

            {hasContact && (
              <div className="space-y-2 border-t border-slate-100 pt-4">
                {contactPhone && (
                  <a
                    href={`tel:${contactPhone}`}
                    className={`flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-bold transition-colors ${
                      preferredMethod === "phone" ? "bg-milik text-white" : "border border-slate-200 text-slate-700 hover:border-milik"
                    }`}
                  >
                    <svg viewBox="0 0 24 24" fill="none" className="h-4 w-4"><path d="M6 3h3l1.5 4.5L8 9c.8 2.6 2.6 4.4 5.2 5.2l1.5-2.5L19 13v3a2 2 0 0 1-2 2C10.4 18 6 13.6 6 7Z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" /></svg>
                    Call {contactPhone}
                  </a>
                )}
                {contact.whatsapp && (
                  <a
                    href={`https://wa.me/${contact.whatsapp.replace(/[^0-9]/g, "")}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-bold transition-colors ${
                      preferredMethod === "whatsapp" ? "bg-milik-accent text-white" : "border border-slate-200 text-slate-700 hover:border-milik-accent"
                    }`}
                  >
                    <svg viewBox="0 0 24 24" fill="none" className="h-4 w-4"><path d="M12 3a9 9 0 0 0-7.8 13.5L3 21l4.6-1.2A9 9 0 1 0 12 3Z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" /></svg>
                    WhatsApp
                  </a>
                )}
                {contactEmail && (
                  <a
                    href={`mailto:${contactEmail}`}
                    className={`flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-bold transition-colors ${
                      preferredMethod === "email" ? "bg-milik text-white" : "border border-slate-200 text-slate-700 hover:border-milik"
                    }`}
                  >
                    <svg viewBox="0 0 24 24" fill="none" className="h-4 w-4"><path d="M4 6h16v12H4z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" /><path d="m4 7 8 6 8-6" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" /></svg>
                    {contactEmail}
                  </a>
                )}
                {property.specificContactInfo && (
                  <p className="whitespace-pre-line pt-1 text-xs text-slate-500">{property.specificContactInfo}</p>
                )}
              </div>
            )}

            <div className="border-t border-slate-100 pt-4">
              <LeadForm unitId={listing._id} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
