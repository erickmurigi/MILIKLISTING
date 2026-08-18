export function formatKES(amount) {
  const value = Number(amount || 0);
  return `KES ${value.toLocaleString("en-KE", { minimumFractionDigits: 0, maximumFractionDigits: 0 })}`;
}

export function listingTitle(listing) {
  if (listing?.listingTitle) return listing.listingTitle;
  const bedrooms = listing?.unitType === "studio" ? "Studio" : listing?.unitType?.replace("bed", " Bedroom");
  const propertyName = listing?.property?.propertyName || "";
  return [bedrooms, propertyName].filter(Boolean).join(" at ") || "Available Unit";
}

export function listingLocation(listing) {
  const property = listing?.property || {};
  const text = [property.estateArea, property.townCityState].filter(Boolean).join(", ");
  if (text) return text;
  if (property.coordinates?.lat && property.coordinates?.lng) return "Pinned location";
  return "";
}

export function primaryImage(listing) {
  return listing?.images?.[0] || null;
}

export function availabilityLabel(listing) {
  if (listing?.status === "occupied" && listing?.availableFrom) {
    const date = new Date(listing.availableFrom);
    const now = new Date();
    if (date > now) {
      return `Available from ${date.toLocaleDateString("en-KE", { day: "numeric", month: "short", year: "numeric" })}`;
    }
  }
  return "Available now";
}
